# Live signals — first-party X signals & prediction-market forecasts

Acquisition mechanisms that feed the **sentiment** and **forecast** evidence
already defined in `references/evidence-ledger.md` (claim types `[sentiment]` /
`[forecast]`, grades S-strong/S-weak and F-strong/F-weak), plus first-party
**X-data** (factual posts/events) graded on the ledger's standard A–D source
rubric. The ledger graded the sentiment/forecast classes from the start; this doc
is how you actually *get the data* instead of settling for media summaries.

**The whole point is grok's data moat, not a second opinion.** grok is worth
running here only for what Claude's web search *cannot reach*: what's behind X's
wall, in real time. Do **not** use grok (or codex) as a parallel general
researcher and do **not** treat "grok agrees with Claude" as validation — three
LLMs share training data and the same open web, so their errors are correlated
and consensus is false confidence. Cross-checking is the job of the adversarial
council/skeptic passes ("refute this"), not of a consensus merge here.

Both are **opt-in by topic** and additive — they supplement, never replace, the
Claude Phase-1 subagents. Run them inline (orchestrator) or hand the command to
the relevant perspective subagent. Everything below is read-only and needs **no
API keys**.

> **Third no-key first-party source: video transcripts.** When the load-bearing
> source is a *spoken* one (keynote, earnings call, interview, demo),
> `scripts/youtube_transcript.py "<url>"` pulls the captions as text + metadata →
> a `type: video` ledger entry. Same opt-in-by-topic, no-key, additive contract as
> the two below; grading and the "said ≠ true" rule live in
> `references/evidence-ledger.md` (Video-transcript evidence), usage in SKILL.md
> Phase 1. Not repeated here.

---

## 1. Grok → first-party X (Twitter) sentiment

