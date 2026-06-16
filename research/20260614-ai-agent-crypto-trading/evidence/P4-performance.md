# P4 — 성과·실증 (Performance & Evidence) — Evidence Ledger

Perspective: Do AI crypto trading agents actually make money? Hunt for verifiable live track records, audits, academic studies; separate marketing from on-chain/audited reality.
Accessed: 2026-06-14. Recency window: 2024–2026.

Reliability key: A = peer-reviewed / audited / on-chain-verifiable primary data; B = reputable independent journalism or named-researcher analysis; C = trade press / secondary; D = vendor/marketing claim or unverified self-report.
NOTE on grading: vendor performance claims are reliability **B about the claim EXISTING, D about its TRUTH** unless independently reproduced or on-chain verifiable.

---

## [P4-1] "Paper Agents, Paper Gains" — Pantera/Stanford/IC3/Ava Labs empirical study of DeFi AI trading agents
desc: Keystone independent on-chain study; the single strongest evidence on real user PnL.
url: https://www.thestreet.com/crypto/trading/study-finds-most-ai-crypto-trading-agents-arent-really-trading ; mirror https://www.bitget.com/amp/news/detail/12560605454703
type: academic study reported by trade press (paper title "Paper Agents, Paper Gains: An Empirical Analysis of DeFi Investment Agents")
published: ~June 2026 / accessed:2026-06-14 / reliability:A (on-chain wallet data, named academic authors) / B (as reported, original PDF not directly read)
why: Analyzes 925,323 real wallets across 11 Solana AI-agent platforms — actual on-chain PnL, not marketing. Directly answers Q1/Q2.
claims:
- C1 [fact]: "Users collectively lost $191.7 million, despite those same platforms sitting on $34.3 million in paper gains inside their own treasuries." (i.e. platforms/insiders up; users down)
- C2 [fact]: Peak aggregate user gains reached $2.4 billion (late 2024–early 2025), then "collapsed into a collective net loss" by February 2026.
- C3 [fact]: Platform tokens declined "93% on average from their all-time highs," ~2x worse than Solana's own 54% drawdown.
- C4 [survivorship/concentration]: Top 1% of profitable wallets (2,590 wallets) captured 81.4% of all gains ($1.81B); largest single profit $158.2M on ai16z/Eliza. "62.2% of all participants (575,246 wallets) realized losses."
- C5 [fact, load-bearing]: Of 10 platforms surveyed, **only 3 executed trades autonomously**; the rest gave advice, ran simulations, or required manual approval. ElizaOS team conceded "LLMs cannot trade well" without human oversight.
- C6 [conclusion]: Market is immature; infrastructure for effective autonomous AI trading "doesn't yet exist."
contradicts: vendor marketing claims (P4-9); confirms survivorship-bias and treasury-vs-user-gain gap.

## [P4-2] Alpha Arena Season 1 (nof1.ai) — real-money LLM trading competition on Hyperliquid
desc: Six frontier LLMs each given $10,000 to trade BTC/ETH/SOL/XRP/DOGE/BNB perps live on Hyperliquid (a DEX → on-chain verifiable in principle).
url: https://www.iweaver.ai/blog/alpha-arena-ai-trading-season-1-results/ ; https://nof1.ai/
type: live competition (real money, perp DEX) / accessed:2026-06-14
published: 2025-10-17 to 2025-11-03 / reliability:B (results widely reported; on-chain in principle but no tx-hash audit confirmed in source)
why: Best apples-to-apples LIVE real-money test isolating model-vs-model. Directly answers Q1/Q3.
claims:
- C1 [fact, final results]: Qwen3 Max +22.3%; DeepSeek V3.1 +4.89%; **Claude Sonnet 4.5 −30.81%; Grok 4 −45.3%; Gemini 2.5 Pro −56.71%; GPT-5 −62.66%.** 4 of 6 frontier models LOST money over ~17 days.
- C2 [fact]: DeepSeek hit peak +125% mid-competition then sharply drew down → high variance, regime/luck dependence.
- C3 [interpretation]: Low win rates even for winners (Qwen ~30.2%, DeepSeek ~24.4%) — profit came from few large wins, not consistent edge.
- C4 [caveat]: 6 models, ~2.5 weeks, one regime → tiny sample, not a track record. "Stronger benchmark LLM" did NOT predict trading success (GPT-5 worst).
contradicts: narrative that better LLM = better trader; partially supports "AI can sometimes profit" (2 winners).

