#!/usr/bin/env python3
"""Regenerate stats.json (the small file the home page reads) from catalog.json and taxonomy.json.
Run from the repository root after every change to catalog.json:  python3 tools/stats.py"""
import json
T = json.load(open("taxonomy.json"))
d = json.load(open("catalog.json"))
per = {b["id"]: 0 for b in T}
for r in d:
    per[r["sub"].split(".")[0]] += 1
s = {
    "sources": len(d),
    "fields": sum(len(b["subs"]) for b in T),
    "verified": sum(1 for r in d if r.get("verified")),
    "examples": sum(1 for r in d if r.get("sample")),
    "branches": [per[b["id"]] for b in T],
}
json.dump(s, open("stats.json", "w"), separators=(",", ":"))
# The home page shows these numbers before stats.json loads; keep the static copies in step.
import re
h = open("index.html").read()
n = str(s["sources"])
h = re.sub(r'(id="n-(?:src|all)">)\d+(<)', r"\g<1>" + n + r"\2", h)
h = re.sub(r"(搜尋 )\d+( 個來源)", r"\g<1>" + n + r"\2", h)
h = re.sub(r"(Search )\d+( sources)", r"\g<1>" + n + r"\2", h)
open("index.html", "w").write(h)
print(s)
