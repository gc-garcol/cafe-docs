// A small auction server to benchmark. It runs without installing anything and keeps everything in memory.
//
//   node server.mjs                 listens on http://localhost:8080
//   PORT=9000 ENTRY=30 node server.mjs
//   OTEL=1 node server.mjs          also sends traces, metrics and logs (see telemetry.mjs; needs npm install)
//
// It runs the same price engine as the page (read out of ../call-auction.html) in a loop:
// order entry -> no cancel -> uncross -> a new, empty auction.
//
//   POST   /orders       { "side": "buy", "type": "limit", "price": 250.1, "qty": 10 }  -> 201 { id }
//   DELETE /orders/:id   -> 200, 404 unknown, 409 cancels are locked
//   GET    /book         -> snapshot { lastUpdateId, phase, indicative, bids, asks }
//   GET    /stats        -> counters for the dashboard
//   WS     /ws           -> book changes every 100 ms: { U, u, b, a, phase, indicative, ts }
import http from 'node:http';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../call-auction.html', import.meta.url), 'utf8');
const Auction = new Function(page.split('/*ENGINE-START*/')[1].split('/*ENGINE-END*/')[0] + '; return Auction;')();

const tel = process.env.OTEL === '1' ? (await import('./telemetry.mjs')).telemetry : null;   // null: every tel?. below does nothing

const env = (k, d) => Number(process.env[k] || d);
const PORT = env('PORT', 8080), ENTRY = env('ENTRY', 20), NOCANCEL = env('NOCANCEL', 5), PAUSE = 1, TICK = 100;
const REF = 2500, LO = 2250, HI = 2750;                       // ticks of 0.1

let orders = new Map(), levels = { b: new Map(), a: new Map() }, changed = { b: new Set(), a: new Set() };
let phase = 'ENTRY', nextId = 0, updateId = 0, sentId = 0, indicative = null;
const stat = { orders: 0, cancels: 0, rejected: 0, auctions: 0, calcCount: 0, calcMs: 0, lastUncrossMs: 0, lastTrades: 0 };
const clients = new Set();

function move(o, qty) {                                       // keep the total per price level
  if (o.px == null) return;
  const k = o.side > 0 ? 'b' : 'a', q = (levels[k].get(o.px) || 0) + qty;
  if (q > 0) levels[k].set(o.px, q); else levels[k].delete(o.px);
  changed[k].add(o.px); updateId++;
}

function place(m, sp) {
  if (phase === 'UNCROSS') return [409, { error: 'uncross in progress' }];
  const side = m.side === 'buy' ? 1 : m.side === 'sell' ? -1 : 0, px = m.type === 'market' ? null : Math.round(m.price * 10);
  if (!side || !Number.isInteger(m.qty) || m.qty < 1 || m.qty > 1e6 || (px !== null && !(px >= LO && px <= HI))) return [400, { error: 'bad order' }];
  const id = ++nextId, o = { id, t: id, side, px, left: m.qty };
  orders.set(id, o); move(o, o.left); stat.orders++; tel?.accepted(o, sp);
  return [201, { id }];
}
function cancel(id, sp) {
  if (phase !== 'ENTRY') return [409, { error: 'cancels are locked' }];
  const o = orders.get(id);
  if (!o) return [404, { error: 'unknown order' }];
  orders.delete(id); move(o, -o.left); stat.cancels++; tel?.cancelled(id, sp);
  return [200, { id }];
}

function price() {
  const t = performance.now();
  const r = Auction.find([...orders.values()], REF);
  const ms = performance.now() - t;
  stat.calcMs += ms; stat.calcCount++; tel?.priced(ms);
  indicative = r && { price: r.px / 10, volume: r.vol, surplus: r.sur };
  return r;
}

