// Go picks zero-copy for you, until a wrapper hides the real type.
//
//	go build -o /tmp/serve serve.go
//	strace -f -c -e trace=read,write,sendfile,splice /tmp/serve plain      # plain | wrapped | proxy
package main

import (
	"io"
	"net"
	"os"
	"strings"
)

func must[T any](v T, err error) T {
	if err != nil {
		panic(err)
	}
	return v
}

// pair returns the two ends of one TCP connection.
func pair() (client, server net.Conn) {
	l := must(net.Listen("tcp", "127.0.0.1:0"))
	defer l.Close()
	client = must(net.Dial("tcp", l.Addr().String()))
	return client, must(l.Accept())
}

// countingWriter looks harmless, but it hides *net.TCPConn from io.Copy.
type countingWriter struct {
	w io.Writer
	n int64
}

func (c *countingWriter) Write(p []byte) (int, error) {
	n, err := c.w.Write(p)
	c.n += int64(n)
	return n, err
}

func main() {
	const size = 64 << 20
	f := must(os.CreateTemp("", "zc"))
	defer os.Remove(f.Name())
	must(io.Copy(f, io.LimitReader(strings.NewReader(strings.Repeat("k", size)), size)))
	must(f.Seek(0, io.SeekStart))

	a, b := pair()
	done := make(chan int64)
	drain := func(c net.Conn) { done <- must(io.Copy(struct{ io.Writer }{io.Discard}, c)) }

	switch os.Args[1] {
	case "plain": // file -> socket: sendfile
		go drain(b)
		must(io.Copy(a, f))
		a.Close()
	case "wrapped": // the same copy through a wrapper: read + write
		go drain(b)
		must(io.Copy(&countingWriter{w: a}, f))
		a.Close()
	case "proxy": // socket -> socket: splice
		c, d := pair()
		go drain(d)
		go func() { must(io.Copy(a, f)); a.Close() }()
		must(io.Copy(c, b))
		c.Close()
	}
	println(os.Args[1], <-done>>20, "MB")
}
