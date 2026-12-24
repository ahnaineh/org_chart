#!/usr/bin/env bash
# Draws 228 generated graphs and compares crossings, overlap, bends, length and
# area with baseline.json (the September 2026 sources). Run from the repo root.
set -euo pipefail
out=$(mktemp -d)
OUT_JSON=$out/families.json flutter test --no-pub tool/quality/graph_families.dart > /dev/null
OUT_JSON=$out/crowded.json flutter test --no-pub tool/quality/crowded_scenes.dart > /dev/null
python3 "$(dirname "$0")/compare.py" "$out"
