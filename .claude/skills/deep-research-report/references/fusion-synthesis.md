# Fusion Synthesis (Phase 3.5, always runs)

Free, self-hosted reimplementation of OpenRouter's **Fusion** pattern
("fusion beats frontier"). Their hosted product fans a prompt to a paid panel of
frontier models, then a **judge** structures the divergences and a **synthesizer**
writes the final answer grounded in that analysis. The load-bearing finding is that
**the synthesis step itself is where most of the gain comes from** — in their DRACO
benchmark *Opus 4.8 fused with itself* (no model diversity at all) beat solo Opus by
**+6.7 points** (58.8 → 65.5). Model *diversity* adds more on top (a 2-model fuse hit
69.0), but it is the smaller, optional half.

That asymmetry is what makes this reproducible for free:

- **Self-fusion is always available** — multiple independent Claude panelists + a
  judge + a synthesizer need no external model and no per-call API billing. This is
  the **mandatory baseline** of Phase 3.5.
- **Diversity lanes are a free bonus when present** — `codex`/`grok`/`gemini` are
  already-authenticated subscription CLIs (same ones Phase 4.5 uses), so adding one as
  an extra panelist costs nothing beyond the subscription. Use them when installed;
  their absence degrades gracefully to pure self-fusion, never to a skip.

This is **synthesis before the draft**, which is the opposite of Phase 4.5's council
(*critique after the draft*). Both run; they are complementary. Fusion builds the
synthesis input; the council attacks the synthesis output.

## What gets fused

Do **not** fuse the whole report — that is what the per-perspective fan-out + Phase 3
consolidation already do. Fuse the **load-bearing synthesis artifact** that most
determines report quality: the answers to the brief's key questions and the cross-
perspective synthesis (`05-synthesis.md`). Concretely, Phase 3.5 produces a
**fused `05-synthesis.md`** that Phase 4 then writes the report from.

(On catalog topics, *also* fuse the master entity table: independent panelists
enumerate names, the judge unions them and flags strength-grade disagreements, the
synthesizer emits one reconciled table. Divergent enumerations are exactly where a
single pass under-counts.)

## Pipeline

Run after Phase 3's first consolidation, before Phase 4.

### 1. Panel (parallel, single message)

Spawn **N independent panelists** (default **N=3**; 2 on small runs, 4–5 on broad
ones). Each gets the *same* input — the brief's key questions, the merged
`evidence/ledger.md`, and the `notes/` — and the *same* mission: **independently write
the synthesis** (consensus answer + dissent + confidence per key question, plus the
comparison axes). They must not see each other's output. Vary only the seed/angle
hint in each prompt so they explore differently:

- Panelist A — lead with the **strongest consensus reading**.
- Panelist B — lead with the **skeptical/contrarian reading**, weight dissent heavier.
- Panelist C — lead with the **quant/numbers-first reading**, anchor on figures.

Each returns a full synthesis draft (not a summary) tagged with `[S#]` ledger IDs, so
the judge can check sourcing. **The article's solo baseline = panelist A's draft
alone** — keep it verbatim so an A/B is always available for free (this is how you
*prove* fusion helped on any given run, see "A/B logging" below).

If a diversity CLI is installed, run it as **one additional panelist** on the same
input (give it the ledger as text; it returns its synthesis to
`notes/FUSION-panel-<model>.md`). Detection + invocation + the empty-grok retry are
identical to `references/council-review.md` — reuse that machinery.

### 2. Judge (one subagent)

Hand the judge **all** panel drafts. It does **not** rewrite — it produces a
structured diff to `notes/FUSION-judge.md`:

- **consensus** — claims all panelists make (these harden; raise confidence).
- **contradictions** — where panelists *disagree* on an answer or a number. Each
  contradiction names the panelists and the `[S#]` each leaned on. This is the highest-
  value output: a disagreement between independent passes is a flag the single pass
  would have hidden.
- **partial coverage** — a strong point only one panelist raised (candidate to keep).
- **unique insights** — non-obvious framings worth grafting in.
- **blind spots** — what *none* of them covered but the ledger/brief implies (feeds the
  Phase 3 gap loop — a fusion blind spot is a qualifying gap).

