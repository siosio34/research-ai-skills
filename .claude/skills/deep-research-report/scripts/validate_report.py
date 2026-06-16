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
- source-coverage reconciliation: how many sources read in evidence/*.md actually made
  it into the report (WARN if a deep run cites <70% of what its subagents read —
  the reference list must mirror the breadth read, not a trimmed token subset)
Exit 0 if no FAILs.
"""
import os
import glob
import re
import sys
from html.parser import HTMLParser


def _norm_url(u):
    """Normalize a URL for set-comparison: drop fragment, trailing punctuation/slash."""
    u = u.strip().split("#", 1)[0]
    u = u.rstrip(".,;)>\"'　 ")
    u = re.sub(r"/+$", "", u)
    return u


def evidence_coverage(report_path, report_urls):
    """Reconcile sources actually READ (evidence/*.md) against sources CITED (report).

    Catches the 'trimmed token subset' failure: subagents read 100+ sources but the
    ledger/report only surfaces a fraction. Returns (read_count, cited_from_read,
    coverage_ratio, sample_dropped) or None if no evidence dir is found.
    """
    run_dir = os.path.dirname(os.path.abspath(report_path))
    ev_dir = os.path.join(run_dir, "evidence")
    files = glob.glob(os.path.join(ev_dir, "*.md"))
    # exclude the consolidated ledger itself — it mirrors the report, not the raw read set
    files = [f for f in files if os.path.basename(f).lower() not in ("ledger.md",)]
    if not files:
        return None
    read = set()
    for f in files:
        try:
            txt = open(f, encoding="utf-8").read()
        except Exception:
            continue
        for m in re.findall(r"https?://[^\s)<>\"'\]]+", txt):
            read.add(_norm_url(m))
    if not read:
        return None
    rep = {_norm_url(u) for u in report_urls}
    used = read & rep
    coverage = len(used) / len(read) if read else 1.0
    dropped = sorted(read - rep)[:8]
    return len(read), len(used), coverage, dropped


def entity_coverage(report_path, report_src):
    """Catalog topics only: did the report's master table surface the entities the
    entity-sweep actually screened? Entities are keyed by Korean ticker codes in
    parens, e.g. (042700) — the format both the report and the sweep notes use.
    Catches 'screened 100 tickers, showed 30' (the catalog analog of the trim trap).
    Returns (shown, screened, coverage, sample_dropped) or None if not catalog / no notes.
    """
    # Entity = 종목명(6-digit code), the format both report and sweep notes use.
    ent_re = re.compile(r"([가-힣A-Za-z][가-힣A-Za-z0-9·&]{1,14})\((\d{6})\)")
    code_re = re.compile(r"\((\d{6})\)")
    if len(set(code_re.findall(report_src))) < 15:   # not catalog-shaped
        return None
    run_dir = os.path.dirname(os.path.abspath(report_path))
    screened = {}                # code -> name, harvested from entity-sweep notes
    for f in glob.glob(os.path.join(run_dir, "notes", "*.md")):
        try:
            for name, code in ent_re.findall(open(f, encoding="utf-8").read()):
                screened.setdefault(code, name)
        except Exception:
            pass
    if len(screened) < 30:       # sweep notes thin / absent — nothing to reconcile
        return None
    # An entity counts as SHOWN if either its code OR its name appears in the report
    # (the report often groups 2nd-tier names without repeating the code).
    shown_codes = {c for c, n in screened.items()
                   if c in report_src or (len(n) >= 2 and n in report_src)}
    coverage = len(shown_codes) / len(screened)
    dropped = sorted(f"{screened[c]}({c})" for c in screened if c not in shown_codes)[:10]
    return len(shown_codes), len(screened), coverage, dropped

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

    # Source-coverage reconciliation: did the report use the breadth actually READ?
    # Subagents write every source to evidence/*.md; the reference list should mirror
    # that breadth, not a trimmed token subset. This catches "read 100+, cited 62".
    cov = evidence_coverage(path, s.external_links)
    cov_line = None
    if cov:
        read_n, used_n, ratio, dropped = cov
        cov_line = (f"source coverage: {used_n}/{read_n} read sources cited "
                    f"({ratio*100:.0f}%) · references list = {len(refs)} "
                    f"(read = unique URLs across evidence/*.md; aggregators/dupes "
                    f"legitimately lower this — judge whether the dropped set is noise)")
        if read_n >= 60 and ratio < 0.40:
            warns.append(
                f"only {ratio*100:.0f}% of read sources are in the report "
                f"({used_n}/{read_n}) — too low even after excluding aggregator/dup noise. "
                f"The reference list must mirror the breadth actually read, not a trimmed "
                f"token subset. Add the strong dropped sources (append-only S{len(refs)+1}+) "
                f"and cite each, or log why each was cut. e.g. dropped: {', '.join(dropped[:4])}")

    # Entity-coverage reconciliation (catalog topics): did the master table surface
    # the entities actually screened? Same failure family as the source trim.
    ent = entity_coverage(path, src)
    ent_line = None
    if ent:
        shown_n, screened_n, eratio, edropped = ent
        ent_line = (f"entity coverage: {shown_n} shown / {screened_n} screened tickers "
                    f"({eratio*100:.0f}%) — catalog master table vs entity-sweep notes")
        if eratio < 0.55:
            warns.append(
                f"master table shows only {eratio*100:.0f}% of screened tickers "
                f"({shown_n}/{screened_n}) — a catalog ('X 수혜주') report should list every "
                f"meaningful entity the sweep found, not a subset. Add the dropped names "
                f"(grade theme-only ones as caution, don't omit them) or log why cut. "
                f"e.g. dropped codes: {', '.join(edropped[:5])}")

    print(f"report: {path}")
    print(f"chars: ~{chars_nospace} visible (한글 {hangul}자) · ~{words} words(어절)")
    print(f"stats: ~{words} words · {len(refs)} references · "
          f"{len(s.cite_targets)} inline citations · {s.tables} table(s) · "
          f"{s.charts} chart(s) · "
          f"{s.analysis_subs} analysis subsections · {s.toc_links} TOC links")
    if cov_line:
        print(cov_line)
    if ent_line:
        print(ent_line)
    for f in fails:
        print(f"FAIL: {f}")
    for w in warns:
        print(f"WARN: {w}")
    print("RESULT:", "FAIL" if fails else "PASS")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