**Why.** Across past runs the sentiment perspective could only read *media
summaries of* X/Reddit, so almost everything was graded S-weak ("could not read
primary threads"). Grok has native `x_keyword_search` / `x_semantic_search`
tools, so it can sample actual posts (with dates + URLs) — turning a guess into a
representativeness-graded reading.

**When to run.** Any topic with a sentiment perspective where the relevant crowd
is on X — markets, tickers, consumer products, politics, crypto, anything
reflexive. Skip for timeless/technical topics with no live crowd.

**How (no key; grok bills its own logged-in account):**

⚠️ **Empty-output gotcha (observed).** grok's X search intermittently returns a
**silent empty success** — exit code 0 with empty stdout — instead of the
`NO_X_ACCESS` sentinel the prompt asks for. Roughly half of back-to-back X
searches came back empty in testing while plain (non-X) prompts always
succeeded, so this is X-side throttling / empty turns, not a flag bug. A naive
`grok ... > file` therefore silently writes an **empty evidence file** and the
pipeline never notices. Always retry on empty, and treat a persistent empty as a
skip (same as `NO_X_ACCESS`) — never as data.

```bash
out=research/<run>/evidence/X-grok-<slug>.md
prompt="Search X (Twitter) for posts about <TOPIC/\$TICKER> from the last 7–14 days.
Return ONLY:
(1) overall sentiment direction (bullish/bearish/divided) and rough strength,
(2) ~how many posts you sampled and over what window,
(3) 3–5 paraphrased representative posts WITH their dates,
(4) any manipulation/astroturf/bot signals you notice.
Do NOT give investment advice. If you cannot access live X data, reply exactly NO_X_ACCESS."

# Retry up to 3 times; accept the first non-empty body, else record a skip.
for attempt in 1 2 3; do
  grok -p "$prompt" --output-format plain < /dev/null > "$out" 2>/dev/null
  # non-empty = more than just whitespace/newline
  if [ -s "$out" ] && grep -q '[^[:space:]]' "$out"; then break; fi
  echo "  grok X search returned empty (attempt $attempt/3), retrying…" >&2
done
if ! { [ -s "$out" ] && grep -q '[^[:space:]]' "$out"; }; then
  echo "NO_X_ACCESS (grok returned empty after 3 attempts — treated as skip)" > "$out"
fi
```

Treat both an explicit `NO_X_ACCESS` reply **and** the empty-after-retries case
as a skip: record `X sentiment: none (grok no live access)` in the methodology
footer, and do not invent sentiment to fill the gap.

**Logging it (the discipline that keeps it honest):**
- Tag claims `[sentiment]`. Grade by representativeness, not authority:
  **S-strong** = grok sampled a meaningful N across time on the actual platform
  the claim is about; **S-weak** = thin/single-angle. Record platform=X, rough N,
  and the time window grok reported.
- **Never launder** "X sentiment is bullish" into "the price will rise." Sentiment
  is what people *say*, a first-class object — not proof the thesis is true.
- Manipulation is the default suspicion on X (bots, paid shilling, especially
  crypto/microcaps). Carry grok's manipulation flags into the ledger; the skeptic
  pass must attack the sentiment reading too.
- Grok is also a model that can hallucinate — keep the post URLs it returns so a
  claim is auditable; if it returns `NO_X_ACCESS` **or an empty body after the
  retry guard above**, record the skip, don't invent.

Add a one-line note to the methodology footer when used:
`X sentiment: grok (n≈… posts, <window>)` — or, on a skip,
`X sentiment: none (grok no live access)` so a silent empty-output skip never hides.

---

## 1b. Grok → first-party X data beyond sentiment

**Why.** Sentiment (§1) is only one thing X holds. The same native X tools can
retrieve **factual signal Claude's web search can't reach in real time**:
breaking announcements before press pickup, what a *specific* official / insider /
named-expert account actually posted, niche-community signal (a small subreddit-
equivalent on X), and live reactions to a dated event. This is *additive data*,
not a re-run of Claude's research — it earns its place only by being behind X's
wall.

**When to run.** A topic is moving on X *right now* and the primary source is a
post: company/exec announcements, a founder/insider thread, a domain expert's
take, real-time event reaction (earnings call, launch, incident). Skip if the
fact is already in normal press/docs (Claude's web search covers that better and
with firmer provenance) or if the topic has no live X presence.

**How.** Same retry guard and `< /dev/null` as §1; only the prompt changes — ask
for *posts as evidence of facts/events*, with the account, date, and URL, not a
mood summary:

```bash
out=research/<run>/evidence/X-data-grok-<slug>.md
prompt="Search X (Twitter) for first-party posts about <TOPIC/\$TICKER> from <window>.
I want FACTUAL signal, not mood. Return ONLY, as a list:
- the post's claim/announcement in one line,
- the account handle and whether it is official / insider / named expert / anon,
- the exact date and the post URL.
Prioritise posts from official or identifiable expert accounts over anon hype.
Do NOT assert anything is confirmed true — just report who said what, when.
If you cannot access live X data, reply exactly NO_X_ACCESS."
# (reuse the §1 retry-up-to-3-times-then-record-skip loop verbatim, writing to $out)
```

**Logging it (laundering is the whole risk here):**
- Tag `[x-data]`. Grade on the ledger's **A–D source rubric by the poster's
  authority**, not by the platform: an official company / verified-exec / named-
  expert account is mid-tier; an anon or pseudonymous account is **D (lowest)**.
- An X post is **"account @x claimed Y on <date>"**, *corroboration-pending* — it
  is not an established fact until an independent A/B source confirms it. Write it
  that way in the ledger and the report. A breaking claim that only X has yet is a
  *lead*, flagged `.uncertain`, never stated as settled.
- Keep the URL for every post so the skeptic pass can re-check it; carry any
  manipulation/impersonation doubt forward (fake "official" accounts are common).
- **Do not merge grok's general knowledge.** Only posts it actually retrieved
  (with a URL) count. A grok claim with no post behind it is the second-model
  opinion this section explicitly refuses — drop it.

Methodology footer when used: `X data: grok (k posts, <window>)` — or
`X data: none (grok no live access)` on a skip.

---

## 2. Polymarket → prediction-market forecasts

**Why.** For a *well-defined, dated, resolvable* question, a money-weighted
market probability is often the best public estimate — generally better
calibrated than punditry. The ledger always graded these (`[forecast]`,
F-strong/F-weak); this is the read path.

**When to run.** Only when the topic contains resolvable dated questions
(elections, rate decisions, "will X ship/hit/win by <date>", macro prints). Many
topics — e.g. a single small-cap stock — have **no** markets; the script says so
and you move on. Do not stretch a market to answer a question it isn't worded to
resolve.

**How (read-only Polymarket Gamma API, no key):**

```bash
python3 .claude/skills/deep-research-report/scripts/prediction_markets.py \
  "<query>" --min-volume 50000 --accessed <YYYY-MM-DD> \
  > research/<run>/evidence/PM-<slug>.md
# add --json for machine-readable; raises NO_MARKETS / NOTE(unavailable) cleanly.
```

The script emits ledger-ready `[forecast]` entries: implied probability per
outcome, **volume** (the F-strong/F-weak discriminator — a $500 market is noise,
a multi-million market is signal), resolution date, and the event URL.

**Logging discipline (from evidence-ledger.md, enforced):**
- A probability is a **snapshot** — the script stamps the accessed date; keep it,
  prices move. Renumber `[PM-?]` into the global ledger like any source.
- **Record volume / open interest** for every market — it is the quality axis,
  like fund size + fees for a performance claim.
- The bettor pool can be biased (a crypto market's traders are the crypto crowd);
  note it. Other venues (Kalshi, Manifold) follow the same `[forecast]` rules if
  you add them later.
- Same cardinal rule: "the market prices 78%" — **never** "X is true / will
  happen."

Methodology footer when used: `forecast: polymarket (k markets)` — or
`forecast: none (no resolvable markets)` so a silent skip never hides.

---

## Provenance
Polymarket read path adapted from the public Gamma API (`/public-search`,
`/markets`) — the same read endpoints used by community MCP servers
(JamesANZ/prediction-market-mcp, berlinbra/polymarket-mcp). Only the
research-useful, key-free read logic is vendored in `scripts/prediction_markets.py`;
no trading/wallet/auth code. Grok X access is the CLI's own built-in tooling.
