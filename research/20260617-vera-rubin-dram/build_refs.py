#!/usr/bin/env python3
"""Generate references_block.html (<li id=src-S#>) from evidence/ledger.md."""
import re, os, html

LED = os.path.join(os.path.dirname(__file__), "evidence", "ledger.md")
txt = open(LED, encoding="utf-8").read()
blocks = re.split(r'\n## \[S', txt)[1:]

# domain-based tier fallback for entries parsed without explicit reliability
A_DOM = ("trendforce.com", "developer.nvidia.com", "investors.micron.com",
         "micron.com", "skhynix.com", "samsung.com", "tomshardware.com")
def guess_tier(url, t):
    if t: return t
    u = url.lower()
    if any(d in u for d in A_DOM): return "B"
    if any(d in u for d in ("substack", "blog", "medium", "reddit", "kucoin")): return "C"
    return "C"

def domain(url):
    m = re.sub(r'^https?://(www\.)?', '', url)
    return m.split('/')[0]

lis = []
n = 0
for b in blocks:
    n += 1
    lines = b.splitlines()
    head = lines[0]
    sid_m = re.match(r'(\d+)\]\s*(.*)', head)
    if not sid_m:
        continue
    sid = int(sid_m.group(1))
    title = sid_m.group(2).strip() or f"source {sid}"
    body = "\n".join(lines[1:])
    url_m = re.search(r'url:\s*(\S+)', body)
    url = url_m.group(1) if url_m else ""
    tier_m = re.search(r'reliability ([ABCD])', body)
    tier = tier_m.group(1) if tier_m else ""
    type_m = re.search(r'reliability [ABCD] · (\w+)', body) or re.search(r'· (news|blog|vendor|docs|paper|data|video|report)', body)
    typ = type_m.group(1) if type_m else "news"
    pub_m = re.search(r'published (\d{4}-\d{2}(?:-\d{2})?)', body)
    pub = pub_m.group(1) if pub_m else "n.d."
    tier = guess_tier(url, tier).lower()
    # clean title: strip trailing parenthetical fetch notes for readability but keep
    t_disp = html.escape(title)
    dom = html.escape(domain(url)) if url else ""
    href = html.escape(url) if url else "#"
    src_label = f"{typ} · {dom} · published {pub} · accessed 2026-06-17"
    li = (f'        <li id="src-S{sid}">\n'
          f'          <span><a href="{href}" rel="noopener">{t_disp}</a>'
          f'<span class="tier tier-{tier}">{tier.upper()}</span>\n'
          f'          <span class="src-meta">{html.escape(src_label)}</span></span>\n'
          f'        </li>')
    lis.append((sid, li))

lis.sort(key=lambda x: x[0])
# verify contiguous
ids = [s for s,_ in lis]
gaps = [i for i in range(1, max(ids)+1) if i not in ids]
print(f"references: {len(lis)} entries, max id S{max(ids)}, gaps: {gaps}")

out = "\n".join(li for _, li in lis)
open(os.path.join(os.path.dirname(__file__), "references_block.html"), "w", encoding="utf-8").write(out)
print("wrote references_block.html")
