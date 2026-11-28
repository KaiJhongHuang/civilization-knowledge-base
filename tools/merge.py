#!/usr/bin/env python3
"""Merge new entries (one JSON object per line) into catalog.json, re-sort, and refresh the derived files.
Run from the repository root:  python3 tools/merge.py new1.jsonl [new2.jsonl ...]
With no arguments it only re-sorts and refreshes. Entries whose name or url already exists are skipped."""
import json, re, subprocess, sys, collections

T = json.load(open("taxonomy.json"))
zh = {s["id"]: s["zh"] for b in T for s in b["subs"]}
order = list(zh)
d = json.load(open("catalog.json"))
n0 = len(d)


def key(u):
    return re.sub(r"^https?://(www\.)?", "", u).rstrip("/").lower()


names = {r["name"] for r in d}
urls = {key(r["url"]) for r in d}
dup, add = [], []
for f in sys.argv[1:]:
    for line in open(f):
        if not line.strip():
            continue
        x = json.loads(line)
        if x["name"] in names or key(x["url"]) in urls:
            dup.append(x["name"])
            continue
        if zh.get(x["sub"]) != x["sector"]:
            sys.exit(f'{x["name"]}: sector "{x["sector"]}" does not match sub {x["sub"]}')
        names.add(x["name"])
        urls.add(key(x["url"]))
        add.append(x)
d += add
IMP = {"核心": 0, "常用": 1, "偏門": 2}
d.sort(key=lambda r: (order.index(r["sub"]), IMP.get(r["importance"], 1), "SABCD".index(r["tier"]), r["name"]))
with open("catalog.json", "w") as o:
    o.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in d) + "\n]\n")
print("skipped as already present:", dup)
print(n0, "->", len(d), dict(collections.Counter(x["sub"].split(".")[0] for x in add)))
subprocess.run([sys.executable, "tools/stats.py"], check=True)
sys.exit(subprocess.run([sys.executable, "tools/validate.py"]).returncode)
