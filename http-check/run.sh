#!/bin/sh
set -eu
TARGET="$(jq -r '.target // ""' /job/input.json)"
case "$TARGET" in http://*|https://*) ;; *) echo "input.target must be a full http(s) URL" >&2; exit 2 ;; esac
OUT="$(curl -sS -o /dev/null --max-time 15 --max-redirs 3 -L \
  -w '%{http_code} %{time_total} %{time_connect} %{size_download}' "$TARGET" 2>/tmp/err || true)"
set -- ${OUT:-0 0 0 0}
jq -n --arg t "$TARGET" --argjson s "${1:-0}" --arg tt "${2:-0}" --arg tc "${3:-0}" --argjson b "${4:-0}" \
  '{target:$t, reachable:($s>0), status:$s, total_ms:(($tt|tonumber)*1000|round), connect_ms:(($tc|tonumber)*1000|round), bytes:$b}' \
  > /out/result.json
cat /out/result.json
[ -s /tmp/err ] && head -c 300 /tmp/err >&2 || true
