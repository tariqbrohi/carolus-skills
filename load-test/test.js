import http from 'k6/http';
import { Trend, Counter, Rate } from 'k6/metrics';

const input = JSON.parse(open('/job/input.json'));
const target = String(input.target || '');
if (!/^https?:\/\//.test(target)) {
  throw new Error('input.target must be a full http(s) URL');
}
const clamp = (v, def, min, max) => {
  const n = Number.isFinite(Number(v)) ? Math.floor(Number(v)) : def;
  return Math.min(max, Math.max(min, n));
};
const duration = clamp(input.duration_seconds, 15, 1, 120);
const users = clamp(input.users, 5, 1, 50);

const took = new Trend('took', true);
const sent = new Counter('sent');
const failed = new Rate('failed');

export const options = { vus: users, duration: `${duration}s`, summaryTrendStats: ['avg', 'p(95)', 'max'] };

export default function () {
  const res = http.get(target, { timeout: '10s', redirects: 3 });
  sent.add(1);
  took.add(res.timings.duration);
  failed.add(res.status === 0 || res.status >= 500);
}

export function handleSummary(data) {
  const m = data.metrics;
  const round = (n) => Math.round((n || 0) * 10) / 10;
  const requests = m.sent ? m.sent.values.count : 0;
  const result = {
    target,
    duration_seconds: duration,
    users,
    requests,
    requests_per_second: round(requests / duration),
    failed_percent: round((m.failed ? m.failed.values.rate : 0) * 100),
    avg_ms: round(m.took ? m.took.values.avg : 0),
    p95_ms: round(m.took ? m.took.values['p(95)'] : 0),
    max_ms: round(m.took ? m.took.values.max : 0),
  };
  return { '/out/result.json': JSON.stringify(result, null, 2), stdout: JSON.stringify(result) + '\n' };
}
