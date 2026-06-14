# Council Review (Phase 4.5, optional)

Cross-model review of the drafted report by locally installed, already-authenticated
LLM CLIs. No API keys: each CLI bills its own logged-in account. The point is
**model diversity** — different models fail differently, so they catch blind spots
a same-family skeptic cannot.

## When to run
- `depth: deep`, or the user asks for it ("council 리뷰", "교차 리뷰", "다른 모델 검증").
- If no reviewer CLI is available, **skip the review but never skip silently**: record
  the outcome so report quality is not invisibly environment-dependent. The methodology
  footer must state one of:
  - `council: codex+gemini (2 reviewers)` — ran, with which models and how many findings applied
  - `council: skipped — no reviewer CLI on this machine` — detected none / all unauthenticated
  Likewise tell the user in the final summary which case occurred. A skipped council is a
  legitimate result; an *unstated* skip is the defect this rule closes.

## Detect reviewers

```bash
command -v codex   # OpenAI — non-interactive: codex exec
command -v grok    # xAI    — non-interactive: grok -p / --prompt-file
command -v gemini  # Google — non-interactive: gemini -p
```

Verify auth cheaply before the real run (e.g. `codex login status`,
`grok -p "Reply OK" --disable-web-search`). A broken/unauthenticated CLI is a
skip, not an error.

## Prepare input

Extract the report body as plain text (reviewers don't need HTML):

```bash
python3 -I - <<'EOF'
import re, html
src = open('research/<run>/report.html', encoding='utf-8').read()
body = re.sub(r'<(style|script).*?</\1>', '', src, flags=re.S)
text = html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '\n', body)))
open('research/<run>/report-text.txt', 'w', encoding='utf-8').write(text)
EOF
```

## Review prompt (same for every reviewer)

Write to `research/<run>/council-prompt.txt`, then append the report text:

```
당신은 이 리서치 보고서의 외부 검증 리뷰어다. 보고서를 칭찬하지 말고 공격하라.
다음 네 유형의 문제만 찾아라:
1. factual — 사실관계가 틀렸거나 당신이 아는 것과 모순되는 주장
2. overclaim — 인용 근거가 감당 못 할 정도로 강하게 쓴 주장 (단정/일반화 과잉)
3. logic — 논리 비약, 자기모순, 인과 오류
4. missing — 이 주제에서 빠지면 안 되는 반론·사실·맥락의 누락

규칙:
- 최대 10개, 심각한 것부터. 사소한 문체 지적 금지.
- 각 항목: [유형/심각도(high|med|low)] "보고서 원문 인용" → 무엇이 문제인가 → 제안.
- 확실하지 않으면 심각도를 낮추고 "요검증"이라고 표시하라.
- 마지막에 "## 종합 판정" 2문장과 "## 반드시 고칠 것 TOP 3".
- 한국어로 답하라.

=== 보고서 본문 ===
(report text)
```

## Invocation (run reviewers in parallel, background)

```bash
# Codex (read-only sandbox; pass prompt as ARGUMENT).
# CRITICAL: redirect stdin from /dev/null. `codex exec` treats a non-TTY stdin
# (which is how the Bash tool / background jobs run) as a piped `<stdin>` block
# and BLOCKS forever ("Reading additional input from stdin...", exit 144 when
# killed) even when the prompt is already passed as the positional arg. The
# `< /dev/null` closes stdin so codex runs the positional prompt and exits.
# Verified fix on codex-cli 0.139.0. (Use full path if `codex` isn't on PATH in
# the non-interactive shell, e.g. /opt/homebrew/bin/codex.)
codex exec -s read-only --skip-git-repo-check \
  "$(cat research/<run>/council-prompt.txt)" \
  < /dev/null > notes/COUNCIL-codex.md 2>/dev/null

# Grok (single-turn; web search ON helps fact checks; output-format: plain|json).
# Grok also has native X (Twitter) tools — see references/live-signals.md to use
# it as a first-party sentiment SOURCE in Phase 1, not only as a reviewer here.
# NOTE: grok occasionally returns a silent empty success (exit 0, empty stdout) —
# retry once or twice and treat a persistent empty as a skipped reviewer (it does
# NOT count toward the reviewer total), same as a hang/error below.
for attempt in 1 2 3; do
  grok --prompt-file research/<run>/council-prompt.txt --output-format plain \
    > notes/COUNCIL-grok.md 2>/dev/null
  if [ -s notes/COUNCIL-grok.md ] && grep -q '[^[:space:]]' notes/COUNCIL-grok.md; then break; fi
done

# Gemini (if present)
gemini -p "$(cat research/<run>/council-prompt.txt)" < /dev/null > notes/COUNCIL-gemini.md
```

Each CLI's full output goes to `notes/COUNCIL-<model>.md` untouched. macOS has no
`timeout`; if a reviewer hangs, run it backgrounded and kill if it overruns
(`gtimeout` from coreutils works if installed). A reviewer that errors/hangs **or
returns empty after the retry loop** is a **skip, not a failure** — record which
models actually produced output in the methodology footer (e.g.
`council: grok+codex (2 reviewers)`).

**Speed note (observed).** With the `< /dev/null` fix codex no longer hangs, but
codex-as-reviewer runs *many* live web searches (70+ on a full report) and
buffers all stdout until done, so a single review can take 6–10+ min. Always
**background it** and don't mistake the long, silent run for the old stdin hang
(check the stderr log — live `web search:` lines mean it's working, not stuck).
**grok** returns in ~1–2 min and is the dependable primary reviewer; treat codex
as the slower, more exhaustive second opinion. If you need codex fast, drop its
web search; otherwise just let it run in the background while you proceed.

## Adjudication (you, inline) — the critical part

External reviewers have NOT seen the evidence ledger. Their authority ranking:

1. **logic / overclaim / missing findings** — accept freely if the text supports
   them; these need no sources.
2. **factual disputes** — treat as *leads, not verdicts*. Check the ledger entry
   the claim cites. Ledger (verbatim-quoted, tiered source) beats reviewer
   memory. If the reviewer cites something checkable and the ledger is thin,
   do a quick verification search. Unresolvable → add/keep an `.uncertain`
   callout rather than silently siding either way.
3. A finding raised independently by 2+ reviewers gets priority attention.
4. Reviewers hallucinate too — never apply a "fix" that introduces an uncited
   claim into the report.

Write `notes/COUNCIL.md`: per finding — reviewer(s), verdict
(accepted / rejected+why / uncertain-marked), and the edit made. Then apply
the accepted edits to `report.html` and **re-run the validator** (Phase 5).
Mention the council pass and reviewer models in the report's methodology
section.