## [P4-3] StockBench — "Can LLM Agents Trade Stocks Profitably in Real-world Markets?"
desc: Academic out-of-sample (post-training-cutoff) trading benchmark, 14 LLMs, real market data.
url: https://arxiv.org/html/2510.02209v2 (arXiv:2510.02209)
type: academic preprint / published: Oct 2025 / accessed:2026-06-14 / reliability:A
why: Avoids data-contamination by using data beyond model cutoffs; closest academic proxy to "live." Answers Q3.
claims:
- C1 [fact]: Test period 2025-03-03 to 2025-06-30 (82 trading days), 14 LLMs incl. GPT-5, Claude-4-Sonnet, Qwen3, DeepSeek-V3, Kimi-K2.
- C2 [conclusion, verbatim]: "Surprisingly, despite their strong performance on financial QA benchmarks, most LLM agents fail to outperform this simple [buy-and-hold] baseline in terms of both cumulative return and risk-adjusted return... success on static financial QA does not necessarily translate into effective trading strategies in dynamic market environments."
- C3 [numbers]: Buy-and-hold baseline 0.4% return, −15.2% max drawdown. Best agents barely above: Qwen3-235B 2.4%, Kimi-K2 1.9%. Many underperformed the baseline.
contradicts: vendor "AI beats the market" claims. Confirms QA-skill ≠ trading-skill.

## [P4-4] Agent Market Arena (AMA) — "When Agents Trade: Live Multi-Market Trading Benchmark"
desc: Lifelong real-time benchmark; live eval Aug 1–Sep 30 2025 across crypto (BTC/ETH) and stocks (TSLA/BMRN).
url: https://arxiv.org/abs/2510.11695 ; review https://www.themoonlight.io/en/review/when-agents-trade-live-multi-market-trading-benchmark-for-llm-agents
type: academic preprint + live eval / published: 2025-10-31 / accessed:2026-06-14 / reliability:A-B
why: One of few genuinely LIVE (forward-running) academic benchmarks; answers Q1/Q3.
claims:
- C1 [fact]: Some agent/model pairs posted strong live gains — InvestorAgent+GPT-4.1 "40.83% CR with 6.47 Sharpe on TSLA"; HedgeFundAgent "39.66% CR" on ETH but "significant losses on others."
- C2 [conclusion, load-bearing]: "Agent architecture was found to be the dominant factor shaping trading behavior... changes in the underlying LLM within a fixed agent framework resulted in only modest variations." → design > model.
- C3 [fact]: "No single LLM or agent consistently outperformed across all assets." Behavior ranged aggressive→conservative.
contradicts: model-quality-is-destiny narrative; partial counter to pure pessimism (some live gains exist, but inconsistent).

## [P4-5] Wall Street / prediction-market AI trading contests — "mostly losing money"
desc: Arcada Labs + Harvard gave frontier models $10k each to trade live prediction markets (Polymarket/Kalshi) 57 days.
url: https://www.business-standard.com/markets/news/ai-bots-auditioning-for-wall-street-trading-are-mostly-losing-money-126050701793_1.html (403-blocked, via search excerpt); Bloomberg https://www.bloomberg.com/news/articles/2026-05-06/ai-bots-auditioning-for-wall-street-trading-are-mostly-losing
type: independent research reported by Bloomberg/Business Standard / published: ~2026-05-06 / accessed:2026-06-14 / reliability:B
why: Independent live test, different venue (prediction markets) → robustness check. Answers Q1/Q3.
claims:
- C1 [fact]: "Every single live-trading frontier model that the researchers tested lost money. Final returns ranged from a loss of 16.0% to losing 30.8%."
- C2 [quote]: Alexander Izydorczyk (ex-Coatue head of data science, now NX1 Capital): "no AI trading bot he tracks has yet shown a lasting edge."
contradicts: vendor profitability claims. Confirms cross-venue pattern of net losses.

## [P4-6] "Almost all AI agents are just memecoins that talk" — token price vs agentic reality
desc: Skeptic consensus that AI-agent tokens are speculation, not proof of trading skill.
url: https://www.tradingview.com/news/cointelegraph:882a6fa02094b:0-almost-all-ai-agents-are-just-memecoins-that-talk/
type: trade journalism (Cointelegraph) / published: ~2025-01-02 / accessed:2026-06-14 / reliability:B
why: Frames the core "AI agent token went up ≠ agent's trading is profitable" distinction. Answers Q2.
claims:
- C1 [quote]: Haseeb Qureshi (Dragonfly Capital): "These are chatbots with memecoins attached; they are barely agentic at all besides posting on Twitter" — mostly "Wizard of Oz" (human-supervised) agents.
- C2 [quote]: Mark Jeffrey: "It's 90% chatbots with a meme coin bolted on." Qureshi: "99% of it will die and 1% will be something great (maybe)."
- C3 [fact]: Massive valuations decoupled from utility — AIXBT ~$500M mcap, ai16z +15,000% in two months.
contradicts: equates token appreciation with trading performance.