async function run() {
  const wait = s => new Promise(r => setTimeout(r, s * 1000));
  const enter = p => { phase = p; tel?.phase(p); };
  for (;;) {
    enter('ENTRY'); await wait(ENTRY);
    enter('NO_CANCEL'); await wait(NOCANCEL + Math.random() * 2);
    enter('UNCROSS');
    const startedAt = Date.now(), t = performance.now(), book = [...orders.values()], r = price();
    const fills = Auction.fills(book, r);
    stat.lastTrades = fills.size;                             // orders that traded
    stat.lastUncrossMs = performance.now() - t; stat.auctions++;
    tel?.uncrossed(startedAt, stat.lastUncrossMs, r, fills, book);
    for (const o of book) move(o, -o.left);
    orders = new Map();
    await wait(PAUSE);
  }
}

/* market data: one message per tick with everything that changed */
function frame(text) {
  const p = Buffer.from(text), n = p.length;
  const h = n < 126 ? Buffer.from([0x81, n]) : n < 65536 ? Buffer.from([0x81, 126, n >> 8, n & 255]) : Buffer.alloc(10);
  if (n >= 65536) { h[0] = 0x81; h[1] = 127; h.writeBigUInt64BE(BigInt(n), 2); }
  return Buffer.concat([h, p]);
}
setInterval(() => {
  if (phase !== 'UNCROSS') price();
  if (updateId === sentId) return;
  const diff = k => [...changed[k]].map(p => [p / 10, levels[k].get(p) || 0]);
  const f = frame(JSON.stringify({ U: sentId + 1, u: updateId, b: diff('b'), a: diff('a'), phase, indicative, ts: Date.now() }));
  sentId = updateId; changed.b.clear(); changed.a.clear();
  for (const s of clients) if (s.writableLength > 1e6) s.destroy(); else s.write(f);   // drop readers that cannot keep up
}, TICK);

tel?.gauges(() => ({ resting: orders.size, clients: clients.size }));
const server = http.createServer((req, res) => {
  const send = ([code, body]) => {
    if (code >= 400) stat.rejected++;
    sp?.end(code, body);
    res.writeHead(code, { 'content-type': 'application/json', 'access-control-allow-origin': '*' }); res.end(JSON.stringify(body));
  };
  const path = req.url.split('?')[0];
  const route = req.method === 'DELETE' && path.startsWith('/orders/') ? '/orders/:id' : ['/orders', '/book'].includes(path) ? path : null;
  const sp = route && tel?.request(req, route);
  if (req.method === 'POST' && path === '/orders') {
    let s = '';
    req.on('data', d => { s += d; if (s.length > 1e4) req.destroy(); });
    req.on('end', () => { let m; try { m = JSON.parse(s); } catch { } send(m ? place(m, sp) : [400, { error: 'bad json' }]); });
  } else if (req.method === 'DELETE' && path.startsWith('/orders/')) send(cancel(Number(path.slice(8)), sp));
  else if (path === '/book') {
    const side = (k, d) => [...levels[k]].sort((x, y) => d * (x[0] - y[0])).map(([p, q]) => [p / 10, q]);
    send([200, { lastUpdateId: updateId, phase, indicative, bids: side('b', -1), asks: side('a', 1) }]);
  } else if (path === '/stats') send([200, { ...stat, resting: orders.size, phase, indicative, clients: clients.size }]);
  else send([404, { error: 'not found' }]);
});
server.on('upgrade', (req, s) => {
  if (req.url !== '/ws' || !req.headers['sec-websocket-key']) return s.destroy();
  const accept = createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  s.setNoDelay(true); clients.add(s);
  s.on('data', d => { if ((d[0] & 15) === 8) s.end(Buffer.from([0x88, 0])); });          // answer a close frame
  s.on('close', () => clients.delete(s)); s.on('error', () => s.destroy());
});
server.listen(PORT, '127.0.0.1', () => console.log(`auction server on http://localhost:${PORT}, entry ${ENTRY}s, no cancel ${NOCANCEL}s`));
run();
