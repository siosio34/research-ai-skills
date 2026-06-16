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
   **Survey before you guess (STORM perspective-guided):** don't invent the angle
   set from a blank page — first pull up 1–3 *existing* strong write-ups on an
   analogous topic (a prior analyst note, a Wikipedia-class article, a good teardown)
   and harvest their section taxonomy. Real published structures surface angles a
   cold brainstorm misses (e.g. a "second-order/who-loses" or "past-cycle analog"
   section you wouldn't have named), and they double as the seed for the report's
   outline.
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
4. **Topic-type check → entity sweep (catalog topics).** Decide if the topic is
   *catalog-shaped*: it asks for a **set of named entities** — "X 수혜주/관련주",
   "alternatives to Y", "vendors/tools for Z", "who competes with W", a market's
   players. Perspectives are *angles* and **systematically under-enumerate
   entities** (the angle finds the strongest names and stops), so for catalog
   topics add, in addition to the angle perspectives, **1–3 dedicated entity-sweep
   subagents** whose only job is breadth of *names*: enumerate candidate entities
   exhaustively by category, and grade each on an explicit **connection-strength
   ladder** (e.g. `직접근거/공시` → `실적연동` → `간접/2차` → `테마/내러티브`) with a
   one-line basis + source. Their output feeds a **master table** in the report
   (see `references/html-report.md`). Run the sweep as its own pass so the angle
   agents aren't diluted. (Skip for non-catalog topics — a single concept, a
   yes/no question, a "how does X work".) *Lesson from a real run: the angle
   perspectives produced a thinner ticker list than a plain no-tool answer until a
   separate entity sweep was added — the gap was not theme stocks but the solid
   second-tier supply chain the angles skipped.*
5. Write `00-brief.md` (inputs incl. inferred defaults, keywords, questions,
   perspective list with one-line missions, **topic-type + entity-sweep plan**).
   This file is the contract for every later phase.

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
- **Pull video when it is the first-party record (no API key).** When a load-bearing
  claim lives in a *spoken* source — a keynote, earnings call, interview, demo,
  developer talk — text articles only paraphrase it. Run
  `scripts/youtube_transcript.py "<url>"` (or `--search "<query>" --max 3`) to fetch
  the captions as text + metadata → a `type: video` ledger entry (see
  `references/evidence-ledger.md`). Grade the *record* by caption fidelity (manual=B,
  auto=C/paraphrase) and the *speaker's claim* by the normal rubric — never write
  "speaker said X" as "X is true." No captions → it skips (no audio/whisper);
  record the skip and find the claim in text. Use this for primary-statement topics,
  not as a default sweep on every perspective.
- Write every usable source as a ledger entry to `evidence/P<n>-<slug>.md`
  (local IDs `P<n>-1`, `P<n>-2`, …) with reliability tier per the rubric.
- Write findings to `notes/P<n>-<slug>.md`: the `learnings:`/`open follow-ups:`
  lists, then answers to the assigned questions, each claim tagged with its
  evidence ID; note surprises and contradictions.
- **Return only a ≤250-word summary** (key findings + how deep you got +
  strongest/weakest evidence + still-open follow-ups). Never return raw page
  content.

**Entity-sweep subagents (catalog topics; launch in the same parallel message).**
For the 1–3 sweep agents planned in Phase 0, use the same recursion + ledger
contract, but the mission is *breadth of names*, not depth on one angle: enumerate
candidate entities by category, grade each on the connection-strength ladder, and
return a **one-row-per-entity table** (`entity | category | strength | one-line
basis | source-id`). Write sources to `evidence/E<slug>.md` with local IDs
`E<slug>-1…` and flag common-but-wrong connections you debunk. The table is the
spine of the report's master table.

**Multi-model gather lanes (P0; use when extra CLIs are installed).** Model
diversity belongs in *gathering*, not only in the Phase 4.5 review — different
models fail differently, so cross-checking at collection catches over-claims (bad
causal attributions, mis-stated figures) **before** they reach the draft. Detect
reviewers cheaply (`command -v codex gemini grok`; see
`references/council-review.md` for auth checks). If ≥1 extra CLI is callable,
re-run the **2–3 most load-bearing perspectives** (typically event/fact-check,
quant/data, and the skeptic) as parallel lanes on a different model, then diff the
lanes: agreements harden a claim, disagreements become an explicit conflict to
resolve in Phase 3. Record which lanes ran on which model. If no extra CLI exists,
note `gather-lanes: single-model (claude only)` in the methodology footer — same
no-silent-skip rule as the council. *Lesson from a real run: "급락의 주범=매크로"
and a "26만 vs 27만" miscount slipped into the draft and were only caught by the
external council; a second gather lane on those two perspectives would have caught
them a phase earlier.*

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

