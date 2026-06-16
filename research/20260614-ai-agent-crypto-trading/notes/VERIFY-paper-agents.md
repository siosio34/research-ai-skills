# VERIFY Verdicts — "Paper Agents, Paper Gains"

Accessed 2026-06-14. Primary = arXiv:2605.29174 (V1-1). Secondary = Cryptonews/TheStreet (V1-2), Bitget (V1-3).

## Per-figure verdicts

| Figure / claim | Verdict | Notes |
|---|---|---|
| Paper exists; arXiv ID 2605.29174 | CONFIRMED | Live arXiv abstract page. |
| Title "Paper Agents, Paper Gains: An Empirical Analysis of DeFi Investment Agents" | CONFIRMED | Verbatim. (Report's "approximately" is exact.) |
| Authors = Pantera / Stanford / IC3 / Ava Labs affiliated | CONFIRMED (with caveat) | Authors on arXiv: Jay Yu, Amy Zhao, Danning Sui. Affiliations NOT on arXiv page; press-attributed only. Correct but cite as author affiliations, not journal/institutional bylines. |
| ~925,323 wallets | CONFIRMED | Abstract: "925,323 token holders." Note: "token holders," not generic "wallets." |
| ~11 Solana AI-agent platforms | CONFIRMED | "11 Solana-based agent treasuries." Distinct from the "10 representative projects" curated for the architecture survey. |
| Users lost ~$191.7M | CONFIRMED | Verbatim in abstract and press. |
| Treasuries held ~$34.3M paper gains | PARTIALLY CONFIRMED | Abstract says "over USD 30M"; press says $34.3M. Reconcilable; $34.3M is the precise body figure. Use "$34.3M (paper)." |
| 62.2% of wallets lost money | CONFIRMED | Press: 62.2% / 575,246 wallets. Not in abstract but consistent. |
| Top 1% captured ~81.4% of gains | CONFIRMED | Abstract verbatim: 81.4% / USD 1.81B; top 1% = 2,590 of 259,016 profitable wallets. |
| Only ~3 of 10 platforms traded autonomously | CONFIRMED | Press (2 independent sources): "3 of 10 actually executing trades autonomously." Abstract phrases it qualitatively ("many ... no clear evidence of autonomous execution"); the exact 3/10 is body/press. |
| ElizaOS conceded "LLMs cannot trade well" without humans | CONFIRMED | Press quotes developer interviews: "LLMs cannot trade well" without human insight. Virtuals adds autonomous execution is uncommon. |

## Scope / generalization caveats (IMPORTANT for the report)
1. SCOPE IS NARROW. Study covers Solana-based DeFi *token treasuries / investment agents* (ai16z/Eliza, Virtuals, Zerebro, Truth Terminal, etc.), late 2024–early 2025. It is NOT a study of "all AI trading agents" — excludes CEX bots, traditional algo/quant trading, off-chain AI copilots (e.g. Coinbase agent tooling), and non-Solana chains. Do NOT generalize the $191.7M loss to AI trading broadly.
2. "PAPER" GAINS ARE UNREALIZED. The $34.3M / "$30M+" treasury figure is paper (mark-to-market) gains — the paper's own framing ("Paper Agents, Paper Gains"). Pair it with the realized $191.7M user loss honestly.
3. AUTONOMY FINDING IS THE HEADLINE, NOT JUST LOSSES. The paper's primary structural claim is that most "AI trading agents" were not autonomously trading (basic API integrations / advice / sims). That nuance must survive into the report.
4. TWO DENOMINATORS. 925,323 = token holders analyzed; 575,246 = the 62.2% who lost; 259,016 = wallets that made any money; 2,590 = top 1% of profitable. Don't cross-mix these denominators.
5. 10 vs 11. "10 representative projects" (architecture survey) ≠ "11 Solana treasuries" (on-chain perf). The "3 of 10 autonomous" refers to the curated 10, not the 11. Keep them distinct.
6. PRELIMINARY / SELF-FRAMED. Authors call this a "first-generation, permissionless market" and propose a maturity framework — i.e. they frame results as early-stage, not a verdict that AI cannot trade. Avoid overclaiming "AI trading agents are a scam."
7. AUTHOR INDEPENDENCE. Pantera (a crypto VC) and Ava Labs are industry-affiliated authors; not disinterested academics. Note potential perspective bias; arXiv = preprint, not peer-reviewed.

## Overall
No fabrication detected. Paper, ID, title, headline numbers, "3 of 10," and ElizaOS quote all CONFIRMED across primary + 2 secondary sources. Only soft discrepancy: $34.3M vs abstract's "over $30M" (reconcilable). Main risk to guard against in the report is OVER-GENERALIZATION of a narrow Solana-token-treasury preprint to "all AI trading agents," and treating preprint + industry authorship as settled peer-reviewed fact.