The judge must **score nothing as resolved** — it surfaces, it does not adjudicate.
Adjudication is the synthesizer's job against the ledger.

### 3. Synthesizer (you, inline)

Write the fused `05-synthesis.md` grounded in the judge's analysis, **not** by picking
one panelist:

- **Consensus** → state as the answer, at raised confidence.
- **Each contradiction** → resolve against `evidence/ledger.md` with the **same
  concession discipline as Phase 2/4.5**: the better-sourced side wins only if its
  ledger entry supports it at ≥4/5; otherwise carry it as an explicit `.uncertain`
  conflict into the report. Never average two numbers — pick the sourced one or mark
  both. A contradiction the ledger can't settle is a *finding*, not noise.
- **Unique insights / partial coverage** → graft the ones the ledger supports.
- **Blind spots** → push into the Phase 3 gap-loop queue (re-enter Phase 3 if any blind
  spot is load-bearing and answerable; this is the one place Phase 3.5 can loop back).

The synthesizer is Claude (you) — keeping the final synthesis in-context preserves the
file-persistence and citation-fidelity guarantees the rest of the skill depends on.

**What the A/B evals actually showed (honest effect size + a guard that failed).**
Three blind 5-judge pairwise tests (claude×3 + codex + grok, labels randomized):
- *Synthesis-only* (no skeptic in the loop): fused **+8.6, 5/5** — but this **overstates**
  fusion's value, because it credits fusion for work the full pipeline already does.
- *Full pipeline* (Phase 2 skeptic shared by both arms, only synthesis varied): fused
  **+3.4, 4/5** — the marginal gain **roughly halved** once the existing adversarial pass
  was present. That overlap is real; don't sell fusion as +8.6 inside the full pipeline.
  Length bias was **ruled out**: the fused report was *shorter* (2,369 vs 2,611 words) and
  still won, so the gain is content, not verbosity.
- The gain concentrates in *uncertainty/contradiction handling*, *depth*, and
  *comprehensiveness*; the **one** dimension fusion consistently *loses* is
  *structure/readability* (~−0.8 on a 10-pt scale, every run).
- A follow-up tried to recover that readability with a prose-rewrite guard (fold
  contradiction-tracking into prose, no extra tables/callouts, continuous numbering).
  **It did not work** — readability stayed −0.8 after the rewrite. The penalty appears
  **intrinsic** to fusion's denser argument + higher number-density, not a fixable
  formatting artifact. Treat it as a **small accepted cost** for the depth gain, not a bug.

Still: prefer body prose over new tables/callouts and keep section numbering continuous —
good practice, just don't expect it to erase the readability gap. Net: fusion is a
**modest, real net positive inside the full pipeline** (worth keeping since it's free),
not a large one — calibrate claims accordingly.

## A/B logging (so the gain is auditable, not assumed)

Because panelist A's solo draft is kept verbatim, every run can show whether fusion
*actually* changed the synthesis. Append to `05-synthesis.md` a short
**`## 퓨전 효과`** block:

- panelists run (N, which models),
- count of contradictions the judge found between independent passes,
- count of those the ledger *resolved* (caught errors) vs left as `.uncertain`,
- 1–2 concrete claims the fused synthesis got right that panelist-A-solo got wrong or
  missed (or "none — solo and fused agreed," which is itself a valid, honest result).

A run where fusion changed nothing is a legitimate outcome to report, not a failure to
hide. The point is the *audit*, mirroring the no-silent-skip rule of the council.

## Cost discipline

Self-fusion multiplies the synthesis cost by ~N, not the whole pipeline (fan-out and
report-writing are unchanged). Default N=3. Scale N with `budget` when the user set a
target; drop to N=2 on small/narrow topics. The diversity lanes are free (subscription
CLIs) — always add an installed one, never pay for an API panel to replicate this.

## Methodology footer

State the outcome the same way the council does — never skip silently:
- `fusion: self ×3 (claude) + grok` — N panelists, which models, judge+synth ran.
- `fusion: self ×2 (claude only)` — no diversity CLI present; self-fusion still ran.
