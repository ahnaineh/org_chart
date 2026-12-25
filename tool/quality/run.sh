#!/usr/bin/env bash
# Draws 228 generated diagrams and compares crossings, overlaps, bends, length
# and area with those of September 2026. Fails when one is drawn worse. Run from
# the repository root; RENDER=dag_3,cyclic_0 also saves pictures of those.
set -euo pipefail
out=$(mktemp -d)
OUT=$out/results.json flutter test --no-pub tool/quality/measure.dart > "$out/log" ||
  { cat "$out/log"; exit 1; }
echo "Results in $out"
python3 "$(dirname "$0")/compare.py" "$(dirname "$0")/baseline.json" "$out/results.json"
