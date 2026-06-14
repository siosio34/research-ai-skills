---
name: deep-research-report
description: >-
  Multi-perspective deep research that produces a long-form, evidence-cited
  HTML report. Use when the user gives a topic/keyword and wants thorough
  research with a polished readable report (Korean or any language) — e.g.
  "X에 대해 깊게 리서치해서 보고서 만들어줘", "deep research report on X".
  Handles keyword expansion, perspective decomposition, source reliability
  scoring, counter-evidence checks, an evidence ledger, and HTML assembly.
argument-hint: "<topic> [audience] [length]"
---

# Deep Research Report

You orchestrate a multi-phase research pipeline that beats single-context
research tools by **persisting everything to files** (evidence ledger, notes,
section drafts) so no phase depends on holding raw sources in context. The
deliverable is a single self-contained `report.html`.

## Inputs

Parse these from the user's request. Only ask if **topic** is missing or
hopelessly ambiguous; infer the rest with the defaults below and state your
choices in the brief.

**`depth` and `language` are fixed and must never be asked for or downgraded:**
this skill always runs at the **highest depth (`deep`)** and always produces a
**Korean** report. Ignore any user request (or inferred default) to run at
`quick`/`standard` or in another language — those tiers do not exist here.

| Input | Default |
|---|---|
| `topic` | (required) |
| `language` | **always Korean (한국어)** — fixed, non-negotiable. The report body, headings, and all prose are Korean regardless of the request's language. |
| `depth` | **always `deep`** — fixed, highest tier: **10+ perspectives** (scale up with budget), skeptic round + claim-verification round, and at least one gap-driven re-fan-out round. Never run `quick` or `standard`, and never ask the user which depth to use. |
| `audience` | practitioner/expert reader |
| `recency` | auto: on for tech/market/news topics, off for timeless topics. When on, prefer sources from the last 12–18 months and date-stamp every claim. |
| `length` | long-form. **No upper cap** — length is an *output* of breadth (perspectives + sources), not a target to dial. Deep typically lands ~6,000–10,000+ words; go longer when the topic earns it. Never pad to a number and never trim to stay under one; the only floor is anti-truncation. |

## Workspace

Create `research/<YYYYMMDD>-<topic-slug>/` in the repo root:

```
research/<run>/
  00-brief.md          # locked inputs, expanded keywords, key questions, perspectives
  evidence/            # one file per perspective + skeptic (merged later)
    P1-<slug>.md ...
    ledger.md          # consolidated, globally numbered S1..Sn
  notes/
    P1-<slug>.md ...   # per-perspective findings (subagent output)
  05-synthesis.md      # cross-perspective synthesis, conflicts, open questions
  report.html          # final deliverable
```

## Pipeline

### Phase 0 — Brief (you, inline)

1. Expand the topic: synonyms, adjacent terms, en/ko variants, named entities,
   competing products/approaches.
2. Derive 5–8 **key questions** the report must answer.
3. Decompose into **perspectives** (always **10+** for deep; 12–16 typical, more on
   broad topics, scaling with budget — more orthogonal angles is the main lever for a
   richer report). Perspectives are
   *angles*, not subtopics — e.g. technical architecture, market/economics,
   user/practitioner experience, risks & criticism, regulation/ecosystem,
   future trajectory. To find non-obvious angles, ask: how would a thorough
   reference article on a *comparable* topic be structured, and who are the
   distinct stakeholders (builder, buyer, regulator, victim, competitor)?
   **Engineer diversity, not just count** — a set whose angles would *disagree
   with each other* beats more angles that nod along. Always include a perspective
   whose job is finding **downsides and disagreement**, and by default, when the
   topic admits them, also: a **comparative/analog** angle (how a similar case or
   past cycle actually played out), a **time-horizon split** (near-term vs
   structural read can diverge), and a dedicated **quant/data** perspective that
   exists only to nail the numbers. Also walk **second-order effects**
   (substitutes, side effects, who loses). For topics where mood moves the thing
   itself (markets, consumer products, politics, anything reflexive), **always run
   a sentiment** angle (what the relevant crowd actually feels, as a first-class
   object — never as proof the thing is true).
