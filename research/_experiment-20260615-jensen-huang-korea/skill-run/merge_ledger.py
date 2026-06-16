#!/usr/bin/env python3
"""Merge evidence/*.md per-perspective ledgers into a globally-numbered ledger.md.
Dedupes by normalized URL, keeps the highest reliability tier seen, records which
perspectives cited each source. Prints type/tier distribution + counts."""
import re, glob, os, sys, json
from collections import OrderedDict, Counter

EV = os.path.join(os.path.dirname(__file__), "evidence")
entries = []  # raw per-file entries

entry_re = re.compile(r'^## \[([^\]]+)\]\s*(.*)$')
for path in sorted(glob.glob(os.path.join(EV, "*.md"))):
    if os.path.basename(path) == "ledger.md":
        continue
    persp = os.path.basename(path).replace(".md", "")
    cur = None
    with open(path, encoding="utf-8") as f:
        for line in f:
            m = entry_re.match(line)
            if m:
                if cur:
                    entries.append(cur)
                cur = {"persp": persp, "local": m.group(1).strip(),
                       "title": m.group(2).strip(), "url": "", "type": "", "tier": "", "raw": line}
                continue
            if cur is None:
                continue
            l = line.strip()
            if l.lower().startswith("- url:"):
                cur["url"] = l.split(":", 1)[1].strip()
            # meta line with type / published / reliability
            if "reliability:" in l.lower():
                tm = re.search(r'reliability:\s*([A-DSF][\w/+-]*)', l, re.I)
                if tm:
                    cur["tier"] = tm.group(1).strip().upper()[:1]
            if l.lower().startswith("- type:"):
                ty = re.search(r'type:\s*([a-zA-Z/_-]+)', l)
                if ty:
                    cur["type"] = ty.group(1).split("/")[0].strip().lower()
    if cur:
        entries.append(cur)

def norm(u):
    u = u.strip().strip('"').strip("'").rstrip(').,;')
    u = re.sub(r'^https?://', '', u)
    u = re.sub(r'^www\.', '', u)
    u = u.rstrip('/')
    return u.lower()

# dedupe by normalized URL; non-URL entries (e.g. grok/X query) keyed by title
tier_rank = {"A": 4, "B": 3, "C": 2, "D": 1, "S": 3, "F": 3, "": 0}
merged = OrderedDict()
for e in entries:
    key = norm(e["url"]) if e["url"] and "://" in ("https://"+e["url"] if not e["url"].startswith("http") else e["url"]) else None
    if e["url"]:
        key = norm(e["url"])
    else:
        key = "nourl::" + e["title"][:40].lower()
    if key in merged:
        m = merged[key]
        m["persps"].add(e["persp"])
        if tier_rank.get(e["tier"], 0) > tier_rank.get(m["tier"], 0):
            m["tier"] = e["tier"]
        if not m["type"] and e["type"]:
            m["type"] = e["type"]
    else:
        merged[key] = {"url": e["url"], "title": e["title"], "type": e["type"],
                       "tier": e["tier"], "persps": {e["persp"]}, "local": e["local"]}

# assign global IDs
ledger = []
for i, (k, v) in enumerate(merged.items(), 1):
    v["sid"] = f"S{i}"
    ledger.append(v)

# write ledger.md
out = [f"# evidence/ledger.md — consolidated global ledger",
       f"총 {len(entries)} 항목 → 중복 제거 후 **{len(ledger)} 고유 출처**.", ""]
for v in ledger:
    persps = ",".join(sorted(v["persps"]))
    out.append(f"## [{v['sid']}] {v['title']}")
    out.append(f"- url: {v['url']}")
    out.append(f"- type: {v['type'] or '?'} / tier: {v['tier'] or '?'} / cited-by: {persps}")
    out.append("")
with open(os.path.join(EV, "ledger.md"), "w", encoding="utf-8") as f:
    f.write("\n".join(out))

# stats
type_dist = Counter(v["type"] or "unknown" for v in ledger)
tier_dist = Counter(v["tier"] or "?" for v in ledger)
print(f"raw entries: {len(entries)}")
print(f"unique sources (global IDs): {len(ledger)}")
print(f"type distribution: {dict(type_dist)}")
print(f"tier distribution: {dict(tier_dist)}")
ab = tier_dist.get("A",0)+tier_dist.get("B",0)
print(f"tier A+B count: {ab} ({100*ab/len(ledger):.0f}%)  |  tier A (primary): {tier_dist.get('A',0)} ({100*tier_dist.get('A',0)/len(ledger):.0f}%)")
# machine-readable
with open(os.path.join(EV, "ledger_index.json"), "w", encoding="utf-8") as f:
    json.dump([{"sid":v["sid"],"url":v["url"],"type":v["type"],"tier":v["tier"],
                "title":v["title"],"persps":sorted(v["persps"])} for v in ledger], f, ensure_ascii=False, indent=1)
