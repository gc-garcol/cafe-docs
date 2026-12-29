"""Small zero-copy examples that need nothing but Python on Linux:  python3 small.py"""
import os, socket, tempfile, time
from multiprocessing import Process, shared_memory

MB = 1 << 20


def slices():
    """memoryview: a slice is a pointer and a length, not new bytes."""
    data = bytearray(256 * MB)
    t = time.perf_counter(); part = bytes(data[MB:]);        copied = time.perf_counter() - t
    t = time.perf_counter(); view = memoryview(data)[MB:];   viewed = time.perf_counter() - t
    data[MB] = 7
    print(f"slice 255 MB   copy {copied * 1e3:.0f} ms   view {viewed * 1e6:.0f} us")
    print(f"after a write  copy sees {part[0]}, view sees {view[0]}")


def _fill(name):
    shm = shared_memory.SharedMemory(name=name)
    shm.buf[:5] = b"hello"
    shm.close()


def shared():
    """Two processes, one block of memory. Nothing is sent."""
    shm = shared_memory.SharedMemory(create=True, size=MB)
    try:
        p = Process(target=_fill, args=(shm.name,)); p.start(); p.join()
        print("shared memory  the parent reads", bytes(shm.buf[:5]))
    finally:
        shm.close(); shm.unlink()


def copy_in_kernel():
    """copy_file_range: file to file without entering user space."""
    with tempfile.TemporaryFile() as src, tempfile.TemporaryFile() as dst:
        src.write(os.urandom(MB) * 64); src.flush()
        left, at = 64 * MB, 0
        while left:
            n = os.copy_file_range(src.fileno(), dst.fileno(), left, at, at)
            at += n; left -= n
        print("copy_file_range", os.fstat(dst.fileno()).st_size // MB, "MB")


def changed_in_flight():
    """sendfile sends pages, not a snapshot: overwrite the file before the peer reads and see what arrives."""
    for how in ("send", "sendfile"):
        with tempfile.TemporaryFile() as f:
            f.write(b"A" * 4096); f.flush()
            srv = socket.create_server(("127.0.0.1", 0))
            out = socket.create_connection(srv.getsockname()); peer, _ = srv.accept()
            if how == "sendfile":
                os.sendfile(out.fileno(), f.fileno(), 0, 4096)
            else:
                out.sendall(os.pread(f.fileno(), 4096, 0))
            os.pwrite(f.fileno(), b"B" * 4096, 0)          # the call above has already returned
            print(f"{how:<14} the peer reads", peer.recv(4096)[:4])
            for s in (out, peer, srv): s.close()


if __name__ == "__main__":
    slices(); shared(); copy_in_kernel(); changed_in_flight()
