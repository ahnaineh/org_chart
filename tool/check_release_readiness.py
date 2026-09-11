"""Fail publication until every required slice has reviewed, committed evidence.

This checks the release record, not algorithm correctness. The CI validation jobs
still run independently. An evidence entry must name a real repository file.
"""
import json
from pathlib import Path
import sys

root = Path(__file__).resolve().parent.parent
record = json.loads((root / "release/readiness.json").read_text())
required = {
    "scene_coordinates", "crowded_geometry", "background_geometry",
    "interactive_performance", "gallery_and_extensions", "release_validation",
}
requirements = record.get("requirements", {})
failures = []
if record.get("package") != "dgramz" or set(requirements) != required:
    failures.append("Release record must contain all Dgramz requirements")
for name in sorted(required):
    item = requirements.get(name, {})
    if item.get("complete") is not True:
        failures.append(f"{name}: unfinished")
        continue
    evidence = item.get("evidence", [])
    if not evidence:
        failures.append(f"{name}: missing evidence")
    for entry in evidence:
        path = (root / entry).resolve()
        if not path.is_relative_to(root) or not path.is_file():
            failures.append(f"{name}: invalid evidence path {entry}")
if failures:
    print("Dgramz publication is blocked:\n- " + "\n- ".join(failures))
    sys.exit(1)
print("All required release records are complete; run final artifact validation.")
