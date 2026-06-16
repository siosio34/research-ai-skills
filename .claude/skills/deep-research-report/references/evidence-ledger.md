# Evidence Ledger

The ledger is the single source of truth linking report claims to sources.
Subagents write per-perspective files; the orchestrator merges them into
`evidence/ledger.md` with global IDs.

## Entry format (one per source, markdown)

```markdown
## [P2-3] LangChain Open Deep Research — supervisor architecture
- url: https://github.com/langchain-ai/open_deep_research
- type: code | docs | paper | news | blog | forum | vendor | data | video
- published: 2026-06-07 (or "undated")
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official repo, primary source for its own design; no third-party validation of performance claims
- claims:
  - C1 [fact]: Supervisor runs researcher subgraphs in parallel and compresses each result before synthesis.
  - C2 [fact]: Token-limit retries are handled per-model. (verbatim: "...quoted line if load-bearing...")
- contradicts: P1-4 C2 (if applicable)
- notes: demo link works; benchmark numbers are self-reported
```

Each claim carries a **claim type** tag — it decides how the same source is graded
(see "Reliability rubric" and "Sentiment & prediction-market evidence" below):

- `[fact]` — a verifiable state of the world (default; what most claims are).
- `[sentiment]` — what people feel/say (mood, hype, complaint, demand signal).
- `[forecast]` — a probability of a future, resolvable event (prediction markets).

Rules:
- One entry per source, even if it supports many claims — add more `C#` lines.
- Tag every claim's type. Untagged = `[fact]`. A single source can carry claims
  of different types (a Reddit thread → `[fact]` about a release date *and*
  `[sentiment]` about the reaction); grade each claim by its own type.
- Quote verbatim (short) when a claim is load-bearing or likely to be disputed.
- Record `contradicts:` whenever you notice disagreement with anything you've
  already logged — this feeds the conflicts section of the report.
- No entry, no citation: if a fact isn't in the ledger it cannot appear in the
  report with a citation, so log everything you might use.

## Reliability rubric

| Tier | Meaning | Examples |
|---|---|---|
| **A** | Primary, verifiable, low incentive to mislead | peer-reviewed papers, official specs/standards, primary datasets, source code you inspected, regulator filings |
| **B** | Authoritative but self-interested or secondary | official vendor docs/blogs, project READMEs about themselves, major-outlet reporting, well-known expert posts |
| **C** | Useful signal, weak verification | community posts (HN/Reddit/SO), personal blogs, conference talks, preprints without review |
| **D** | Anecdote/marketing/unknown provenance | SEO content farms, undated pages, anonymous claims, AI-generated aggregators |

Tier discipline:
- The rubric above grades **`[fact]` claims**. `[sentiment]` and `[forecast]`
  claims are graded by their own rubrics in the next section — do not force them
  through the A–D table (a viral Reddit thread is D as fact but can be solid as
  sentiment).
- A `[fact]` claim supported only by C/D sources must be marked uncertain in the report.
- Vendor performance claims are B *about existence of the claim*, D *about the
  truth of the claim* unless independently reproduced.
- When recency is on: a source older than the recency window keeps its tier
  but gets `notes: stale — verify` and the report must date-stamp it.

## Sentiment & prediction-market evidence

Social engagement and prediction markets are not weak fact sources — they are
**different kinds of evidence** with their own quality axes. Treated as fact they
poison the ledger; treated as what they are, they are first-class. The cardinal
rule: **never launder them into fact.** "Sentiment is bullish" / "the market
prices 78%" — never "X is true / will happen."

**`[sentiment]` — what people say (cheap talk).** Grade by representativeness and
manipulation-resistance, not by source authority:

| Grade | Meaning |
|---|---|
| **S-strong** | Large N across multiple independent communities; consistent direction; platform/demographic matches the population the claim is about |
| **S-weak** | Single platform or thread, small N, or audience skewed off-topic (e.g. English tech forums standing in for Korean retail) |

- Record sample basis: platform(s), rough N, and time window. A single thread is
  an anecdote; a trend across sources/time is a signal.
- Sentiment measurement is itself gameable — bots, paid shilling, astroturfing,
  especially in crypto/markets. Flag suspected manipulation; the skeptic pass
  must attack sentiment readings too.
- Representativeness beats volume: high engagement from the wrong population is
  S-weak. Note when the measured crowd ≠ the crowd the report cares about.

**`[forecast]` — what people bet (costly signal).** Money-weighted probabilities
(Polymarket, Manifold, Kalshi) are often the best public estimate for a
*well-defined, dated, resolvable* question — generally better-calibrated than
punditry. Grade by:

