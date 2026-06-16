# Evidence Ledger — VERIFY: "Paper Agents, Paper Gains"

Verification target: study on AI crypto trading agents (Solana), arXiv ~2605.29174.
Accessed: 2026-06-14.

---

## [V1-1] Paper Agents, Paper Gains: An Empirical Analysis of DeFi Investment Agents
- url: https://arxiv.org/abs/2605.29174
- type: primary (preprint, arXiv abstract page)
- published: 2026-05-27 (submitted)
- accessed: 2026-06-14
- reliability: A (primary source, the paper itself)
- why: This is the actual paper. arXiv ID and title both confirmed exactly as claimed.
- claims:
  - C1 [title]: "Paper Agents, Paper Gains: An Empirical Analysis of DeFi Investment Agents" — VERBATIM title. CONFIRMS the claimed title.
  - C2 [authors]: Authors listed on arXiv = Jay Yu, Amy Zhao, Danning Sui. NO institutional affiliations appear on the arXiv abstract page. The "Pantera / Stanford / IC3 / Ava Labs" affiliations do NOT appear on arXiv (they come from press coverage / author bios).
  - C3 [scope]: "We survey over 1,900 AI-tagged crypto projects, filter to investment-focused agents, and curate 10 representative projects ... and a quantitative on-chain performance analysis of 11 Solana-based agent treasuries with publicly attributable trading activity, covering 925,323 token holders." — VERBATIM. Note: 10 curated representative projects vs 11 Solana treasuries — two distinct numbers.
  - C4 [losses]: "agent treasuries retain over USD 30M in paper gains while token holders collectively lost USD 191.7M, with the top 1% of wallets capturing 81.4% of all gains (USD 1.81B)" — VERBATIM. Paper states "over USD 30M" — NOT "$34.3M" — for treasury paper gains. $191.7M loss and 81.4% / $1.81B CONFIRMED.
  - C5 [autonomy]: "in our sample, many projects do not yet provide clear evidence of autonomous trade execution, and developer interviews suggest that many visible deployments remain basic API integrations" — VERBATIM. The abstract does NOT give the precise "3 of 10" figure (that is in press coverage); abstract phrasing is qualitative ("many ... do not ...").
  - C6 [62.2%]: The 62.2% / 575,246-wallets figure does NOT appear in the abstract. (In body/press only.)
  - C7 [other]: market-cap-to-AUM ratios >10,000x; aggregate user gains peaked at USD 2.4B before net losses; median returns negative on every platform; tokens declined 93% on average from all-time highs. — VERBATIM from abstract.

---

## [V1-2] Study finds most AI crypto trading agents aren't really trading (Cryptonews / TheStreet syndication)
- url: https://cryptonews.net/news/analytics/32995684/
- type: secondary (news coverage)
- published: ~2026-06 (post-paper)
- accessed: 2026-06-14
- reliability: B (reputable crypto trade press, syndicated from TheStreet)
- why: Supplies the affiliation attribution and the granular body-level figures absent from the abstract.
- claims:
  - C1 [affiliations]: "Pantera Capital, Stanford University, IC3, and Ava Labs (Avalanche network operator)" — CONFIRMS the claimed affiliation set (attributed by press, not arXiv).
  - C2 [autonomy]: "Only 3 of 10 platforms surveyed were 'actually executing trades autonomously.' The remainder provided advice, simulations, or required manual user approval." — CONFIRMS the "3 of 10" claim.
  - C3 [figures]: user losses $191.7M; treasury paper gains $34.3M; 62.2% (575,246 wallets) lost; 925,323 total wallets; top 1% (2,590 of 259,016) captured 81.4% / $1.81B. — CONFIRMS all the claimed body figures, including the $34.3M (more precise than abstract's "over $30M").
  - C4 [ElizaOS quote]: "'LLMs cannot trade well' without human insight, according to developer interviews cited in the research." — CONFIRMS the ElizaOS concession claim (paraphrase of developer-interview content).

---

## [V1-3] Study finds most AI crypto trading agents aren't really trading (Bitget News, AMP)
- url: https://www.bitget.com/amp/news/detail/12560605454703
- type: secondary (news coverage)
- published: ~2026-06
- accessed: 2026-06-14
- reliability: C (exchange-hosted news aggregator; corroborating only)
- why: Independent second confirmation of body figures, "3 of 10," and the ElizaOS/Virtuals quotes.
- claims:
  - C1 [affiliations]: "Researchers from Pantera Capital, Stanford University, IC3, and Ava Labs (Avalanche blockchain company)." — CONFIRMS.
  - C2 [autonomy]: "Only 3 out of 10 platforms surveyed were actually executing trades autonomously." — CONFIRMS.
  - C3 [figures]: $191.7M losses; $34.3M treasury paper gains; 62.2% (575,246) lost; 925,323 wallets across 11 Solana platforms. — CONFIRMS.
  - C4 [quote]: "The ElizaOS team stated that 'LLMs cannot trade well' without human insight, while Virtuals Protocol confirmed genuine autonomous execution remains uncommon across its platforms." — CONFIRMS ElizaOS quote and adds Virtuals context.

---

## Cross-source notes
- Primary (arXiv) and secondary press agree on all headline figures EXCEPT treasury paper gains: abstract says "over USD 30M"; press says "$34.3M". These are reconcilable ($34.3M is "over $30M") — $34.3M is presumably the precise body figure.
- Affiliations (Pantera/Stanford/IC3/Ava Labs) are press-attributed via author bios, NOT printed on the arXiv abstract page. Authors: Jay Yu, Amy Zhao, Danning Sui.
- "10 representative projects" (curated for architecture survey) vs "11 Solana treasuries" (on-chain perf analysis) vs 925,323 token holders — three distinct scope numbers that are easily conflated.
