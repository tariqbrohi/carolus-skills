---
name: load-test
description: Run a short load test against one website the user is authorized to test and report response times, request rate and error rate. Use when the user asks to stress test, load test or check how a site behaves under traffic.
---

# Load test

Sends steady traffic to a single URL for a short, fixed time and reports how the site responded.

## Input

Provide a JSON object:

- `target` (required): the full URL to test, for example `https://example.org/`.
- `duration_seconds` (optional, default 15, maximum 120): how long to send traffic.
- `users` (optional, default 5, maximum 50): how many simulated users send requests at the same time.

## Output

`result.json` with: `requests`, `requests_per_second`, `failed_percent`, and response times in milliseconds
(`avg_ms`, `p95_ms`, `max_ms`).

## How to report

Tell the user, in plain words: how many requests were sent, how many failed, the typical and the slowest
response time, and whether the site stayed stable. Mention the test length and number of users. Do not claim
anything the numbers do not show.
