# P4 — Performance & Evidence — Research Notes

Date: 2026-06-14. Perspective P4 (성과·실증). Sources read: ~14 (target 8–15 met).

## TAGGED ANSWERS TO KEY QUESTIONS

### Q1. Is there verifiable evidence AI trading agents are profitable in LIVE crypto trading? What does the BEST evidence show?
ANSWER: **No robust verifiable evidence of consistent profitability. The best (most rigorous, on-chain/holdout/independent) evidence shows the opposite — most agents and most users LOSE money.**
- Keystone: Pantera/Stanford/IC3/Ava Labs "Paper Agents, Paper Gains" — 925,323 wallets across 11 Solana platforms; **users lost $191.7M while platform treasuries held $34.3M paper gains**; 62.2% of wallets lost; only 3 of 10 platforms actually traded autonomously [P4-1].
- StockBench (holdout, post-cutoff data): most of 14 LLMs **fail to beat buy-and-hold** [P4-3].
- Arcada/Harvard prediction-market test: **every frontier model lost money (−16% to −30.8%)** over 57 days [P4-5].
- Counterpoint (real money, on-chain Hyperliquid): Alpha Arena — **2 of 6 models profited** (Qwen +22.3%, DeepSeek +4.89%) but 4 lost heavily (GPT-5 −62.66%); ~2.5 weeks, tiny sample, high variance [P4-2]. AMA had some winning pairs but "no single LLM/agent consistently outperformed" [P4-4].
VERDICT: profitability is possible occasionally and is venue/regime/luck dependent, but there is NO audited, reproducible, multi-period live track record proving a durable edge. Quote to use: ex-Coatue's Izydorczyk — "no AI trading bot he tracks has yet shown a lasting edge" [P4-5].

### Q2. How do vendor/marketing claims hold up vs independent/on-chain verification?
ANSWER: **Poorly. Vendor claims exist (reliability B) but their truth is unverified (D); on-chain reality contradicts them.**
- SaintQuant "1.2% daily ROI", Stoic "~45% APY" — no third-party reproduction located; 1.2%/day compounds to absurd figures → treat as D [P4-9].
- On-chain reality: user losses, treasury-vs-user gain gap [P4-1]; AI agents underperform plain grid bots [P4-8].
- The "AI agent token went up ≠ agent trades profitably" trap is the central confusion: AIXBT +4,000x token price is speculation, not trading PnL [P4-6, P4-8].
- Scam pattern: fabricated Myfxbook/backtest screenshots are industry-standard fakery [P4-14].
- Backtest→live gap is structural: overfitting, lookahead, data leakage; LLMs specifically leak future info (Look-Ahead-Bench) [P4-10].

### Q3. What does academic/independent research say about LLM trading performance?
ANSWER: **Split, with the most rigorous (live/holdout) studies negative and the optimistic ones backtest-only.**
- NEGATIVE/live: StockBench — "success on static financial QA does not necessarily translate into effective trading" [P4-3]; AMA — architecture > model [P4-4]; prediction-market all-lose [P4-5].
- POSITIVE/backtest: Fact-Subjectivity reasoning +7/2/10% BTC/ETH/SOL [P4-11]; Adaptive Multi-Agent BTC +15% vs HODL [P4-13] — both backtest, regime-dependent.
- BOUNDARY: Numerai equity fund +25.45% (2024) is real AI-fund live performance but NOT crypto LLM-agent trading; don't conflate [P4-12].
- Cross-cutting academic finding: **bigger/stronger LLM ≠ better trader** (P4-2 GPT-5 worst; P4-11; P4-3).

## LEARNINGS
1. The decisive frame for the Korean report: separate THREE things — (a) AI-agent TOKEN price, (b) platform TREASURY/insider gains, (c) end-USER trading PnL. Evidence shows (a) and (b) can soar while (c) is deeply negative [P4-1].
2. "Most AI agents aren't even trading" — only 3/10 platforms autonomous; ElizaOS admits "LLMs cannot trade well" without humans. Big credibility-puncturing fact [P4-1 C5].
3. Survivorship bias is extreme: top 1% of wallets took 81.4% of gains; celebrated winners (GOAT, ai16z) mask Fartcoin −90% and 62% of wallets losing [P4-1 C4, P4-7].
4. Real-money on-chain competitions (Alpha Arena on Hyperliquid) are the closest thing to verifiable live PnL and are the best evidence to cite for "sometimes profits, no durable edge" — but flag the tiny sample/short window.
5. Backtest-vs-live gap is the meta-story: every optimistic number is backtest; every live number is mediocre-to-negative.

## OPEN FOLLOW-UPS (for other perspectives or deeper dig)
- Get the actual "Paper Agents, Paper Gains" PDF (arXiv?) for exact methodology, platform names, date cut. (TheStreet/Business Standard were 403; only secondary read.)
- Alpha Arena: confirm on-chain tx-hash verifiability and Season 2 results; nof1.ai dashboard may have wallet addresses.
- Direct Bloomberg article (2026-05-06) and Business Standard were 403 — verify Arcada/Harvard study primary source and exact model list.
- aixbt / ai16z dedicated Dune dashboard with treasury vs trading PnL not yet located — would strengthen on-chain claim.
- Numerai: is there any third-party (administrator/auditor) verification of net returns? Self-reported only so far.
- CryptoBench (arXiv:2512.00417) flagged hallucination in predictive crypto tasks — could add to Q3 reliability concerns; not deep-read.

## RELIABILITY POSTURE APPLIED
- Vendor claims [P4-9, P4-14]: graded D-truth even where the claim plainly exists.
- On-chain/holdout/independent [P4-1, P4-3, P4-5]: graded A/B and treated as the verdict-setting evidence.
- Backtest academic [P4-11, P4-13]: B but explicitly flagged backtest≠live and regime/overfit risk.
- Survivorship and backtest-vs-live gaps flagged explicitly throughout (per grading instruction).