| Grade | Meaning |
|---|---|
| **F-strong** | Deep liquidity / high volume & open interest; unambiguous resolution criteria; reputable venue |
| **F-weak** | Thin market (low volume = noise), vague/contestable resolution wording, or obscure venue |

- **Always record volume / open interest** — like performance numbers record fund
  size and fees. A $500 market is noise; a multi-million market is signal.
- A probability is a **snapshot** — record the price *and its timestamp*; it moves.
- Only for questions shaped as a resolvable future event. Don't stretch a market
  to answer a question it isn't worded to resolve.
- The bettor pool can be selected/biased (a crypto market's traders are the crypto
  crowd) — note it.

## Video-transcript evidence (`type: video`)

YouTube/conference/earnings video is often the **only first-party record of a
spoken claim** — keynotes, earnings calls, interviews, demos that text articles
merely paraphrase. Pull it with `scripts/youtube_transcript.py` (yt-dlp captions,
no API key; manual subs preferred, auto-subs as fallback; no audio/whisper path —
a captionless video is a recorded SKIP, not a transcription job).

The cardinal rule mirrors sentiment: **a transcript proves what was *said*, not
that it is *true*.** A keynote saying "we will ship X in Q3" is a primary record of
the *statement* — never write it as "X ships in Q3." Grade the **two layers
separately**:

- **The record (existence/quote)** — graded by caption fidelity:
  | Caption kind | Tier | Why |
  |---|---|---|
  | **manual / official** | **B** | faithful wording; quote verbatim with confidence |
  | **auto-generated** | **C** | wording garbled (no punctuation, misheard proper nouns) — quote as *paraphrase*, flag `auto-caption` |
- **The speaker's claim itself** — re-grade by the normal A–D fact rubric and the
  speaker's incentive: a vendor keynote is the *vendor-doc* case (B about the claim
  existing, D about its truth until independently confirmed). A `[fact]` resting only
  on a video should be cross-checked against a text/primary source before it ships
  un-hedged.

Practice:
- Always record channel, upload date, and view count (the script does) — date for
  recency, channel for who is incentivized to say it.
- Mark auto-caption quotes explicitly so a later phase doesn't treat an approximate
  transcription as an exact quote.
- A video can carry `[fact]` (what was stated) *and* `[sentiment]` (a creator's/
  audience's mood) claims — grade each by its own rubric, same as any source.

## Curation (when trimming sources)

- Keep biased sources if they provide a *unique perspective* — note the bias
  instead of dropping them.
- Prefer sources with concrete numbers, dates, and named entities over vibes.
- On contradiction: higher tier wins for the report's main line; same tier →
  surface the disagreement explicitly (conflict callout), don't pick silently.

## JSONL ledger option (recommended for large/append-heavy runs)

Markdown entries read well but are awkward to merge, dedupe, and measure at scale
(hand-parsing `## [P2-3]` headers with regex is brittle). For deep runs — and
*always* when a later phase may append sources to an already-written report — keep
the same fields as **one JSON object per line** in `evidence/evidence.jsonl`:

```json
{"id":"P2-3","url":"https://...","tier":"B","type":"vendor","published":"2026-01-28","accessed":"2026-06-15","claims":[{"t":"fact","c":"..."}],"contradicts":["P1-4#C2"],"used_by":[]}
```

Why it pays off:
- **Dedup + global numbering** become a 10-line script (group by normalized URL,
  assign `S1..Sn` in citation-frequency order, keep `was:` local ids).
- **Append-only is trivial**: new sources get `S<n+1>…`; existing ids never move,
  so prior `[S#]` citations in an already-written report stay valid.
- **Coverage is measurable**: fill `used_by` while writing, so the uncited rate
  (Phase 3 coverage gate) is a one-liner, not a guess.

Markdown and JSONL can coexist (write JSONL as the machine ledger, render
`ledger.md` from it for humans). Field names map 1:1 to the markdown entry above.

## Consolidation (Phase 3)

1. Concatenate all `evidence/*.md` (or read `evidence.jsonl`); dedupe by URL (keep
   richest entry, merge claims and the union of perspectives that used it).
2. Renumber globally `S1..Sn` in citation-frequency order (most-used first);
   keep a `was: P2-3` line so notes files remain traceable.
3. Build the conflict table at the top of `ledger.md`:
   `| question | claim A (src) | claim B (src) | resolution / unresolved |`
4. Sanity floor (raised for richer deep runs): a `deep` run should consolidate
   **≳60 sources** (≳80 on broad topics) with **≥10 tier-A/B**. Below that, run
   another fan-out round before writing. Cite generously: the report's reference
   list should mirror the breadth actually read, not a trimmed token subset. Trim
   only true duplicates and pure-noise sources, never to hit a smaller number.
