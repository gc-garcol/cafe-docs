// Sender CPU cost of five ways to push a file through a TCP socket (Linux).
//   gcc -O2 -pthread zc_bench.c -o /tmp/zc_bench && /tmp/zc_bench [file MB] [rounds]
// The receiver throws the bytes away inside the kernel (MSG_TRUNC), so only the sender's work is measured.
// On loopback the kernel also runs the receive side on the sender's thread, so every row carries that extra cost.
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <linux/errqueue.h>
#include <poll.h>
#include <netinet/in.h>
#include <netinet/tcp.h>
#include <pthread.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/resource.h>
#include <sys/sendfile.h>
#include <sys/socket.h>
#include <time.h>
#include <unistd.h>

#define CHUNK (64 * 1024)
static size_t size;
static long calls, zc_copied, zc_done;

static void die(const char *what) { perror(what); exit(1); }

static void write_all(int fd, const char *p, size_t n) {
  while (n) {
    ssize_t k = write(fd, p, n);
    calls++;
    if (k < 0) die("write");
    p += k; n -= k;
  }
}

static void by_read_write(int file, int sock) {
  static char buf[CHUNK];
  off_t at = 0;
  ssize_t n;
  while ((n = pread(file, buf, CHUNK, at)) > 0) { calls++; at += n; write_all(sock, buf, n); }
}

static void by_mmap_write(int file, int sock) {
  char *p = mmap(NULL, size, PROT_READ, MAP_SHARED, file, 0);
  if (p == MAP_FAILED) die("mmap");
  calls += 2;
  for (size_t at = 0; at < size; at += CHUNK) write_all(sock, p + at, size - at < CHUNK ? size - at : CHUNK);
  munmap(p, size);
}

static void by_sendfile(int file, int sock) {
  off_t at = 0;
  while ((size_t)at < size) {              // sendfile may send less than asked: always loop
    ssize_t n = sendfile(sock, file, &at, size - at);
    calls++;
    if (n <= 0) die("sendfile");
  }
}

static void by_splice(int file, int sock) {
  int p[2];
  if (pipe(p)) die("pipe");
  fcntl(p[1], F_SETPIPE_SZ, 1 << 20);
  loff_t at = 0;
  while ((size_t)at < size) {
    ssize_t n = splice(file, &at, p[1], NULL, 1 << 20, SPLICE_F_MOVE);
    calls++;
    if (n <= 0) die("splice in");
    while (n) {
      ssize_t k = splice(p[0], NULL, sock, NULL, n, SPLICE_F_MOVE | SPLICE_F_MORE);
      calls++;
      if (k <= 0) die("splice out");
      n -= k;
    }
  }
  close(p[0]); close(p[1]);
}

// Read "this buffer is free again" notices from the socket's error queue.
static void reap(int sock) {
  char ctl[128];
  struct msghdr m = {.msg_control = ctl, .msg_controllen = sizeof ctl};
  if (recvmsg(sock, &m, MSG_ERRQUEUE) < 0) {
    if (errno != EAGAIN) die("errqueue");
    struct pollfd f = {.fd = sock};           // POLLERR is always reported
    poll(&f, 1, 100);
    return;
  }
  calls++;
  for (struct cmsghdr *c = CMSG_FIRSTHDR(&m); c; c = CMSG_NXTHDR(&m, c)) {
    struct sock_extended_err *e = (void *)CMSG_DATA(c);
    if (e->ee_origin != SO_EE_ORIGIN_ZEROCOPY) continue;
    long n = e->ee_data - e->ee_info + 1;
    zc_done += n;
    if (e->ee_code & SO_EE_CODE_ZEROCOPY_COPIED) zc_copied += n;
  }
}

