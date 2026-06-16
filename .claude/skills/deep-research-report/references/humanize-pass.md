# Humanize pass — naturalize the report's Korean prose (HTML-safe)

The report is written by an LLM, so it carries AI-writing tells (translationese,
signature phrases, uniform rhythm, conjunction spam). This pass removes them
**in place in `report.html`**, reusing the vendored `humanize-korean` skill's
validated ruleset — without disturbing the report's structure, citations, or
evidence.

This is **not** "run the report through the humanize skill." That skill rewrites
a plain-text file freely and would strip bold, flatten lists, and touch citation
markup. Here the orchestrator edits the HTML itself, section by section, applying
only the *prose* rules and protecting everything the report depends on.

## When to run

- Only when the report `language` is **Korean**. (The ruleset is Korean-specific.
  Skip silently for other languages — note it in the methodology footer.)
- After Phase 4 (report written) and any Phase 4.5 council edits, **before** the
  final Phase 5 validation — so the validator re-checks integrity after this pass.
- Default: on for Korean reports. Skip if the user asks for `--no-humanize`.

## Rule source

Load the slim rulebook: `.claude/skills/humanize-korean/references/quick-rules.md`
(IDs A–J, severity S1–S3, one-line prescriptions). For deeper cases on `deep`
runs you may also consult `.claude/skills/humanize-korean/references/ai-tell-taxonomy.md`.

**SSOT note:** `quick-rules.md` (currently v2.0) is the single source of truth for
rule IDs. The category/ID ranges named below (A-1…A-19, D-1…D-7, …) are a *snapshot*
of that file — if the taxonomy is re-versioned (IDs added/renumbered), treat the
loaded `quick-rules.md` as authoritative and re-sync the apply/skip lists here. Do
not hand-maintain rule definitions in this doc; it only selects which categories
the HTML-safe pass applies.

## What to PROTECT — never edit (hard Do-NOT)

Stricter than the standalone skill, because this is HTML with an evidence ledger:

1. **All HTML tags, attributes, ids, classes, anchors.** Edit only the human-
   readable text *between* tags. Never alter `href="#src-S3"`, `id=...`, class names.
2. **Every citation.** `<sup class="cite"><a href="#src-S3">[S3]</a></sup>` and the
   `[S#]` it carries are untouchable, and must stay attached to the same claim. If
   you rephrase a sentence, the citation moves with the clause it cited — never
   orphaned, never reattached to a different claim.
3. **Numbers, dates, units, proper nouns, model/product/org names, direct quotes,
   English industry acronyms** (LLM, GPU, MCP, API …) — the skill's standard
   Do-NOT list. Not one character changes. (This includes **video-transcript
   quotes**, even auto-caption ones flagged as approximate — leave the wording as
   captured; do not "smooth" a transcribed quote.)
4. **The template's deliberate structure.** Do not delete bold/`<strong>` used for
   takeaways, do not flatten `<ul>`/`<table>` into prose, do not rewrite headings
   into a different shape. (So **skip rules J-1, J-3, C-9, C-10** — they fight the
   template. The template's structure is a feature, not an AI tell.)
5. **`.callout.uncertain` / `.callout.conflict` content** — these encode evidence
   nuance; rephrase for fluency only, never soften or drop the hedge itself.

## What to APPLY — prose rules only

Apply these categories from quick-rules.md to the running text inside
`<p>`, `<li>`, `<td>` (prose cells), insight justifications, and callout text:

- **A. Translationese** (A-1…A-19): "~을 통해", "~에 있어서", "~에 대해", double
  passives, "가지고 있다" calques, left-branching modifier piles, "~에서의/~으로의"
  double particles, English-pronoun literalism.
- **D. Signature phrases** (D-1…D-7): "결론적으로/따라서/이를 통해" pivot lexicon,
  "시사하는 바가 크다", "본질적으로", hype words, "~할 때다" ending formulas,
  "X에서 Y로" transformation cliché. **High value — these are the loudest tells.**
- **E. Rhythm** (E-1, E-2): break uniform sentence length; vary endings beyond
  "~다 / ~고 있다" chains.
- **F. Over-nominalization** (F-4, F-5): "-성/-적/-화" + "-tion/-ment" stacks →
  verbs/adjectives.
- **G. Hedging** (G-1…G-3): future-tense over-qualification, "~로 보인다" overuse,
  safe-balance lexicon — *but never remove a hedge that reflects genuine evidence
  uncertainty (those are intentional; see protected `.uncertain`).*
- **H. Conjunction spam** (H-1, H-3, H-4): sentence-initial "또한/따라서/즉" chains,
  meta-entries "이는/이 점에서".
- **I. Bound nouns** (I-1…I-4): "~인 것이다", "~다는 의미다", recommendation-form
  ending chains.

Categories **B (English-in-parens), C (structure/visual), J (decoration)** are
mostly handled by the template or conflict with it — apply only B-1 (don't gloss
the same English term every time) and otherwise leave structure alone.

## How to run it

Edit `report.html` **section by section** (same rhythm as Phase 4). For each prose
section: read it, find tells per the rulebook, rewrite the offending spans with the
Edit tool, keeping every protected item byte-identical. Do not regenerate whole
sections — surgical edits only.

## Guardrails (from the skill, tightened)

- **Meaning invariant is absolute.** Facts, claims, citations, numbers, quotes
  unchanged. If a fix would alter meaning, skip it.
- **Change budget:** aim for ≤25% of prose touched; if a section would exceed ~30%,
  you are over-editing — stop and keep the lighter edits.
- **No new rhetoric.** Do not invent metaphors or flourishes the original lacked
  (the skill's self-check item 6). Naturalize, don't embellish.
- **Register & genre preserved.** A formal analytical report stays formal; this is
  not a blog-ification pass.

## After the pass

Proceed to Phase 5 and run `validate_report.py`. The validator's anchor/citation
integrity check is the safety net: if any `[S#]` was dropped or an anchor broken
during humanizing, it FAILs — fix and re-run. Note in the methodology footer that
a Korean naturalization pass was applied (rule source + approximate change rate).

> Attribution: ruleset from the vendored `humanize-korean` skill
> (github.com/epoko77-ai/im-not-ai, MIT). This doc only adapts its prose rules to
> HTML-safe, citation-preserving in-place editing for this report pipeline.
