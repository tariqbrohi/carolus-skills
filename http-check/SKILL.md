---
name: http-check
description: Make one request to a website and report whether it answered, the status code and how long it took. Use when the user asks whether a site is up or how fast it responds.
---

# HTTP check

Makes a single GET request to one URL. It does not load the site.

## Input

- `target` (required): the full URL, for example `https://example.org/`.

## Output

`result.json` with `target`, `reachable` (true/false), `status` (HTTP status code, 0 when unreachable),
`total_ms`, `connect_ms` and `bytes`.

## How to report

Say whether the site answered, with which status code, and how long it took. If it was unreachable, say so
plainly and do not guess the reason.
