#!/bin/sh
# Load test: reads /job/input.json, runs k6 for a short fixed time, writes /out/result.json.
set -eu
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f /job/input.json ] || { echo "missing /job/input.json" >&2; exit 2; }
exec k6 run --quiet --no-usage-report --no-summary "$HERE/test.js"