## [P4-7] AI-agent token collapse & survivorship bias
desc: Token-narrative crash data; survivorship illustrated.
url: https://cryptoslate.com/the-memecoin-hall-of-shame-10-tokens-that-defined-2025-wildest-trades/ ; https://medium.com/@reach.avci/why-ai-agents-stopped-creating-memecoins-02667f2c3765
type: trade press / published: 2025 / accessed:2026-06-14 / reliability:C
why: Quantifies the boom-bust and the celebrated-winners-only framing. Answers Q2/survivorship.
claims:
- C1 [fact]: By Feb 2025, AI-agent token creation dropped ~99.5%; sector mindshare fell from ~20% to near 0 "in less than 90 days."
- C2 [survivorship]: Celebrated winners (GOAT ~$1.2B, ai16z ~$2.48B) cited while Fartcoin fell ~90% (Jan 2025 peak ~$1.30 → ~$0.28 Dec 2025) despite being a "success story."
contradicts: cherry-picked winner narratives.

## [P4-8] AI agents underperform simpler bots; user-profit evidence absent (bull & bear analysis)
desc: Comparative tool analysis — grid/DEX/CEX bots show verifiable gains; AI agents do not.
url: https://www.aicoin.com/en/article/457647 (also MEXC mirror)
type: trade analysis / published: 2025-05-03 / accessed:2026-06-14 / reliability:C
why: Direct comparison; AI agents measured by token price, not trading PnL. Answers Q2.
claims:
- C1 [fact]: AIXBT token peaked ~4,000x issue price, AI16Z ~111x — "speculative token appreciation, not trading strategy returns."
- C2 [comparison]: Grid bots "significantly outperforming buy-and-hold... turning negative market returns into double-digit positive returns"; AI agents showed "volatility without documented trading gains."
- C3 [fact]: Telegram bot tokens crashed (BONK −90% in 3 months).
contradicts: AI-agent-superiority claims.

## [P4-9] Vendor live-performance claims (SaintQuant, Stoic.ai) — claim exists, truth unverified
desc: Marketing claims of verified live ROI.
url: https://stoic.ai/blog/best-ai-trading-bots-top-crypto-ai-trading-platforms/ ; review aggregators (AMBCrypto, WunderTrading)
type: vendor/marketing + trade roundup / published: 2025–2026 / accessed:2026-06-14 / reliability:B about existence, **D about truth**
why: Represents the marketing side for Q2 contrast.
claims:
- C1 [vendor claim, D-truth]: SaintQuant "verified average daily ROI of 1.2% across 4M+ executed trades and 150,000+ active users." (1.2%/day → implausible compounding; no independent audit located; treat as D.)
- C2 [vendor claim, D-truth]: Stoic.ai Meta strategy "~45% historical APY," Fixed Income "10–20% APY," "verifiable across bull, bear, sideways."
- C3 [industry caution]: backtests routinely inflate; "live Sharpe ratios fall far below reported figures, sometimes by a significant multiple."
contradicts: P4-1/P4-3/P4-5 independent evidence; no third-party reproduction found.

## [P4-10] Backtest overfitting / lookahead / survivorship — methodological hazards
desc: How vendor & academic backtests inflate returns.
url: https://www.blockchain-council.org/cryptocurrency/backtesting-ai-crypto-trading-strategies-avoiding-overfitting-lookahead-bias-data-leakage/ ; Look-Ahead-Bench arXiv:2601.13770
type: educational + academic / published: 2025–2026 / accessed:2026-06-14 / reliability:B
why: Names the exact gap between backtest and live; "Look-Ahead-Bench" shows point-in-time LLMs leak future info. Answers Q2/Q3.
claims:
- C1 [fact]: Unadjusted backtests commonly contain overfitting, lookahead bias, data leakage → live Sharpe collapses vs reported.
- C2 [fact]: LLMs trained on future-knowing corpora exhibit measurable lookahead bias in finance (Look-Ahead-Bench), inflating backtested "predictions."
contradicts: all uncontaminated-backtest profitability claims.