static void by_msg_zerocopy(int file, int sock) {
  int one = 1;
  if (setsockopt(sock, SOL_SOCKET, SO_ZEROCOPY, &one, sizeof one)) die("SO_ZEROCOPY");
  static char *heap;                       // data that already lives in the application
  if (!heap) { heap = malloc(size); if (pread(file, heap, size, 0) < 0) die("pread"); }
  long sent = 0;
  zc_done = zc_copied = 0;
  for (size_t at = 0; at < size;) {
    ssize_t n = send(sock, heap + at, size - at < CHUNK ? size - at : CHUNK, MSG_ZEROCOPY);
    calls++;
    if (n < 0) { if (errno == ENOBUFS) { reap(sock); continue; } die("send"); }
    at += n; sent++;
  }
  while (zc_done < sent) reap(sock);
}

static void *drain(void *arg) {
  int fd = *(int *)arg;
  while (recv(fd, NULL, 1 << 20, MSG_TRUNC) > 0) {}
  return NULL;
}

static void connect_pair(int *a, int *b) {
  int l = socket(AF_INET, SOCK_STREAM, 0);
  struct sockaddr_in s = {.sin_family = AF_INET, .sin_addr.s_addr = htonl(INADDR_LOOPBACK)};
  socklen_t n = sizeof s;
  if (bind(l, (void *)&s, n) || listen(l, 1) || getsockname(l, (void *)&s, &n)) die("listen");
  *a = socket(AF_INET, SOCK_STREAM, 0);
  setsockopt(*a, IPPROTO_TCP, TCP_CONGESTION, "cubic", 5);   // BBR paces packets, which costs CPU of its own
  if (connect(*a, (void *)&s, n)) die("connect");
  *b = accept(l, NULL, NULL);
  close(l);
}

static double cpu_ms(void) {
  struct rusage r;
  getrusage(RUSAGE_THREAD, &r);
  return (r.ru_utime.tv_sec + r.ru_stime.tv_sec) * 1e3 + (r.ru_utime.tv_usec + r.ru_stime.tv_usec) / 1e3;
}

static int cmp(const void *a, const void *b) { double d = *(double *)a - *(double *)b; return (d > 0) - (d < 0); }

int main(int argc, char **argv) {
  size = (size_t)(argc > 1 ? atoi(argv[1]) : 512) << 20;
  int rounds = argc > 2 ? atoi(argv[2]) : 9;
  char path[] = "/tmp/zc-XXXXXX";
  int file = mkstemp(path);
  unlink(path);
  char *block = malloc(1 << 20);
  memset(block, 'k', 1 << 20);
  for (size_t at = 0; at < size; at += 1 << 20) if (write(file, block, 1 << 20) < 0) die("fill");

  struct { const char *name; void (*run)(int, int); } m[] = {
    {"read + write", by_read_write}, {"mmap + write", by_mmap_write}, {"sendfile", by_sendfile},
    {"splice", by_splice}, {"MSG_ZEROCOPY", by_msg_zerocopy}};
  printf("%zu MB from the page cache, median of %d rounds\n%-14s %10s %12s %9s\n", size >> 20, rounds, "method", "CPU ms", "CPU ms/GB", "syscalls");
  for (int i = 0; i < 5; i++) {
    double *t = malloc(rounds * sizeof *t);
    for (int r = -1; r < rounds; r++) {    // round -1 warms up
      int a, b;
      pthread_t th;
      connect_pair(&a, &b);
      pthread_create(&th, NULL, drain, &b);
      calls = 0;
      double c = cpu_ms();
      m[i].run(file, a);
      if (r >= 0) t[r] = cpu_ms() - c;
      close(a);
      pthread_join(th, NULL);
      close(b);
    }
    qsort(t, rounds, sizeof *t, cmp);
    printf("%-14s %10.0f %12.0f %9ld", m[i].name, t[rounds / 2], t[rounds / 2] * 1073741824.0 / size, calls);
    if (m[i].run == by_msg_zerocopy) printf("   kernel copied anyway: %ld of %ld", zc_copied, zc_done);
    puts("");
  }
  return 0;
}
