#!/usr/bin/env python3
"""Merge per-perspective evidence files into a global ledger.md with S# IDs.
Parses entries that start with '## [<localid>]', grabs title, first URL,
reliability tier, type, published date, and the first claim line."""
import re, glob, os, collections

EV_DIR = os.path.join(os.path.dirname(__file__), "evidence")
files = sorted(glob.glob(os.path.join(EV_DIR, "*.md")))

entry_re = re.compile(r'^##\s*\[([^\]]+)\]\s*(.*)$')
url_re = re.compile(r'(https?://[^\s)>"·]+)')
tier_re = re.compile(r'reliability[:\s]+([ABCD])\b', re.I)
type_re = re.compile(r'\b(news|vendor|docs?|paper|blog|forum|data|video|report)\b', re.I)
pub_re = re.compile(r'published[:\s]+([0-9]{4}-[0-9]{2}(?:-[0-9]{2})?)', re.I)

def norm(u):
    u = u.rstrip('.,)')
    u = re.sub(r'^https?://', '', u)
    u = re.sub(r'^www\.', '', u)
    u = u.rstrip('/')
    return u.lower()

entries = []  # (localid, title, url, tier, type, pub, claim, srcfile)
for f in files:
    base = os.path.basename(f)
    txt = open(f, encoding='utf-8').read()
    lines = txt.splitlines()
    blocks = []
    cur = None
    for ln in lines:
        m = entry_re.match(ln)
        if m:
            if cur: blocks.append(cur)
            cur = [m.group(1).strip(), m.group(2).strip(), []]
        elif cur is not None:
            cur[2].append(ln)
    if cur: blocks.append(cur)
    for lid, title, body in blocks:
        btxt = "\n".join(body)
        urls = url_re.findall(btxt)
        url = urls[0] if urls else ""
        tier = (tier_re.search(btxt) or [None, ""])[1] if tier_re.search(btxt) else ""
        typ = (type_re.search(btxt).group(1) if type_re.search(btxt) else "")
        pub = (pub_re.search(btxt).group(1) if pub_re.search(btxt) else "")
        # first claim
        claim = ""
        cm = re.search(r'C1\s*\[[^\]]+\]:\s*(.+)', btxt)
        if cm: claim = cm.group(1).strip()
        entries.append([lid, title, url, tier.upper(), typ.lower(), pub, claim, base])

# dedupe by normalized URL (keep first; record extra local ids)
by_url = collections.OrderedDict()
no_url = []
for e in entries:
    if not e[2]:
        no_url.append(e); continue
    k = norm(e[2])
    if k in by_url:
        by_url[k][8].append(e[0]) if len(by_url[k])>8 else by_url[k].append([e[0]])
    else:
        e2 = e + [[]]  # slot for dup local ids
        by_url[k] = e2

print(f"total entries parsed: {len(entries)}")
print(f"unique URLs: {len(by_url)}")
print(f"entries without URL: {len(no_url)}")

# assign global IDs S1..Sn in file order
out = ["# Consolidated Evidence Ledger — Vera Rubin DRAM 축소\n",
       f"\n총 파싱 엔트리: {len(entries)} · 고유 URL 소스: {len(by_url)} · URL 없는 엔트리: {len(no_url)}\n",
       "\n글로벌 ID는 S1..Sn. `was:` = 관점별 로컬 ID. 상세 claim/인용은 evidence/<관점>.md 원본 참조.\n\n---\n"]
sid = 0
mapping = []
for k, e in by_url.items():
    sid += 1
    lid, title, url, tier, typ, pub, claim, base, dups = e
    was = lid + ("," + ",".join(d[0] if isinstance(d,list) else d for d in dups) if dups else "")
    out.append(f"## [S{sid}] {title}".rstrip() + "\n")
    out.append(f"- url: {url}\n")
    meta = []
    if tier: meta.append(f"reliability {tier}")
    if typ: meta.append(typ)
    if pub: meta.append(f"published {pub}")
    meta.append(f"was {was}")
    meta.append(f"src {base}")
    out.append("- " + " · ".join(meta) + "\n")
    if claim:
        out.append(f"- C1: {claim[:400]}\n")
    out.append("\n")
    mapping.append((f"S{sid}", was, url, tier))

open(os.path.join(os.path.dirname(__file__), "evidence", "ledger.md"), "w", encoding='utf-8').write("".join(out))

# tier distribution
tiers = collections.Counter(e[3] for e in by_url.values())
print("tier distribution (unique sources):", dict(tiers))
# quick csv map for reference
with open(os.path.join(os.path.dirname(__file__), "ledger_map.tsv"), "w", encoding='utf-8') as fh:
    for sid_, was, url, tier in mapping:
        fh.write(f"{sid_}\t{was}\t{tier}\t{url}\n")
print("wrote evidence/ledger.md and ledger_map.tsv")
