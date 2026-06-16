# HTML Report — content rules

Fill `assets/report-template.html` top to bottom. Placeholders look like
`<!-- FILL:name ... -->` and `{{NAME}}`. Remove every placeholder; the
validator fails on leftovers. Keep the template's structure, ids and classes —
the validator and the styling depend on them.

## Required sections (template ids)

| id | Section | Content rules |
|---|---|---|
| `summary` | 요약 (Executive summary) | 150–300 words. The answer, not the agenda: main conclusion, 2–3 strongest supporting facts, the biggest caveat. A reader who stops here should still leave informed. |
| `toc` | 목차 | One `<a href="#...">` per section incl. analysis subsections. Must match actual ids. |
| `insights` | 핵심 인사이트 | 4–7 cards. Each: bold one-line takeaway + 2–3 sentence justification with citations. Insights are *judgments* ("X가 Y를 대체하기는 어렵다, 왜냐하면…"), not facts restated. |
| `analysis` | 상세 분석 | The body. One `<section class="sub">` per key question / perspective cluster, `<h3>` titled as the question's *answer* when possible. Per subsection: what the evidence says → how sources disagree → your assessment. 400–900 words each. Use lists/tables to break up prose; no subsection over ~5 paragraphs without a visual break. |
| `comparison` | 비교 분석 | ≥1 comparison table on the axes from `05-synthesis.md`. Explain in prose what the table *means* — winners, trade-offs, when each option wins. Cells stay short; reasoning goes in prose. |
| `risks` | 리스크와 기회 | Two-column card layout (template provides). Each risk/opportunity: severity/likelihood phrasing + citation. Skeptic-pass findings land here and in `analysis`. |
| `conclusion` | 결론과 전망 | Direct answers to the brief's key questions (can be a Q→A list), what to watch next, what evidence would change the conclusion. For the stated `audience`: what should they *do*? |
| `references` | 참고자료 | `<li id="src-S1">` per ledger source: linked title, type, published date, accessed date, reliability badge `<span class="tier tier-a">A</span>` (a/b/c/d). Order = ledger order. For a `type: video` source, show the **channel** and **upload date**, and flag auto-captions (e.g. `(자동자막)`) so the reader knows a quote may be approximate; manual=B, auto=C per the ledger. |
| `methodology` | 방법론 (footer) | Auto-summary: run date, perspective count, sources consulted/kept, recency window, depth setting, limitation note. **Also state the council-review outcome** (`council: codex+gemini` or `council: skipped — no reviewer CLI`), the **gather-lane outcome** (`gather-lanes: claude+codex` or `gather-lanes: single-model (claude only)`), and whether a Korean humanize pass ran — so the reader can tell which quality passes actually executed on this machine. For catalog topics, note the entity-sweep coverage (entities screened vs shown). If video transcripts were pulled, note it (`video: N transcripts` or `video: none`). |

## Entity master table (catalog topics)

If Phase 0 flagged the topic as **catalog-shaped** ("X 수혜주", "alternatives to
Y", "vendors for Z"), the report must include a **master table** that lists *every*
meaningful entity the entity-sweep found — not just the few the angle sections
discuss. Add it as its own `<section>` (e.g. `id="stocklist"`) with a TOC entry,
typically right after `comparison`. Columns: entity, tier/rank, **connection
strength** (the Phase 0 ladder: `직접근거/공시 · 실적연동 · 간접 · 테마`), one-line
basis, source `[S#]`. Group rows by category with header rows. Mark theme-only
rows plainly as caution, not picks. The angle sections explain "why"; the master
table answers "what (all of it)". Cite each row to the ledger like any claim. *A
real run had to bolt this on after the fact when a no-tool answer listed more
tickers than the report — build it from the start.*

## Citation markup

- Inline: `<sup class="cite"><a href="#src-S3">[S3]</a></sup>` — immediately
  after the claim, before the period. Multiple: `[S3][S7]` as separate sups.
- Every paragraph in `analysis`/`risks`/`comparison` that asserts non-obvious
  facts needs ≥1 citation. Insights and summary cite their strongest source.
- Never cite a source for more than the ledger entry's claims actually say.

## Uncertainty markup

```html
<div class="callout uncertain">
  <strong>불확실</strong> — vendor self-reported only; no independent replication
  found.<sup class="cite"><a href="#src-S9">[S9]</a></sup>
</div>
```

Use for: single-source claims, tier C/D-only support, unresolved conflicts
(state both sides), stale sources when recency matters, and **`[fact]` claims
resting only on a video transcript** (the speaker *said* it — cross-check before
stating as fact; auto-caption quotes are doubly approximate). There is also
`.callout.conflict` for head-to-head disagreements — use it at least once if
the conflict table in the ledger is non-empty.

## Charts (data viz)

On any quantitative topic, add inline-SVG charts as you write the relevant
analysis subsections. Full recipes, skeletons, and rules are in
`references/charts.md`. The short version:

- One chart roughly per two data-heavy subsections; none on purely qualitative ones.
- Every chart is a `<figure class="chart">` with a title, sub, `<svg viewBox ...>`,
  and a `<figcaption>` ending in `출처: [S#]`. Cite the ledger like any claim.
- **Chart numbers must match the prose and tables.** A figure that disagrees with
  its section is a Phase 5 failure. Reconcile before shipping.
- The validator counts charts and accepts `[S#]` links inside a `<figcaption>` as
  citations, so chart sources are not flagged orphan. Body prose still uses
  `<sup class="cite">`.
- No `—`/`–` inside SVG text. Use the palette tokens (`cl-bar`, `cl-pos`, …), not new hex.

## References numbering (gotcha)

The references list numbers itself by **CSS counter** (`content: "S" counter(src)`),
so the visible `S#` equals each `<li>`'s **position**, not its `id`. Therefore:

- Keep `id="src-S1" … src-Sn` **contiguous and in order** with no gaps. A skipped
  number desyncs every later label from its `id`, silently breaking citations.
- When a later phase (gap re-fan-out, expansion) adds sources, append them with the
  next sequential ids and cite each at least once. To drop a source, renumber the
  tail rather than leaving a hole.
- Each `[S#]` in the body must resolve to `#src-S#`; run the validator after any
  reference edit.

## Writing quality bar

- Write in the requested `language` throughout (UI labels in the template are
  bilingual-ready — set them to the report language).
- Expert register for the stated `audience`; define terms only if the
  audience needs it.
- Specific beats general: numbers, dates, names, versions — each cited.
- No filler ("in today's fast-paced world"), no hedging without content
  ("it depends" must be followed by *on what*).
- Long-form ≠ padded: hit `length` by covering more questions deeper, never
  by restating. **Deep target ≈ 6,000–10,000 words and ≳60 cited sources**; reach it
  with more perspectives/subsections and broader evidence, not filler. One analysis
  subsection per perspective cluster, so 10+ perspectives means a substantial body.