4. Write `00-brief.md` (inputs incl. inferred defaults, keywords, questions,
   perspective list with one-line missions). This file is the contract for
   every later phase.

### Phase 1 — Fan-out research (subagents, parallel)

Launch one subagent per perspective **in a single message** (parallel). Each
prompt must contain: the brief's relevant questions, the perspective mission,
the evidence-entry format from `references/evidence-ledger.md`, the recency
rule, and these hard rules:

- **Recursive breadth→depth search (2–3 levels deep).** Do not run a single
  flat sweep. Work the perspective in rounds:
  - *Round 1 (breadth):* fire 3–5 query angles, fetch and actually read the
    strongest 5–8 sources, and extract **learnings** (atomic findings) plus
    **follow-up questions** that the sources opened but did not close.
  - *Round 2+ (depth):* pick the 2–3 highest-value follow-up questions and
    search those specifically, halving breadth each round (5→3→2 angles) and
    reading the best 3–5 new sources per round. Stop when a round yields no new
    learning, contradicts nothing new, and adds no follow-up — or at depth 3.
  - Keep a running `learnings:` list and `open follow-ups:` list at the top of
    your notes file so the depth is auditable. This recursion is the point of
    `deep`: shallow one-pass perspectives are a failure.
- Search the web (and GitHub/docs where relevant) from multiple query angles;
  across all rounds, fetch and actually read **12–20 strong sources total** (more on
  rich topics). Cite generously in your ledger — the consolidated report should reflect
  the breadth actually read, not a token subset.
- **Source-type quota — diversity beats count.** Do not spend the budget on 12
  near-identical news posts. Reach for **primary/first-party** sources wherever
  they exist: filings (DART/SEC), company IR, regulators/standards bodies, primary
  datasets (IEA, TrendForce, etc.), academic work — plus non-English/local sources
  where the topic is regional. Aim for a mix of A/B tiers. A `[fact]` resting only
  on news/blogs when a primary source exists is under-researched; chase the primary.
- Write every usable source as a ledger entry to `evidence/P<n>-<slug>.md`
  (local IDs `P<n>-1`, `P<n>-2`, …) with reliability tier per the rubric.
- Write findings to `notes/P<n>-<slug>.md`: the `learnings:`/`open follow-ups:`
  lists, then answers to the assigned questions, each claim tagged with its
  evidence ID; note surprises and contradictions.
- **Return only a ≤250-word summary** (key findings + how deep you got +
  strongest/weakest evidence + still-open follow-ups). Never return raw page
  content.

**Live signals (default-on when the topic qualifies; no API keys) — see `references/live-signals.md`.**
Two additive acquisition steps that turn the `[sentiment]`/`[forecast]` evidence
classes (already graded in `references/evidence-ledger.md`) from media-summary
guesses into first-party data. **Run them by default, not as an afterthought:** for
any market / ticker / consumer / politics / crypto topic, fire the Grok→X step; for
any topic with resolvable dated questions, fire the Polymarket step. Skip only when
the topic clearly has no relevant crowd or no resolvable market, and record the
skip. Run inline or hand the command to the relevant
perspective subagent:
- **Grok → first-party X (Twitter) sentiment.** If a sentiment perspective exists
  and the relevant crowd is on X (markets, tickers, consumer/politics/crypto),
  query grok's native X tools for actual dated posts → `[sentiment]` graded by
  representativeness (S-strong/S-weak), with manipulation flags carried forward.
  Don't launder sentiment into fact.
- **Polymarket → prediction-market forecasts.** If the topic has resolvable dated
  questions (elections, rate decisions, "will X by <date>"), run
  `scripts/prediction_markets.py "<query>"` for money-weighted odds → `[forecast]`
  graded by volume (F-strong/F-weak), recorded as a timestamped snapshot. Many
  topics (e.g. a single small-cap) have no markets — the script says so; record
  the skip, don't stretch a market to fit.

### Phase 2 — Skeptic pass (subagent; always runs)

After reading the summaries, send one subagent to attack the emerging picture:
counter-claims, failure cases, conflicts of interest in sources, hype
deflation, risks. It writes `evidence/SKEPTIC.md` + `notes/SKEPTIC.md` the
same way. Then (always, since depth is `deep`) additionally fan out 2–3
verifiers for the most load-bearing claims (one claim each, prompted to
*refute*).