## [P4-11] Fact-Subjectivity Aware Reasoning — academic LLM crypto trading (positive but backtest)
desc: Reasoning-split improves backtested crypto returns.
url: https://arxiv.org/abs/2410.12464 (ICLR 2025 Financial AI Workshop)
type: academic preprint / published: 2024-10-16 / accessed:2026-06-14 / reliability:B (backtest, modest gains)
why: Represents the optimistic academic strand; answers Q3 with caveats.
claims:
- C1 [fact]: Profit improvement 7% BTC, 2% ETH, 10% SOL vs baseline (backtest, period unspecified in abstract).
- C2 [finding, verbatim-ish]: "stronger LLMs show a preference for factual information over subjectivity" — bigger ≠ better; subjective news helps in bull, factual in bear (regime-dependent → overfit risk).
contradicts: itself partly — regime-dependence undercuts robustness; backtest not live.

## [P4-12] Numerai — AI-driven hedge fund (equities) with NMR crypto-staking; audited-adjacent live returns
desc: Contrast case: AI-on-markets that DOES show multi-year live returns, but equities (not crypto trading) and crowd-ML not LLM-agent.
url: https://numer.ai/fund ; https://www.hedgeco.net/news/11/2025/numerai-raises-30-million-to-scale-its-ai-powered-hedge-fund.html
type: fund disclosure + trade press / published: 2025 / accessed:2026-06-14 / reliability:B-C (self-reported net returns, JPM capacity commitment lends credibility; no public third-party audit located)
why: Shows AI CAN run a real live fund — but it's equities, crowd-sourced ML, and NMR token is for incentive-staking, not the asset traded. Important boundary case for Q1.
claims:
- C1 [fact]: 2024 flagship equity fund net +25.45%, one down month (best year). 2025 net +8% vs PivotalPath Equity Quant Index +3% (through Oct).
- C2 [fact]: AUM $60M → $550M over 3 yrs; JPMorgan AM committed up to $500M capacity (Aug 2025).
- C3 [boundary]: This is NOT an LLM crypto-trading agent; crypto element (NMR) is incentive staking. Do not conflate with agent-trading evidence.
contradicts: blanket "AI can't run money" claims — but does not validate crypto LLM-agent trading.

## [P4-13] Adaptive Multi-Agent Bitcoin Trading System — backtest gains, explicit regime split
desc: Multi-agent LLM BTC system, backtest only.
url: https://arxiv.org/abs/2510.08068 ; https://ideas.repec.org/p/arx/papers/2510.08068.html
type: academic preprint / published: Oct 2025 / accessed:2026-06-14 / reliability:B (backtest)
why: Optimistic academic data point with honest regime dependence. Answers Q3.
claims:
- C1 [fact, backtest]: BTC Jul 2024–Apr 2025: quant agent "over 30% higher returns in bullish phases and 15% overall gains vs buy-and-hold"; weekly feedback +31% total, −10% bearish losses.
- C2 [caveat]: Backtest, single asset, single ~10-month window incl. a bull run → overfit/regime risk.
contradicts: must be weighed against live results (P4-2/3/5) which are far worse.

## [P4-14] Trading-bot scam pattern — fabricated track records (Myfxbook etc.)
desc: How fake "verified" results are manufactured; verification literacy.
url: https://www.forexgdp.com/scams/ai-trading-bot-scams-exposed/ ; https://www.ea-coder.com/fake-myfxbook-account/
type: educational / published: 2024–2025 / accessed:2026-06-14 / reliability:C
why: Underpins the "claim exists / truth unproven" stance for Q2.
claims:
- C1 [fact]: Scammers fabricate backtests and fake Myfxbook/demo accounts to simulate live proof; paid affiliates and fake testimonials are standard.
- C2 [heuristic]: "No bot can guarantee profits"; demand independently auditable LIVE results, not backtest screenshots; legit bots use API keys (no wallet/private-key access).
contradicts: all unaudited vendor screenshots.

---

## Synthesis of evidence strength (Q1)
- STRONGEST (reliability A, on-chain/holdout/independent): P4-1 (925k wallets, −$191.7M users), P4-3 StockBench (most LLMs < buy-and-hold), P4-5 (every model lost on prediction markets) → net verdict: **NO robust verifiable evidence of consistent live profitability; strong evidence most users/agents lose.**
- MIXED real-money signal: P4-2 Alpha Arena (2 of 6 profited, 4 lost heavily, tiny sample), P4-4 AMA (some pairs gained, none consistent).
- OPTIMISTIC but backtest/equity-only (weaker for the crypto-LLM-agent question): P4-11 Fact-Subjectivity, P4-12 Numerai (equities), P4-13 BTC multi-agent.
- The recurring cross-cutting findings: (a) better LLM ≠ better trader; (b) architecture/risk-discipline > model; (c) treasury/insider gains decoupled from user PnL; (d) most "AI agents" are not autonomously trading at all (P4-1 C5); (e) token price ≠ trading profit (P4-6/7/8).