**Concession-threshold protocol (anti-sycophancy).** A refuter that caves the
moment the claim "looks supported" is theater — LLMs drift toward agreement under
mild pushback. Borrow the academic-research-skills *Devil's Advocate* rule: each
verifier must **score how strongly the evidence answers its refutation, 1–5, and
concede the claim only at ≥4**; at ≤3 it stays *refuted/uncertain* and says exactly
what additional evidence would move it. Default under uncertainty is **"not
established," not "fine."** Carry that verdict (`refuted / uncertain / survived(≥4)`)
into Phase 3 so a claim only ships as fact when a skeptic genuinely failed to break
it — not when it merely stopped trying.

### Phase 3 — Consolidate (you, inline)

1. Read **all** `evidence/*.md` and merge into `evidence/ledger.md` with global IDs
   `S1..Sn`, deduplicating sources cited by multiple perspectives. **Merge the full
   read set first; trim only true duplicates and pure-noise/aggregator URLs — never
   hand-pick a small "strong" subset and call it the ledger.** The ledger is the
   *record of what was read*; the report then cites generously from it. On large runs,
   parsing markdown by hand is error-prone — prefer the **JSONL ledger** option
   (one source object per line: `id,url,tier,type,published,claims[]`); see
   `references/evidence-ledger.md`. A small merge script then dedupes by URL,
   assigns global IDs, and (next item) measures coverage for free. **Append-only on
   re-runs:** if a later expansion adds sources to an *already-written* report,
   give them the next sequential IDs (`S<n+1>…`) and never renumber the existing
   tail — renumbering desyncs every prior `[S#]` citation.