### Phase 3 — Consolidate (you, inline)

1. Read all `evidence/*.md`; merge into `evidence/ledger.md` with global IDs
   `S1..Sn`, deduplicating sources cited by multiple perspectives.
2. Write `05-synthesis.md`: per key question — consensus answer, dissenting
   evidence, confidence (high/medium/low + why), gaps. List the comparison
   axes that emerged (for the report's comparison table). Then draft the
   **report outline** here (analysis subsection headings) — the outline comes
   *after* research, shaped by what was actually found, not the initial plan.
3. Check for **unused evidence**: ledger entries no finding references often
   signal an uncovered question — fold them into the synthesis or list them
   under open questions.
4. **Gap-driven re-fan-out loop (supervisor pattern).** Act as the supervisor:
   scan the synthesis for **coverage gaps** — key questions still at *low*
   confidence, unresolved contradictions between perspectives, load-bearing
   claims resting on a single source, and the strongest unanswered follow-ups
   the Phase 1 subagents returned (each Phase 1 agent leaves an `open follow-ups:`
   list — chaining those into the next round is the "꼬리물기"/loop-until-dry core).
   **Anti-drift gate — spawn a gap subagent only if the gap passes all three:**
   (a) *load-bearing* to a brief key question, (b) *answerable* with evidence,
   (c) *not already covered*. A follow-up that is merely interesting but does not
   map to the brief is rejected — this is what keeps autonomous looping on-topic.
   For each passing gap **spawn a fresh targeted subagent** (same Phase 1 contract,
   scoped to that one gap), merge their ledger entries, and re-run this synthesis.
   **Converge, don't count:** keep looping while a round still surfaces a *new,
   qualifying* gap; **stop when a round surfaces none** (dry), or at a hard cap of
   **4 supervisor rounds**, or when budget is exhausted. Quality comes from this
   gate plus the Phase 2/4.5 adversarial prune, NOT from raw iteration count —
   most topics go dry by round 2-3, and rounds past that mostly add restatement.
   Log each round's gaps, the spawns you fired, and why you stopped in
   `05-synthesis.md` so the convergence is auditable. Do not proceed to Phase 4
   while a *high-importance* question is still low confidence and an unsearched,
   on-topic angle exists.

### Phase 4 — Write `report.html` (you, inline)

Copy `assets/report-template.html` into the run dir as `report.html`, then
fill it **section by section**, re-reading `05-synthesis.md` and the relevant
ledger entries per section instead of holding everything in context. Follow
`references/html-report.md` for section-by-section content rules. Non-negotiables:

- Every non-obvious claim carries a citation: `<sup class="cite"><a
  href="#src-S3">[S3]</a></sup>` resolving to the references list.
- Confidence is explicit: mark contested/uncertain statements with the
  `.uncertain` callout pattern; never present low-confidence claims as fact.
- The report is written in **Korean** (always), for `audience`, at `length`.
  Expert analysis, not summary: say what the evidence *means*, what to do, what
  would change the conclusion.
- **Add charts on quantitative topics.** As you write each data-heavy subsection,
  add a self-contained inline-SVG chart per `references/charts.md` (allocation,
  diverging, line, log-scale). Every datapoint is sourced in the `<figcaption>`,
  and every chart number must match the prose and tables. A markets/metrics report
  with zero charts is under-built.
- Write the executive summary **last**, after all body sections exist, and do
  a polish pass: remove cross-section repetition, make headings answer-shaped,
  verify each section reads standalone.

### Phase 4.5 — Council review (always runs; external LLM CLIs)

Since depth is always `deep`, always run this: send the drafted report to
locally installed, already-authenticated LLM CLIs (codex/grok/gemini — **no
API keys needed**) for adversarial review, then adjudicate their findings
against the evidence ledger and apply only what survives. Full protocol:
`references/council-review.md`. If no reviewer CLI is available, skip the
review but **record the skip explicitly** in the methodology footer
(`council: skipped — no reviewer CLI`) and in the final user summary — never
skip silently, since a hidden skip makes report quality invisibly
environment-dependent.

### Phase 4.6 — Humanize pass (you, inline; always runs)

Since the report is always Korean, always run this: naturalize its prose to
remove AI-writing tells (translationese, signature phrases like
"결론적으로/시사하는 바가 크다",
conjunction spam, uniform rhythm). Edit `report.html` **in place, section by
section**, applying the vendored `humanize-korean` ruleset to the prose only —
never touching HTML tags, `[S#]` citations, anchors, numbers, proper nouns,
quotes, or the template's deliberate structure (bold takeaways, lists, tables).
Full protocol, the apply/skip rule list, and guardrails:
`references/humanize-pass.md`. (The report is always Korean, so this never
skips for language; honor `--no-humanize` only if the user explicitly passes
it.) This runs before Phase 5 so the validator re-verifies
citation/anchor integrity after the edits.

### Phase 5 — Validate & fix (you, inline)

```bash
python3 .claude/skills/deep-research-report/scripts/validate_report.py research/<run>/report.html
```

The script checks structure, anchor/citation integrity, orphan sources,
placeholders, and word count. Fix every FAIL and re-run until clean.

**Citation-fidelity spot check (you, inline) — the validator can't do this.**
`validate_report.py` only proves each `[S#]` *links* to a reference; it cannot
tell whether the cited source actually *supports the claim*. Hallucinated or
drifted citations pass structural validation. So sample the **load-bearing
citations** — every claim in the executive summary and insight cards, plus any
`[S#]` carrying a strong/quantified assertion (≈8–15 cites, or all if fewer) —
and for each, re-read the matching `evidence/ledger.md` entry (its verbatim
quote + reliability tier) and confirm the sentence does not overstate, invert,
or fabricate beyond what that entry says. On a mismatch: re-attach to a
correct ledger entry, soften the claim to what the source supports (with an
`.uncertain` callout if needed), or cut it — never leave a claim cited to a
source that doesn't back it. If many cites drift, the writing pass was sloppy;
widen the sample. Then re-run the validator so any anchor moved by these edits
re-verifies.

**Cross-section consistency check (you, inline) — the validator can't do this
either.** The validator checks links, not whether the *numbers agree across
sections*. A figure that says 80% while the body says 8%, an insight card left
with a stale value after the body was edited, a chart bar that contradicts the
table — all pass structural validation and are exactly the bug an editing pass
introduces. So before finishing: collect the key numbers (GPU counts, %, prices,
PER, dates) and verify each appears **consistently** in the summary, insight
cards, charts, tables, and body. Pay special attention to insight cards and chart
captions, which are written/edited separately from the body and drift most.
Reconcile every mismatch to the ledger value. (This run's real failure: an
insight card kept "절반" after the body moved to the sourced "2.1%".)

Then open-check readability yourself: skim the rendered structure (headings
flow, no wall-of-text sections, tables render). Finally report to the user: file
path, word/source counts, key findings (3–5 bullets), the council outcome
(ran with which models / skipped), and validation result.

## Token economy (why this works)

- Raw sources live only inside subagent contexts; only ledger entries and
  ≤250-word summaries cross the boundary (compression pattern).
- Writing reads files per-section, so report length is bounded by output
  budget, not context budget.
- If the conversation is compacted mid-run, resume from the workspace files —
  they are the state, the conversation is not.

## References (read when you reach the phase)

- `references/evidence-ledger.md` — entry format, reliability rubric A–D, consolidation rules
- `references/html-report.md` — required sections, content rules per section, citation/uncertainty markup, chart guidance, reference-numbering gotcha
- `references/charts.md` — inline-SVG chart recipes (bar/diverging/line/log), sourcing + consistency rules, palette tokens
- `references/council-review.md` — cross-model review via local LLM CLIs: detection, prompts, adjudication (incl. the codex `< /dev/null` stdin fix)
- `references/live-signals.md` — opt-in first-party signals: grok→X sentiment, Polymarket→`[forecast]` odds (no keys)
- `references/humanize-pass.md` — HTML-safe Korean naturalization (Phase 4.6): apply/skip rules, citation protection, guardrails
- `assets/report-template.html` — the styled skeleton to fill
