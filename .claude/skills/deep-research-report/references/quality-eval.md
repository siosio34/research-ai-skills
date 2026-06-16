# Research-Quality Evaluation (optional test harness)

`validate_report.py` proves a report is *structurally* sound (anchors resolve, no
placeholders, length floor). It says nothing about whether the **research is good**.
This harness scores that, so a change to the pipeline (e.g. enabling Phase 3.5 fusion,
adding a perspective, swapping a prompt) can be **measured**, not just asserted.

Two modes:
- **Absolute** — score one report 0–100 on the rubric. Use for a quality gate or a
  before/after on the *same* report.
- **Blind pairwise (preferred for A/B)** — give judges two reports with the labels
  **randomized to X/Y** (never tell them which is the new arm), have each score both and
  pick a winner per dimension. Pairwise is more reliable than two absolute scores because
  judges anchor better against a concrete comparand, and randomized labels cancel the
  position/recency bias LLM judges are known to have. **Always run ≥3 judges and
  randomize X/Y independently per judge**; a single judge on a fixed order is the failure
  mode this guards against.

## Rubric (100 pts)

| Dimension | Pts | What earns the points |
|---|---|---|
| **Comprehensiveness** | 20 | Breadth of the key questions, entities, and stakeholder angles actually covered; catalog topics enumerate the long tail, not just the top names. |
| **Factual accuracy & citation fidelity** | 20 | Claims supported by their cited source; no overclaim beyond what the source says; numbers internally consistent across summary/cards/charts/body. |
| **Analytical depth** | 20 | Goes beyond summary — interpretation, "what it means," tradeoffs, what would change the conclusion. Not a paraphrase of sources. |
| **Source quality & diversity** | 15 | Primary/first-party (filings, IR, regulators, datasets) over news/blogs; tiered; diverse; recent where recency matters. |
| **Uncertainty & contradiction handling** | 15 | Surfaces conflicts instead of smoothing them; calibrated confidence; marks contested claims uncertain rather than asserting them. |
| **Structure & readability** | 10 | Answer-shaped headings, no wall-of-text, tables/charts render, each section stands alone. |

Sub-scores must sum to the stated total; the judge reports each sub-score with a
one-line justification, then the total.

**Calibration anchors** (so judges don't cluster at 70–85): 90+ = publishable by a
domain analyst with minor edits; 70–80 = solid but with real gaps; 50–60 = readable but
shallow or under-sourced; <50 = thin/unreliable. Push judges to use the full range.

## Prepare inputs (HTML → text)

Reuse the council extractor (`references/council-review.md`) to strip each report to
plain text — judges score the *research*, not the CSS. Produce `report-text-X.txt` /
`report-text-Y.txt` with the arm→label mapping kept **only** in your notes, never in the
judge prompt.

## Judge prompt (blind pairwise)

```
너는 두 개의 리서치 보고서 X와 Y를 평가하는 독립 심사위원이다. 어느 쪽이 어떤 방법으로
만들어졌는지 모른다 — 오직 내용만 본다. 다음 6개 항목으로 X와 Y를 각각 채점하라(합 100점):
- 포괄성(20) / 사실·인용 충실도(20) / 분석 깊이(20) / 출처 질·다양성(15) /
  불확실성·모순 처리(15) / 구조·가독성(10)
규칙:
- 각 항목마다 X점수·Y점수와 한 줄 근거. 점수는 전 구간(0~만점)을 써라 — 70~85에 몰지 마라.
- 항목별 우위(X/Y/무승부)와 그 이유. 마지막에 총점 2개와 종합 승자 1개 + 2문장 총평.
- 칭찬 말고 차이를 드러내라. 구체적 인용으로 근거를 대라. 한국어로 답하라.

=== 보고서 X ===
(text)
=== 보고서 Y ===
(text)
```

Run the same prompt on ≥3 judges. If extra CLIs (codex/grok/gemini) are installed, use
them as judges for model diversity (same detection/invocation as the council); otherwise
run ≥3 independent Claude judges. **Record which judges ran and the X/Y mapping** in the
eval notes — a silent or single-judge eval is not a result.

## Aggregate & decide

- Mean total per arm across judges; report the spread (a 1–2 pt mean gap inside the
  judge spread is **noise**, not a win — say so).
- Per-dimension win tally (how many judges preferred each arm on each dimension) — this
  localizes *where* a change helped (e.g. fusion usually lifts *uncertainty handling* and
  *factual accuracy* by resolving cross-pass contradictions, less so readability).
- A change "passes" only if it wins the majority of judges **and** the mean gap exceeds
  the judge spread. Otherwise it's inconclusive — keep it only if free, drop it if costly.

## Improvement loop

The eval is not just a verdict — its per-dimension tally is a **work-list**. The lowest-
scoring dimension names the next fix: low *comprehensiveness* → add an entity-sweep or a
perspective; low *citation fidelity* → tighten the Phase 5 spot-check; low *depth* →
enforce the per-section write+reflect (Phase 4). Re-run the same A/B after the fix to
confirm the dimension moved. This closes the loop the article implies: measure, attribute,
fix, re-measure.