1a. **Read→report coverage gate (P0).** Two distinct leaks, both checked by
   `validate_report.py`:
   - **Read but not cited (the trim trap).** The validator prints
     `source coverage: used/read (N%)` — unique URLs across `evidence/*.md` that the
     report actually cites. A **deep/broad run that lands far below the breadth read
     is the failure mode this gate exists for**: don't curate 100+ read sources down
     to a token subset. If coverage is low (validator WARNs under ~40% after
     aggregator/dup noise), pull the strong dropped sources into the ledger+report
     (append-only `S<n+1>+`), cite each, or log per-source why it was cut. *(A real
     run cited 62 of ~150 read; the reference list must mirror the breadth read.)*
   - **In ledger but never cited (orphans).** Compute the **uncited rate** = (ledger
     sources no finding/section references) ÷ (total). The validator WARNs on orphan
     references; a high rate (**>40%**) means you gathered breadth but didn't *use*
     it — fold each uncited load-bearing source into the argument or consciously drop
     it. *(A real run shipped 89/172 = 52% uncited; use or cut, don't inflate.)*
   Both directions matter: the first stops under-citing what you read, the second
   stops hoarding what you don't use.
2. Write `05-synthesis.md`: per key question — consensus answer, dissenting
   evidence, confidence (high/medium/low + why), gaps. List the comparison
   axes that emerged (for the report's comparison table). Then draft the
   **report outline** here (analysis subsection headings) — the outline comes
   *after* research, shaped by what was actually found, not the initial plan.
   **Confidence-driven allocation (BrowseConf-style):** confidence isn't just a
   label to print — it *routes effort*. Rank the key questions by confidence and
   spend the next gap round's spawns on the **lowest-confidence, highest-importance**
   ones first; a high-importance question still at *low* confidence is an
   instruction to research more, not a caveat to write around. **Dynamic outline
   (WebWeaver-style):** re-draft the outline at the *end* of each gap round, not
   once — new findings split a thin subsection into two, merge redundant ones, or
   add an angle nobody planned. A frozen first-pass outline is why bodies come out
   flat; let it grow with the evidence.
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
   gate plus the Phase 2/4.5 adversarial prune, NOT from raw iteration count.
   **Two anti-shortcut rules so "converge" doesn't become a token-saving excuse:**
   (i) When any qualifying gap exists, run a *genuine* gap re-fan-out for it — the
   Phase 2 skeptic/verifier passes are adversarial checks, **not** a substitute for
   a gap round, so never declare convergence on their basis alone. (ii) A run that
   reports "converged" with **zero gap-spawn rounds** is a red flag, not efficiency
   — convergence means a round you *actually ran* surfaced nothing new, not that you
   skipped the round. Log each round's gaps, the spawns you fired, and why you
   stopped in `05-synthesis.md` so the convergence is auditable. Do not proceed to
   Phase 4 while a *high-importance* question is still low confidence and an
   unsearched, on-topic angle exists.

### Phase 3.5 — Fusion synthesis (always runs)

Before writing the report, **fuse the synthesis** instead of trusting a single pass.
This is a free, self-hosted version of OpenRouter's *Fusion* ("fusion beats frontier"):
their benchmark showed the **synthesis step itself** carries most of the gain — *Opus
4.8 fused with itself*, no model diversity, beat solo Opus by +6.7 points — so the
pattern reproduces with no paid panel. Spawn **N independent panelists (default 3)** who
each write the cross-perspective synthesis from the *same* ledger+notes but with
different lead angles (consensus / skeptical / quant); a **judge** subagent diffs them
into consensus · contradictions · unique insights · blind spots; then **you, as
synthesizer**, write the fused `05-synthesis.md` — resolving each contradiction against
`evidence/ledger.md` at the Phase 2 ≥4/5 concession bar, never by averaging. Keep
panelist-A's solo draft verbatim so the run logs an honest **A/B** (`## 퓨전 효과`):
what the fuse caught that solo missed, or "none — they agreed." Self-fusion is the
mandatory baseline; if `codex`/`grok`/`gemini` is installed, add one as a free extra
panelist (same CLI machinery as Phase 4.5) — its absence degrades to pure self-fusion,
never a skip. Blind spots the judge finds feed back into the Phase 3 gap loop. Full
protocol, panel/judge/synth prompts, and the methodology-footer line:
`references/fusion-synthesis.md`.

### Phase 4 — Write `report.html` (you, inline)

Copy `assets/report-template.html` into the run dir as `report.html`, then
fill it **section by section**, re-reading `05-synthesis.md`, the relevant
ledger entries, **and the underlying `notes/` + `evidence/` files** per section
instead of holding everything in context. **Write each section from the evidence,
not from the ≤250-word subagent summaries.** Those summaries are lossy pointers — a
subagent that read 15 sources compressed them to 250 words — so building the report
from summaries alone silently discards the depth you paid to gather (this is the
same leak as trimming the ledger: using the *compressed artifact* instead of the
*material*). Re-open the notes for any section you are writing. Follow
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

**Section depth — write-from-evidence + reflect, not one shared pass.** The most
common "analysis feels thin" failure is writing every subsection in one sweep from
the shared synthesis. Mature deep-research systems instead treat **each section as
its own dedicated write pass** (GPT-Researcher's per-subtopic report, LangChain
Open Deep Research's section-writer, STORM's outline-grounded generation). Adopt the
same per heavy analysis subsection:
1. **Re-read that subsection's own `notes/` + `evidence/`** (its perspective cluster),
   not the global summary — the material, not the compressed pointer.
2. **Write 600–900 words of expert analysis** for it: what the evidence says → where
   sources disagree → your assessment → what would change it. On big runs you may
   **spawn a section-writer subagent per subsection**, handing it (a) the relevant
   ledger/notes and (b) the *already-written sections* as anti-redundancy context so
   it deepens its own angle instead of repeating others.
3. **Reflect, then revise (one cheap pass):** after drafting, ask of the section —
   *what claim here is uncited or overstated? which obvious sub-question did I not
   answer? where am I merely restating another section?* — and fix those before
   moving on. A section that survives this is deep; one written once and left is
   usually the thin one.
Length is still an *output* (never pad), but per-section write+reflect is what makes
the body land at real depth rather than a synthesis paraphrase.

### Phase 4.5 — Council review (always runs; external LLM CLIs)

Since depth is always `deep`, always run this: send the drafted report to
locally installed, already-authenticated LLM CLIs (codex/grok/gemini — **no
API keys needed**) for adversarial review, then adjudicate their findings
against the evidence ledger and apply only what survives. Adjudicate with the
**same concession discipline as Phase 2** — a reviewer finding stands until the
*ledger* (not your preference for the current wording) refutes it at ≥4/5; resist
the pull to wave off correct critiques just because rewriting is work. Full
protocol: `references/council-review.md`. If no reviewer CLI is available, skip the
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
placeholders, and length (character/자 and word/어절 counts). Fix every FAIL and
re-run until clean.

**Citation-fidelity spot check (you, inline) — the validator can't do this.**
`validate_report.py` only proves each `[S#]` *links* to a reference; it cannot
tell whether the cited source actually *supports the claim*. Hallucinated or
drifted citations pass structural validation. So sample the **load-bearing
citations** — every claim in the executive summary and insight cards, plus any
`[S#]` carrying a strong/quantified assertion (≈8–15 cites, or all if fewer) —
and for each, re-read the matching `evidence/ledger.md` entry (its verbatim
quote + reliability tier). **Decompose-then-grade (from academic-research-skills'
evidence scaffolding):** a sentence often makes *several* claims ("X 단독공급으로
2026 매출 6천억"); split it into atomic claims and grade **each** against what the
entry actually says — `ALIGNED` (fully supported) / `OVERSTATED` (right direction,
too strong — e.g. "단독 유력" written as "단독공급") / `NOT_SUPPORTED` (the entry
doesn't say it) / `INSUFFICIENT` (needs a source the ledger lacks). **Block on
`OVERSTATED`/`NOT_SUPPORTED`:** soften to what the source supports (with an
`.uncertain` callout), re-attach to a correct entry, or cut — never ship a claim
graded worse than ALIGNED. (This is the gate that would have caught this run's
"단독공급"→"단독 유력" and "998억"→"누적 1,960억" before the council did.) If many
cites grade below ALIGNED, the writing pass was sloppy; widen the sample. Then
re-run the validator so any anchor moved by these edits re-verifies.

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

**Research-quality evaluation (optional; when testing/comparing the pipeline).** The
validator scores *structure*, not *research quality*. To measure a pipeline change
(e.g. Phase 3.5 fusion on vs off, a new perspective, a prompt swap) — or to quality-gate
a single report — run the rubric-based, blind **pairwise LLM-judge** harness in
`references/quality-eval.md`: ≥3 independent judges score each report 0–100 on six
dimensions (comprehensiveness, citation fidelity, depth, source quality, uncertainty
handling, readability) with labels randomized per judge. Its per-dimension win tally
doubles as the improvement work-list (lowest dimension → next fix → re-run the same A/B).
This is how the skill is kept *evaluable*, not just runnable.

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
- `references/fusion-synthesis.md` — Phase 3.5 free self-fusion: parallel panelists → judge diff → synthesizer; A/B logging, diversity-lane CLIs, concession-bar contradiction resolution
- `references/council-review.md` — cross-model review via local LLM CLIs: detection, prompts, adjudication (incl. the codex `< /dev/null` stdin fix)
- `references/live-signals.md` — opt-in first-party signals: grok→X sentiment, Polymarket→`[forecast]` odds (no keys)
- `scripts/prediction_markets.py` — pull resolvable Polymarket odds (no key) → `[forecast]` ledger entries (see live-signals.md)
- `scripts/youtube_transcript.py` — pull YouTube captions + metadata via yt-dlp (no key) → `type: video` ledger entry; first-party record of spoken claims
- `references/humanize-pass.md` — HTML-safe Korean naturalization (Phase 4.6): apply/skip rules, citation protection, guardrails
- `references/quality-eval.md` — optional research-quality test harness: 6-dimension rubric + blind pairwise LLM-judge A/B (measure a pipeline change, not just validate structure)
- `assets/report-template.html` — the styled skeleton to fill

## Lineage (techniques borrowed from open deep-research work)

Depth/quality mechanisms adapted into the phases above, for the curious:
- **Per-section write+reflect** (Phase 4) — GPT-Researcher detailed-report (per-subtopic
  research+write) + LangChain Open Deep Research (section-writer with reflection).
- **Survey-before-you-guess perspectives + dynamic outline** (Phase 0/3) — Stanford
  STORM (perspective-guided question asking) + Tongyi DeepResearch WebWeaver.
- **Confidence-routed gap budget** (Phase 3) — Tongyi DeepResearch BrowseConf.
- **Concession-threshold (≥4/5) anti-sycophancy** in verifiers/council (Phase 2/4.5)
  and **decompose-then-grade citation fidelity** (Phase 5) — academic-research-skills
  (Devil's Advocate + evidence-scaffolding integrity gate).
- **Recursive breadth×depth with accumulated learnings** (Phase 1) — dzhng/deep-research.
- **Fusion synthesis: parallel panel → judge → synthesizer** (Phase 3.5) — OpenRouter
  Fusion ("fusion beats frontier"); reproduced free via self-fusion (the synthesis step,
  not model diversity, carries most of the gain) + optional installed-CLI diversity lanes.
