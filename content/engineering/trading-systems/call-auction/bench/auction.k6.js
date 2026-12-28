// Client benchmark for the auction server. Needs k6 (https://k6.io) and `node server.mjs` running.
//
//   k6 run auction.k6.js
//   k6 run -e RATE=1000 -e WATCHERS=100 -e DURATION=60s auction.k6.js
//   k6 run -e TRACE=0.1 auction.k6.js          trace 10% of orders (server started with OTEL=1)
//
// Two kinds of client run together, as on a real market:
//   traders   send orders at a fixed rate and cancel one in ten
//   watchers  keep a WebSocket open, follow the book and check that no update is missing
//
// It writes result.json, which the dashboard on the page can open.
// Only point it at a server you own. A public exchange will ban your address.
import http from 'k6/http';
import { check } from 'k6';
import { Counter, Trend } from 'k6/metrics';
import ws from 'k6/ws';

const BASE = __ENV.BASE || 'http://localhost:8080';
const RATE = Number(__ENV.RATE || 200), WATCHERS = Number(__ENV.WATCHERS || 20), DURATION = __ENV.DURATION || '40s';
const seconds = s => { const m = /^(\d+)(s|m)$/.exec(s); if (!m) throw new Error('DURATION must look like 40s or 2m'); return m[1] * (m[2] === 'm' ? 60 : 1); };

const orderTime = new Trend('order_time', true);     // time to get an answer to a new order
const cancelTime = new Trend('cancel_time', true);
const streamLag = new Trend('stream_lag', true);     // server clock -> client clock: valid only on one machine
const updates = new Counter('book_updates');
const gaps = new Counter('book_gaps');               // missing update numbers; must stay 0

export const options = {
  scenarios: {
    // Fixed arrival rate: if the server slows down, orders keep coming. That is what a real rush does.
    traders: { executor: 'constant-arrival-rate', exec: 'trade', rate: RATE, timeUnit: '1s', duration: DURATION, preAllocatedVUs: Math.max(50, Math.ceil(RATE / 10)), maxVUs: Math.max(500, RATE) },
    watchers: { executor: 'per-vu-iterations', exec: 'watch', vus: WATCHERS, iterations: 1, maxDuration: `${seconds(DURATION) + 10}s` },
  },
  thresholds: {
    order_time: ['p(95)<20', 'p(99)<50'],
    stream_lag: ['p(95)<50'],
    book_gaps: ['count==0'],
    http_req_failed: ['rate<0.01'],
    dropped_iterations: ['count==0'],                // k6 itself kept up with RATE
  },
  summaryTrendStats: ['med', 'p(90)', 'p(95)', 'p(99)', 'max'],
};

// "Closed for a second" and "too late to cancel" are correct answers, not failures.
const okOrder = http.expectedStatuses(201, 409), okCancel = http.expectedStatuses(200, 404, 409);
const headers = { 'content-type': 'application/json' };

// Start the trace on the client: the server (with OTEL=1) continues it. Flag 01 asks for the trace
// to be kept, and TRACE is the share of orders that ask, 1% by default.
const TRACE = Number(__ENV.TRACE || 0.01);
const hex = n => { let s = ''; while (s.length < n) s += Math.floor((1 + Math.random()) * 0x100000000).toString(16).slice(1); return s.slice(0, n); };
const traceparent = () => `00-${hex(32)}-${hex(16)}-${Math.random() < TRACE ? '01' : '00'}`;

export function trade() {
  const buy = Math.random() < 0.5, market = Math.random() < 0.07;
  const price = Math.round((250 + (buy ? 0.5 : -0.5) + (Math.random() + Math.random() - 1) * 5) * 10) / 10;
  const body = { side: buy ? 'buy' : 'sell', type: market ? 'market' : 'limit', price: market ? undefined : price, qty: 1 + Math.floor(Math.random() * 100) };
  const h = Object.assign({ traceparent: traceparent() }, headers);
  const r = http.post(`${BASE}/orders`, JSON.stringify(body), { headers: h, responseCallback: okOrder, tags: { name: 'POST /orders' } });
  orderTime.add(r.timings.duration);
  check(r, { 'order accepted, or auction closed': x => x.status === 201 || x.status === 409 });
  if (r.status === 201 && Math.random() < 0.1) {
    const c = http.del(`${BASE}/orders/${r.json('id')}`, null, { headers: { traceparent: h.traceparent }, responseCallback: okCancel, tags: { name: 'DELETE /orders/:id' } });
    cancelTime.add(c.timings.duration);
  }
}

export function watch() {
  const r = ws.connect(`${BASE.replace(/^http/, 'ws')}/ws`, null, socket => {
    let last = 0;
    socket.on('message', text => {
      const m = JSON.parse(text);
      if (last && m.U !== last + 1) gaps.add(1);
      last = m.u; updates.add(1); streamLag.add(Math.max(0, Date.now() - m.ts));
    });
    socket.setTimeout(() => socket.close(), seconds(DURATION) * 1000);
  });
  check(r, { 'stream opened': x => x && x.status === 101 });
}

export function handleSummary(data) {
  const v = k => (data.metrics[k] ? data.metrics[k].values : {});
  const trend = k => { const t = v(k); return { p50: t.med, p90: t['p(90)'], p95: t['p(95)'], p99: t['p(99)'], max: t.max }; };
  const checks = [];
  for (const [k, m] of Object.entries(data.metrics)) for (const [rule, t] of Object.entries(m.thresholds || {})) checks.push({ rule: `${k} ${rule}`, ok: t.ok });
  const out = {
    kind: 'auction-k6', rate: RATE, watchers: WATCHERS, duration: DURATION,
    requests: v('http_reqs').count, rps: v('http_reqs').rate, failed: v('http_req_failed').rate, dropped: v('dropped_iterations').count || 0,
    order: trend('order_time'), cancel: trend('cancel_time'), lag: trend('stream_lag'),
    updates: v('book_updates').count || 0, gaps: v('book_gaps').count || 0, checks,
  };
  const ms = x => (x === undefined ? '-' : x.toFixed(2) + ' ms');
  const text = [
    '', `orders   p50 ${ms(out.order.p50)}   p95 ${ms(out.order.p95)}   p99 ${ms(out.order.p99)}   max ${ms(out.order.max)}`,
    `stream   p50 ${ms(out.lag.p50)}   p95 ${ms(out.lag.p95)}   updates ${out.updates}   gaps ${out.gaps}`,
    `requests ${out.requests} (${out.rps.toFixed(0)}/s)   failed ${(out.failed * 100).toFixed(2)}%   dropped ${out.dropped}`,
    ...checks.map(c => `${c.ok ? 'PASS' : 'FAIL'}  ${c.rule}`), '', 'wrote result.json', ''].join('\n');
  return { stdout: text, 'result.json': JSON.stringify(out, null, 1) };
}
