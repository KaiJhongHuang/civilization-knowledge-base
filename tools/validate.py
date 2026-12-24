#!/usr/bin/env python3
"""Check catalog.json against taxonomy.json and the catalog's own rules.
Run from the repository root:  python3 tools/validate.py   (exit code 1 on any error)"""
import json, re, sys, collections

REQUIRED = ["sector", "sub", "name", "publisher", "scope", "url", "endpoint", "tier", "basis", "importance",
            "reach", "verified", "note", "name_en", "publisher_en", "basis_en", "note_en", "keys", "keys_en"]
OPTIONAL = ["mcp", "mcp_info", "mcp_info_en", "alt", "alt_kind", "alt_info", "alt_info_en", "sample", "returns", "returns_en"]
IMPORTANCE = ["核心", "常用", "偏門"]


def url_key(u):
    return re.sub(r"^https?://(www\.)?", "", u).rstrip("/").lower()


def source_id(x):  # same as catalog.html and mcp/core.js
    n = 5381
    for ch in (x["url"] + "|" + x["name"]).encode("utf-16-le").decode("utf-16-le"):
        for unit in ([ord(ch)] if ord(ch) < 0x10000 else
                     [0xD800 + ((ord(ch) - 0x10000) >> 10), 0xDC00 + ((ord(ch) - 0x10000) & 0x3FF)]):
            n = ((n << 5) + n + unit) & 0xFFFFFFFF
    return n


def country_names():
    """English country names from mcp/countries.js -> ISO code, to catch a scope written as a name."""
    out = {}
    for code, body in re.findall(r'^\s+([A-Z]{2}): \[(.*?)\],', open("mcp/countries.js").read(), re.M):
        if code == "EU":  # "Europe" is a legitimate regional scope (e.g. Council of Europe bodies)
            continue
        for w in re.findall(r'"([^"]+)"', body):
            if re.fullmatch(r"[a-z .'-]+", w) and len(w) > 3:
                out[w] = code
    out.update({"usa": "US", "uk": "GB"})
    return out


def main():
    COUNTRY_NAME = country_names()
    T = json.load(open("taxonomy.json"))
    zh = {s["id"]: s["zh"] for b in T for s in b["subs"]}
    order = list(zh)
    d = json.load(open("catalog.json"))
    errs = []
    names, urls, ids = collections.Counter(), collections.Counter(), collections.Counter()
    for i, x in enumerate(d):
        who = f'#{i + 1} {x.get("name", "?")}'
        miss = [k for k in REQUIRED if k not in x]
        extra = [k for k in x if k not in REQUIRED and k not in OPTIONAL]
        if miss or extra:
            errs.append(f"{who}: missing {miss} unknown {extra}")
            continue
        if zh.get(x["sub"]) != x["sector"]:
            errs.append(f'{who}: sector "{x["sector"]}" does not match sub {x["sub"]}')
        if x["tier"] not in "SABC" or len(x["tier"]) != 1:
            errs.append(f"{who}: tier {x['tier']}")
        if x["reach"] not in ("o", "g", "k", "b", "?"):
            errs.append(f"{who}: reach {x['reach']}")
        if x["scope"].strip().lower() in COUNTRY_NAME:
            errs.append(f'{who}: scope "{x["scope"]}" should be the ISO code {COUNTRY_NAME[x["scope"].strip().lower()]}')
        if x["importance"] not in IMPORTANCE:
            errs.append(f"{who}: importance {x['importance']}")
        if not x["url"].startswith("http"):
            errs.append(f"{who}: url")
        if x["verified"] and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", x["verified"]):
            errs.append(f"{who}: verified must be YYYY-MM-DD or empty")
        if x.get("sample") and not x["verified"]:
            errs.append(f"{who}: has a sample but is not marked verified")
        if "？" in x["note"] or re.search(r"\?(\s|$)", x["note_en"]):
            errs.append(f"{who}: question mark in note")
        for k in ("name", "publisher", "basis", "note", "keys", "name_en", "publisher_en", "basis_en", "note_en", "keys_en"):
            if not str(x[k]).strip():
                errs.append(f"{who}: empty {k}")
        names[x["name"]] += 1
        urls[url_key(x["url"])] += 1
        ids[source_id(x)] += 1
    errs += [f"duplicate name: {n}" for n, c in names.items() if c > 1]
    errs += [f"duplicate id (same url and name): {n}" for n, c in ids.items() if c > 1]
    subs = [x["sub"] for x in d if x.get("sub") in zh]
    if subs != sorted(subs, key=order.index):
        errs.append("catalog.json is not sorted by field order (run tools/merge.py with no arguments to re-sort)")
    dup_urls = sum(1 for c in urls.values() if c > 1)
    for e in errs[:60]:
        print("ERROR", e)
    print(f"{len(d)} entries, {len(errs)} errors, {dup_urls} urls shared by more than one entry (allowed)")
    return 1 if errs else 0


if __name__ == "__main__":
    sys.exit(main())
