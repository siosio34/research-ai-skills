#!/usr/bin/env python3
"""Validate a deep-research-report HTML file. Stdlib only.

Usage: validate_report.py REPORT.html [--min-words N] [--max-words N]

Checks (FAIL = must fix, WARN = judgment call):
- required sections present by id
- every internal href="#..." resolves to an existing id
- every citation [S#] resolves to a reference li, and references aren't orphaned
- references have an http(s) link
- no leftover placeholders ({{...}}, <!-- FILL, TODO, lorem)
- body word count above an anti-truncation floor (no upper cap; length is an output of breadth)
- readability floors: TOC entries, analysis subsections, a table, uncertainty markup
Exit 0 if no FAILs.
"""
import re
import sys
from html.parser import HTMLParser

REQUIRED_IDS = ["summary", "toc", "insights", "analysis", "comparison",
                "risks", "conclusion", "references", "methodology"]


class Scan(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.internal_hrefs = []          # (href, approximate position)
        self.external_links = []
        self.ref_ids = []                 # ids of li under #references
        self.cite_targets = []            # hrefs inside sup.cite
        self.text_parts = []
        self.tables = 0
        self.charts = 0
        self.toc_links = 0
        self.analysis_subs = 0
        self.uncertain_callouts = 0
        self.ref_li_links = {}            # ref li id -> has external link
        self._stack = []                  # (tag, classes, id)
        self._in_cite = 0
        self._in_caption = 0
        self._in_toc = 0
        self._in_refs = 0
        self._cur_ref_li = None
        self._skip_text = 0               # style/script depth

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        cls = (a.get("class") or "").split()
        i = a.get("id")
        if i:
            self.ids.add(i)
        if tag in ("style", "script"):
            self._skip_text += 1
        if tag == "table":
            self.tables += 1
        if tag == "figure" and "chart" in cls:
            self.charts += 1
        if tag == "figcaption":
            self._in_caption += 1
        if tag == "nav" and i == "toc":
            self._in_toc += 1
        elif self._in_toc and tag == "nav":
            self._in_toc += 1
        if tag == "section" and "sub" in cls:
            self.analysis_subs += 1
        if "callout" in cls and ("uncertain" in cls or "conflict" in cls):
            self.uncertain_callouts += 1
        if tag == "sup" and "cite" in cls:
            self._in_cite += 1
        if tag == "section" and i == "references":
            self._in_refs += 1
        if self._in_refs and tag == "li":
            self._cur_ref_li = i
            if i:
                self.ref_ids.append(i)
                self.ref_li_links.setdefault(i, False)
        if tag == "a":
            href = a.get("href", "")
            if href.startswith("#"):
                self.internal_hrefs.append(href)
                # citations live in sup.cite OR in a chart's figcaption (chart sources)
                if self._in_cite or (self._in_caption and href.startswith("#src-")):
                    self.cite_targets.append(href)
                if self._in_toc:
                    self.toc_links += 1
            elif href.startswith(("http://", "https://")):
                self.external_links.append(href)
                if self._in_refs and self._cur_ref_li:
                    self.ref_li_links[self._cur_ref_li] = True

    def handle_endtag(self, tag):
        if tag in ("style", "script") and self._skip_text:
            self._skip_text -= 1
        if tag == "sup" and self._in_cite:
            self._in_cite -= 1
        if tag == "figcaption" and self._in_caption:
            self._in_caption -= 1
        if tag == "nav" and self._in_toc:
            self._in_toc -= 1
        if tag == "section" and self._in_refs:
            self._in_refs -= 1
        if tag == "li" and self._in_refs:
            self._cur_ref_li = None

    def handle_data(self, data):
        if not self._skip_text:
            self.text_parts.append(data)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    opts = {k: int(v) for k, v in
            (a.lstrip("-").split("=") for a in sys.argv[1:] if a.startswith("--"))}
    if not args:
        print(__doc__)
        return 2
    path = args[0]
    min_words = opts.get("min-words", 2000)   # anti-truncation floor only, not a target
    max_words = opts.get("max-words", 0)       # 0 = no upper limit (length is not capped)

    src = open(path, encoding="utf-8").read()
    s = Scan()
    s.feed(src)

    fails, warns = [], []

    for rid in REQUIRED_IDS:
        if rid not in s.ids:
            fails.append(f"missing required section id: #{rid}")

    for ph, label in [(r"\{\{[A-Z_]+\}\}", "{{PLACEHOLDER}}"),
                      (r"<!--\s*FILL", "<!-- FILL comment"),
                      (r"\bTODO\b", "TODO"),
                      (r"\blorem ipsum\b", "lorem ipsum")]:
        n = len(re.findall(ph, src, re.I))
        if n:
            fails.append(f"{n} leftover placeholder(s): {label}")

    broken = sorted({h for h in s.internal_hrefs if h[1:] not in s.ids})
    if broken:
        fails.append(f"broken internal anchors: {', '.join(broken[:10])}")

    cited = {h[1:] for h in s.cite_targets}
    refs = set(s.ref_ids)
    bad_cites = sorted(cited - refs)
    if bad_cites:
        fails.append(f"citations pointing to missing references: {bad_cites[:10]}")
    orphans = sorted(refs - cited)
    if orphans:
        warns.append(f"{len(orphans)} reference(s) never cited inline: {orphans[:10]}")
    if not s.cite_targets:
        fails.append("no inline citations (sup.cite) found")
    nolink = [r for r, has in s.ref_li_links.items() if not has]
    if nolink:
        fails.append(f"references without an external link: {nolink[:10]}")

    body_text = " ".join(s.text_parts)
    words = len(re.findall(r"[A-Za-z0-9가-힣]+", body_text))
    chars_nospace = len(re.sub(r"\s", "", body_text))   # visible characters (Korean: 자 단위)
    hangul = len(re.findall(r"[가-힣]", body_text))
    # Length is an OUTPUT of breadth (perspectives + sources), not a capped dial.
    # FAIL only catches a truncated/broken body; there is no upper limit — a richer,
    # longer report is never penalized. Drive length via perspective/source floors.
    if words < min_words:
        fails.append(f"body truncated/too short: ~{words} words < {min_words} (anti-truncation floor)")
    elif words < 6000:
        warns.append(f"~{words} words — below the deep target (~6000+); add perspectives/evidence if the topic supports it")

    if s.toc_links < 7:
        fails.append(f"TOC has only {s.toc_links} links (expect one per section)")
    if s.analysis_subs < 3:
        fails.append(f"only {s.analysis_subs} analysis subsections (need >= 3)")
    if s.tables < 1:
        fails.append("no comparison table found")
    if s.uncertain_callouts < 1:
        warns.append("no .callout.uncertain/.conflict — really nothing uncertain?")
    if len(refs) < 40:
        warns.append(f"only {len(refs)} references — thin for a deep run (target >= 60; run another fan-out)")

    print(f"report: {path}")
    print(f"chars: ~{chars_nospace} visible (한글 {hangul}자) · ~{words} words(어절)")
    print(f"stats: ~{words} words · {len(refs)} references · "
          f"{len(s.cite_targets)} inline citations · {s.tables} table(s) · "
          f"{s.charts} chart(s) · "
          f"{s.analysis_subs} analysis subsections · {s.toc_links} TOC links")
    for f in fails:
        print(f"FAIL: {f}")
    for w in warns:
        print(f"WARN: {w}")
    print("RESULT:", "FAIL" if fails else "PASS")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
