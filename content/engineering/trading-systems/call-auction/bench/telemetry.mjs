// OpenTelemetry for the auction server: traces, metrics and logs over OTLP.
// server.mjs loads this file only when OTEL=1.
//
//   npm install && OTEL=1 node server.mjs
//
// It sends to http://localhost:4318. The usual variables work, e.g. OTEL_EXPORTER_OTLP_ENDPOINT.
import { startNodeSdk } from '@opentelemetry/sdk-node';
import { trace, metrics, logs, context, propagation, SpanKind, SpanStatusCode, SeverityNumber } from '@opentelemetry/api';

process.env.OTEL_METRIC_EXPORT_INTERVAL ??= '5000';
process.env.OTEL_METRIC_EXPORT_TIMEOUT ??= '4000';
process.env.OTEL_BSP_MAX_QUEUE_SIZE ??= '20000';              // an uncross ends many spans at once; the default 2048 would drop some
const sdk = startNodeSdk({ resourceAttributes: { 'service.name': 'auction-server' } });
for (const s of ['SIGINT', 'SIGTERM']) process.once(s, async () => { await sdk.shutdown().catch(() => {}); process.exit(0); });

const tracer = trace.getTracer('auction'), meter = metrics.getMeter('auction'), logger = logs.getLogger('auction');

/* metrics: names and units follow the OpenTelemetry conventions, so durations are in seconds */
const seconds = (name, description) => meter.createHistogram(name, { description, unit: 's', advice: { explicitBucketBoundaries: [.0001, .00025, .0005, .001, .0025, .005, .01, .025, .05, .1, .25, .5, 1] } });
const httpTime = seconds('http.server.request.duration', 'Time to answer a request');
const priceTime = seconds('auction.price.duration', 'Time to compute the auction price');
const uncrossTime = seconds('auction.uncross.duration', 'Time to compute the price and the fills');
const ordersIn = meter.createCounter('auction.orders', { description: 'Accepted orders', unit: '{order}' });
const volume = meter.createCounter('auction.matched.volume', { description: 'Matched quantity' });
const cancels = meter.createCounter('auction.cancels', { description: 'Cancelled orders', unit: '{order}' });

/* logs: passing the context puts the trace ID and span ID on the record */
const log = (severityText, body, attributes, ctx = context.active()) =>
  logger.emit({ severityNumber: SeverityNumber[severityText], severityText, body, attributes, context: ctx });

export const telemetry = {
  gauges(read) {
    meter.createObservableGauge('auction.orders.resting', { description: 'Orders waiting in the book', unit: '{order}' }).addCallback(g => g.observe(read().resting));
    meter.createObservableGauge('auction.stream.clients', { description: 'Open WebSocket readers', unit: '{client}' }).addCallback(g => g.observe(read().clients));
  },

  // One span per request. If the client sent a traceparent header, the span joins the client's trace.
  request(req, route) {
    const parent = propagation.extract(context.active(), req.headers), t = performance.now();
    const span = tracer.startSpan(`${req.method} ${route}`, { kind: SpanKind.SERVER, attributes: { 'http.request.method': req.method, 'http.route': route } }, parent);
    const ctx = trace.setSpan(parent, span);
    return {
      ctx, span,
      end(code, body) {
        span.setAttribute('http.response.status_code', code);
        if (code >= 500) span.setStatus({ code: SpanStatusCode.ERROR });
        if (code >= 400) log('WARN', `request refused: ${body.error}`, { 'http.route': route, 'http.response.status_code': code }, ctx);
        span.end();
        httpTime.record((performance.now() - t) / 1000, { 'http.request.method': req.method, 'http.route': route, 'http.response.status_code': code });
      },
    };
  },

  // Remember the trace on the order: it is needed again at the uncross, seconds later.
  accepted(o, req) {
    const side = o.side > 0 ? 'buy' : 'sell', type = o.px == null ? 'market' : 'limit';
    ordersIn.add(1, { side, type });                          // never the order ID here: each value becomes a new time series
    req.span.setAttributes({ 'auction.order.id': o.id, 'auction.order.side': side, 'auction.order.type': type });
    if (req.span.isRecording()) { o.ctx = req.ctx; log('INFO', 'order accepted', { 'auction.order.id': o.id }, req.ctx); }
  },
  cancelled(id, req) { cancels.add(1); req.span.setAttribute('auction.order.id', id); },
  phase(phase) { log('INFO', `phase ${phase}`, { 'auction.phase': phase }); },
  priced(ms) { priceTime.record(ms / 1000); },

  // The uncross belongs to thousands of orders, so it cannot be the child of one of them.
  // It gets its own trace, and each traced order gets a "fill" span that links to it.
  uncrossed(startedAt, ms, res, fills, orders) {
    uncrossTime.record(ms / 1000);
    if (res) volume.add(res.vol);
    const attributes = { 'auction.orders': orders.length, 'auction.orders.filled': fills.size, 'auction.price': res ? res.px / 10 : undefined, 'auction.volume': res ? res.vol : 0 };
    const span = tracer.startSpan('uncross', { root: true, startTime: startedAt, attributes }), ctx = trace.setSpan(context.active(), span);
    log('INFO', res ? `uncrossed ${res.vol} at ${res.px / 10}` : 'nothing crossed', attributes, ctx);
    const links = [{ context: span.spanContext() }], endedAt = startedAt + ms;
    for (const o of orders) {
      if (!o.ctx) continue;
      const filled = fills.get(o) || 0;
      tracer.startSpan(filled ? 'fill' : 'not filled', { startTime: startedAt, links, attributes: { 'auction.order.id': o.id, 'auction.order.filled': filled, 'auction.price': res ? res.px / 10 : undefined } }, o.ctx).end(endedAt);
    }
    span.end(endedAt);
  },
};
