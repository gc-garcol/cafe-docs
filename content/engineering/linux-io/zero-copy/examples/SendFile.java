// Java: copy through the heap vs FileChannel.transferTo (sendfile on Linux).
//   java SendFile.java [file MB]
import java.lang.management.ManagementFactory;
import java.net.InetSocketAddress;
import java.nio.ByteBuffer;
import java.nio.channels.*;
import java.nio.file.*;
import java.util.Arrays;

public class SendFile {
    static final int CHUNK = 64 * 1024;

    /** disk -> page cache -> heap -> direct buffer (hidden) -> socket buffer */
    static void copyThroughHeap(FileChannel file, SocketChannel out) throws Exception {
        ByteBuffer buf = ByteBuffer.allocate(CHUNK);
        while (file.read(buf) >= 0) {
            buf.flip();
            while (buf.hasRemaining()) out.write(buf);
            buf.clear();
        }
    }

    /** page cache -> socket, the bytes never enter the JVM */
    static void transfer(FileChannel file, SocketChannel out) throws Exception {
        long at = 0, size = file.size();
        while (at < size) at += file.transferTo(at, size - at, out);   // may send less than asked
    }

    interface Sender { void send(FileChannel file, SocketChannel out) throws Exception; }

    static double cpuMs(Path path, Sender sender) throws Exception {
        try (var server = ServerSocketChannel.open().bind(new InetSocketAddress("127.0.0.1", 0));
             var out = SocketChannel.open(server.getLocalAddress());
             var in = server.accept();
             var file = FileChannel.open(path)) {
            Thread reader = Thread.ofPlatform().start(() -> {
                var sink = ByteBuffer.allocateDirect(1 << 20);
                try { while (in.read(sink) >= 0) sink.clear(); } catch (Exception e) { throw new RuntimeException(e); }
            });
            var threads = ManagementFactory.getThreadMXBean();
            long t = threads.getCurrentThreadCpuTime();
            sender.send(file, out);
            t = threads.getCurrentThreadCpuTime() - t;
            out.shutdownOutput();
            reader.join();
            return t / 1e6;
        }
    }

    static void report(String name, Path path, Sender sender) throws Exception {
        cpuMs(path, sender);                                           // warm up
        double[] ms = new double[7];
        for (int i = 0; i < ms.length; i++) ms[i] = cpuMs(path, sender);
        Arrays.sort(ms);
        System.out.printf("%-22s %6.0f ms CPU%n", name, ms[ms.length / 2]);
    }

    public static void main(String[] args) throws Exception {
        int mb = args.length > 0 ? Integer.parseInt(args[0]) : 512;
        Path path = Files.createTempFile("zc", ".bin");
        try {
            try (var f = FileChannel.open(path, StandardOpenOption.WRITE)) {
                for (int i = 0; i < mb; i++) f.write(ByteBuffer.allocate(1 << 20));
            }
            report("read + write (heap)", path, SendFile::copyThroughHeap);
            report("transferTo", path, SendFile::transfer);
        } finally { Files.delete(path); }
    }
}
