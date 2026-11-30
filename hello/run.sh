#!/bin/sh
set -eu
MSG="$(jq -r '(.message // "hello") | tostring | .[0:200]' /job/input.json)"
jq -n --arg m "$MSG" --arg t "$(date -u +%Y-%m-%dT%H:%M:%SZ)" '{message:$m, ran_at:$t, network:"none"}' > /out/result.json
echo "hello: $MSG"
