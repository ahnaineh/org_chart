"""Compares measured drawings with a baseline: compare.py BASELINE RESULTS"""
import collections, json, sys

WEIGHTS = {
    "length": 1, "bends": 24, "crossings": 80, "overlap": 8, "contacts": 120,
    "proximity": 2, "drift": 1, "crowding": 2, "malformed": 1e6,
}
SHOWN = ["crossings", "overlap", "contacts", "bends", "length", "drift",
         "straight", "crowding", "malformed"]


def cost(scene):
    return sum(weight * scene.get(name, 0) for name, weight in WEIGHTS.items())


baseline, results = (json.load(open(path)) for path in sys.argv[1:3])
missing = baseline.keys() - results.keys()
if missing:
    sys.exit(f"Not measured: {sorted(missing)}")
# The baseline knows fewer metrics of genograms.
results = {name: {metric: results[name][metric] for metric in scene}
           for name, scene in baseline.items()}
ratios = {name: cost(results[name]) / max(1, cost(baseline[name])) for name in baseline}
families = collections.defaultdict(list)
for name, scene in baseline.items():
    families[scene["family"]].append(name)

print(f"{'family':<20}{'n':>4}{'better':>7}{'worse':>6}{'cost':>6}"
      + "".join(f"{name:>15}" for name in SHOWN))
for family, names in families.items():
    total = lambda scenes, value: sum(value(scenes[name]) for name in names)
    line = f"{family:<20}{len(names):>4}"
    line += f"{sum(ratios[name] < .98 for name in names):>7}"
    line += f"{sum(ratios[name] > 1.02 for name in names):>6}"
    line += f"{total(results, cost) / total(baseline, cost):>6.2f}"
    for metric in SHOWN:
        before, after = (total(s, lambda x: x.get(metric, 0)) for s in (baseline, results))
        line += f"{f'{before:.0f}>{after:.0f}':>15}"
    print(line)

worse = sorted((name for name in ratios if ratios[name] > 1.02), key=ratios.get)
total = sum(map(cost, (results[n] for n in baseline))) / sum(map(cost, baseline.values()))
print(f"worse {len(worse)} of {len(baseline)} | total {total:.3f}"
      f" | mean {sum(ratios.values()) / len(ratios):.3f}")
for name in reversed(worse):
    print(f"  {ratios[name]:.2f} {name}")
sys.exit(bool(worse))
