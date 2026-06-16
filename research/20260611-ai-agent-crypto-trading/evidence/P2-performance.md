# Evidence Ledger — P2 performance (KQ3)

## [P2-1] Protos — Alpha Arena Season 1 final results ("LLMs can't trade crypto")
- url: https://protos.com/llm-crypto-trading-contest-finds-llms-cant-trade-crypto/
- type: news
- published: 2025-11 (contest ended 2025-11-04)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: independent crypto-news outlet reporting final, on-chain-verifiable numbers; critical (not promotional) framing
- claims:
  - C1: Alpha Arena Season 1 ended 2025-11-04 after ~17 days (started 2025-10-18); 6 LLMs each traded $10,000 real money in crypto perps on Hyperliquid, no human intervention.
  - C2: 4 of 6 models lost money. (verbatim: "OpenAI's ChatGPT lost $6,267 (63% loss)... Google's Gemini lost $5,671, X's Grok lost $4,531, Anthropic's Claude Sonnet lost $3,081")
  - C3: Only 2 profited. (verbatim: "DeepSeek gained $489" and "Alibaba's QWEN3 MAX gained $2,232")
  - C4: Win rates across all models were 25–30%; Gemini made 238 trades vs Claude's 38; QWEN3 MAX paid $1,654 in fees, Gemini $1,331.
  - C5: Fees dominated PnL. (verbatim nof1: "PnL was dominated by trading costs in early runs as agents over-traded")
  - C6: Creator Jay Azhang admitted intentional difficulty. (verbatim: "LLMs don't really handle numerical time series data very well, but that's all the context we gave them")
- notes: aggregate of 6 accounts = net loss ≈ -$16,829 on $60,000 (~-28%) in ~2.5 weeks, fees included (live trading)

## [P2-2] Datawallet — Alpha Arena (nof1) explainer + Oct-31 leaderboard snapshot
- url: https://www.datawallet.com/crypto/alpha-arena-nof1-ai-explained
- type: blog
- published: 2025-10/11 (snapshot dated 2025-10-31)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: secondary explainer, but mirrors the public nof1 leaderboard; numbers consistent with other outlets
- claims:
  - C1: Methodology — $10,000 per model, "trades executed live on Hyperliquid perps", models: DeepSeek Chat V3.1, Qwen3 Max, Claude Sonnet 4.5, Grok 4, Gemini 2.5 Pro, GPT-5; ended 2025-11-03/04.
  - C2: Mid-run snapshot (2025-10-31): DeepSeek $14,764 (+48%, fees $568), Qwen3 Max $13,121 (+31%, fees $1,565), Claude $8,835 (−12%), Grok $6,119 (−39%), Gemini $3,307 (−67%), GPT-5 $2,473 (−75%).
- notes: comparing C2 to P2-1 finals shows extreme path volatility — DeepSeek went from +48% (Oct 31) to +4.9% at close 4 days later; leaderboard rank was highly unstable

## [P2-3] iWeaver — Alpha Arena Season 1 final results + analysis
- url: https://www.iweaver.ai/blog/alpha-arena-ai-trading-season-1-results/
- type: blog
- published: 2025-11
- accessed: 2026-06-11
- reliability: C
- why-this-tier: AI-vendor blog (COI: sells AI tools) but final per-model percentages match Protos/PANews
- claims:
  - C1: Final returns (2025-10-18 → 11-04, $10k each, live, fees incl.): Qwen3 Max "+22.3% return (~43 trades; win rate ~30.2%)"; DeepSeek "+4.89% return (~41 trades; win rate ~24.4%)"; Claude Sonnet 4.5 −30.81%; Grok 4 −45.3%; Gemini 2.5 Pro −56.71%; GPT-5 −62.66%.
  - C2: Gemini traded 238 times (~13/day) with transaction costs "~$1,331 — over 13% of starting capital".
  - C3: Interpretation: "strategy execution discipline, risk-control and exposure management matter more than raw prediction accuracy"; benchmark-strong reasoners (GPT-5, Grok 4) lost most.
- notes: 17-day, $10k sample — far too short/small for statistical significance; even nof1 said S1 was exploratory

## [P2-4] OneDayAdvisor — Alpha Arena Season 1.5 review (US stocks)
- url: https://www.onedayadvisor.com/2025/12/nof1ai-alpha-arena-review-season-15.html (see also https://www.onedayadvisor.com/2026/01/AI-stock-trading.html)
- type: blog
- published: 2025-12 / 2026-01
- accessed: 2026-06-11
- reliability: C
- why-this-tier: retail-investor blog tracking the public nof1 leaderboard; corroborated by Manifold market resolution ("DeepSeek V3.2 wins Alpha Arena Season 1.5" resolved NO/Grok)
- claims:
  - C1: Season 1.5 (launched Nov 2025, ended 2025-12-03): moved to US stocks (TSLA, NVDA, MSFT, AMZN, GOOGL, PLTR, Nasdaq-linked), total capital expanded to ~$320,000, added Kimi K2 and a "Mystery Model".
  - C2: Winner: "Mystery Model" (later revealed as xAI Grok 4.20) — +12.11% aggregate return in 2 weeks, ~$4,844 profit; the ONLY model to finish profitable.
  - C3: Reported laggards: GPT-5.1 −3.40%, Gemini 3 Pro −5.70%, Claude Sonnet −14.30% (per aggregated season-1.5 recaps).
  - C4: Season 1.5 was stocks, not crypto — crypto live evidence remains only Season 1.
- contradicts: P2-3 C3 partially — Chinese-model superiority from S1 did not persist in S1.5 (Grok flipped from −45% to winner), suggesting S1 rankings were noise, not skill
- notes: per-model finals for all S1.5 contenders are less consistently reported across sources; treat exact minor placements as uncertain

## [P2-5] Phemex News / Ventureburn — nof1 $15M raise and Season 2 plans
- url: https://phemex.com/news/article/nof1s-alpha-arena-tests-ai-models-in-live-trading-with-sui-group-and-karatage-support-81921 ; https://ventureburn.com/nof1-raises-15m-to-expand-ai-trading-platform/
- type: news
- published: 2025-11/12
- accessed: 2026-06-11
- reliability: C
- why-this-tier: trade-press coverage of funding/roadmap; forward-looking vendor statements
- claims:
  - C1: Nof1 raised $15M to expand Alpha Arena; Season 2 to equip models with "advanced reasoning, multi-step execution, and real-time web search" to try to "finally eclipse human and algorithmic benchmarks" — i.e., S1/S1.5 models had NOT beaten benchmarks.
  - C2: After Season 2, nof1 plans a consumer product ("coding agents for markets").
- notes: as of 2026-06-11 I could not retrieve verified final Season 2 results (nof1.ai returned HTTP 429; secondary coverage of a concluded S2 not found) — open question; any S2 numbers in the report must come from nof1.ai directly

## [P2-6] TradingAgents — multi-agent LLM trading framework (arXiv 2412.20138)
- url: https://arxiv.org/abs/2412.20138
- type: paper (preprint, UCLA/MIT)
- published: 2024-12 (v6/v7 revisions into 2025)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: widely-cited preprint; self-reported backtest, no peer-reviewed venue at logging time, no live deployment
- claims:
  - C1: 7-role LLM agent "trading firm" achieved ≥23.21% cumulative return (~24.90% annualized) on 3 tech stocks over a ~3-month backtest, beating rule-based baselines by ≥6.1%.
  - C2: Reported Sharpe ratios 5.60–8.21 are anomalously high; window is one quiet quarter; each decision uses ~11 LLM calls + 20+ tool calls (cost not netted out).
  - C3: BACKTEST ONLY — never deployed live; stocks, not crypto.
- contradicts: P2-8 C2 (FINSABER finds such gains vanish under bias-controlled long-horizon evaluation)
- notes: this is the paper most often cited as "proof" LLM agents work; treat as in-sample evidence only

## [P2-7] FinMem — LLM trading agent with layered memory (arXiv 2311.13743)
- url: https://arxiv.org/abs/2311.13743
- type: paper (preprint, ICLR-workshop)
- published: 2023-11 (stale — verify)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: workshop preprint; self-reported backtest on a handful of tickers
- claims:
  - C1: On TSLA backtest, FinMem reports cumulative return 61.7758% and Sharpe 2.6789 vs Buy&Hold −18.63%, FinGPT −7.46%, and RL baselines (A2C/PPO/DQN) — i.e., FinGPT itself LOST money in this comparison window.
  - C2: BACKTEST ONLY, cherry-picked single-ticker windows (TSLA/NFLX/AMZN/MSFT, Oct 2022–Apr 2023).
- contradicts: P2-8 C2/C3 (same agent shows Sharpe −0.228 under bias-mitigated evaluation)
- notes: stale — predates recency window; included because it is the canonical "LLM agent beats market" claim that later papers demolish

## [P2-8] FINSABER — "Can LLM-based Financial Investing Strategies Outperform the Market in Long Run?" (KDD 2026)
- url: https://arxiv.org/html/2505.07078v5
- type: paper (peer-reviewed, 32nd ACM SIGKDD 2026)
- published: 2025-05 (v5 2026; KDD 2026 acceptance)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: peer-reviewed at a top venue; 20-year (2004–2024), 63–100+ symbol bias-controlled re-evaluation incl. delisted stocks
- claims:
  - C1: Identifies three systematic biases in prior LLM-trading papers: survivorship bias (testing only surviving winners like TSLA), look-ahead bias, data-snooping bias.
  - C2: Under bias-mitigated evaluation (volatility-effect selection, 63 symbols): Buy&Hold Sharpe 0.703 vs FinMem −0.228 and FinAgent 0.241. (verbatim: "traditional methods dominate even more clearly")
  - C3: (verbatim: "LLM-derived alpha is likely a methodological artefact of narrow, biased evaluations") and "neither LLM agent generates statistically significant alpha" (all alpha p-values > 0.34); B&H vs FinMem paired t-test p = 3.0e-6.
  - C4: Regime failure: bull markets — FinMem Sharpe −0.19, FinAgent 0.12 vs B&H 0.61 ("excessive conservatism"); bear markets — FinMem −0.97, FinAgent −0.38 vs B&H −0.28 ("overly aggressive").
  - C5: (verbatim: "Model complexity does not equate to market competence") — larger models underperform ARIMA on risk-adjusted metrics.
- contradicts: P2-6 C1, P2-7 C1
- notes: strongest single piece of evidence in this perspective; stocks-focused but the methodology critique transfers directly to crypto backtests

## [P2-9] Profit Mirage — information leakage in LLM financial agents (arXiv 2510.07920)
- url: https://arxiv.org/abs/2510.07920
- type: paper (preprint)
- published: 2025-10-09
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint, but directly tests the leakage hypothesis across frameworks
- claims:
  - C1: (verbatim: "dazzling back-tested returns evaporate once the model's knowledge window ends, because of the inherent information leakage in LLMs") — i.e., LLM agents "predict" periods inside their pretraining window by memory, not skill.
  - C2: Proposes FinLake-Bench (leakage-robust benchmark) and FactFin (counterfactual perturbations so agents "learn causal drivers instead of memorized outcomes").
- notes: search-level summaries report ~50% out-of-sample performance drop for the best agent; exact figure not verified from full text — use the verbatim abstract claim only

## [P2-10] Agentic Trading survey — evidence audit of LLM trading agents (arXiv 2605.19337)
- url: https://arxiv.org/html/2605.19337v1
- type: paper (preprint survey, Shenzhen Univ.)
- published: 2026-05-19
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint, but it is a systematic audit with explicit coding criteria; most recent field-wide snapshot (3 weeks old)
- claims:
  - C1: Of 77 included studies only 19 meet the minimal evidence bar (action output + closed-loop eval); all 19 are backtests/simulations — NO live-trading results in the academic literature.
  - C2: (verbatim: "the current primary subset is not yet protocol-comparable: 2/19 studies report extractable split protocols, 1/19 report explicit cost models") — transaction costs almost never modeled.
  - C3: Reproducibility crisis: 15/19 coded non-reproducible (R0); 0/19 reach top reproducibility tier; 1/19 documents survivorship handling.
  - C4: "Oracle Fallacy": agent memory retrieves past episodes containing post-hoc narratives (e.g. "this trade failed due to news X released tomorrow") — a leakage channel unique to agentic memory; proposes "Outcome Embargo".
- notes: as of 2026-05, academia has effectively zero verified live-profitability evidence; Alpha Arena (industry) is the only sizable real-money public test

## [P2-11] BlindTrade — "Can Blindfolded LLMs Still Trade?" (arXiv 2603.17692)
- url: https://arxiv.org/html/2603.17692v1
- type: paper (preprint; Korea Univ. / Mirae Asset Securities)
- published: 2026-03-18
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint; but uses anonymization + negative controls, the cleanest anti-leakage design seen
- claims:
  - C1: Anonymizes tickers ("AAPL"→"STOCK_0026") to block memorization; shuffle control: "RankIC decreased from 0.015 to 0.0004, becoming completely random" — residual signal is structural, not memorized.
  - C2: Backtest Jan–Aug 2025 (145 trading days): Sharpe 1.40±0.22, cumulative 32.22%±5.21% vs SPY Sharpe 0.64 / 8.52%.
  - C3: Regime-dependent: 2024 bull — Sharpe 0.34 vs SPY 1.70 (underperforms); 2025 volatile — 1.02 vs 0.54.
  - C4: Ablation: removing LLM features costs only −0.26 Sharpe (1.40→1.14); removing graph structure costs −0.78 — most of the edge is NOT the LLM.
- notes: nuanced counterpoint — a small genuine LLM contribution may exist after de-leakage, but it is modest, regime-dependent, backtest-only, equities

## [P2-12] Agent Market Arena — live multi-market LLM trading benchmark (arXiv 2510.11695)
- url: https://arxiv.org/abs/2510.11695
- type: paper (preprint, large multi-institution team)
- published: 2025-10-13 (rev. 2025-10-30)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint describing a live benchmark infrastructure; profitability numbers not in abstract
- claims:
  - C1: AMA is "the first lifelong, real-time benchmark for evaluating LLM-based trading agents" across crypto AND stock markets with verified trading data.
  - C2: Key finding: "agent frameworks display markedly distinct behavioral patterns... whereas model backbones contribute less to outcome variation" — scaffold/architecture matters more than which LLM.
- notes: consistent with Alpha Arena S1→S1.5 rank instability (P2-4): backbone identity is weak signal

## [P2-13] PolyBench — LLMs on live prediction markets (arXiv 2604.14199)
- url: https://arxiv.org/html/2604.14199v1
- type: paper (preprint)
- published: 2026 (data 2026-02-06 → 02-12)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint; live (Polymarket-style) but very short window
- claims:
  - C1: 7 SOTA LLMs, 36,165 live predictions (2026-02-06–12): only 2/7 achieved positive returns (MiMo-V2-Flash +17.6% CWR, Gemini-3-Flash +6.2%); the other 5 lost money.
- notes: prediction markets, not crypto perps, but same pattern — most models unprofitable live, winners not the "smartest" benchmark models

## [P2-14] Chague, De-Losso & Giovannetti — Brazilian futures day traders
- url: https://www.scribd.com/document/486266428/Chague-Losso-Giovannetti-47WP ("Day Trading for a Living?", SSRN/FGV working paper)
- type: paper (academic, comprehensive exchange dataset)
- published: 2019/2020 (data 2013–2015) — stale, verify
- accessed: 2026-06-11
- reliability: A
- why-this-tier: census-level dataset of ALL individuals who began day trading Brazilian equity-index futures; canonical study
- claims:
  - C1: Of individuals who persisted >300 trading days, 97% lost money; only 1.1% earned more than Brazilian minimum wage — with high risk/volatility.
  - C2: No evidence of learning — traders did not improve with experience.
- notes: stale and not crypto/bot-specific, but the best base rate available for active retail derivatives trading; crypto perps are a comparable instrument class

## [P2-15] Barber, Lee, Liu & Odean — Taiwan day-trader profitability
- url: https://www.researchgate.net/publication/228289199_The_Profitability_of_Day_Traders (Taiwan Stock Exchange complete data, ~15 years)
- type: paper (academic)
- published: 2004–2014 line of studies — stale, verify
- accessed: 2026-06-11
- reliability: A
- why-this-tier: complete-market regulatory dataset, peer-reviewed authors (Barber/Odean)
- claims:
  - C1: Less than 1% of day traders predictably and reliably earn positive abnormal returns net of fees.
- notes: stale; base-rate evidence, not bot-specific

## [P2-16] ESMA — CFD retail-account loss disclosure
- url: https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors
- type: data (regulator)
- published: 2018-03 — stale, verify
- accessed: 2026-06-11
- reliability: A
- why-this-tier: EU regulator aggregating national-authority analyses
- claims:
  - C1: NCA analyses found 74–89% of retail CFD accounts lose money; average losses €1,600–€29,000 per client. This range is the basis of the standardized risk warning still shown by leveraged-trading brokers (incl. many crypto-CFD providers) in 2025–26.
- notes: leveraged retail trading base rate; crypto perp retail traders face similar or worse cost structures

## [P2-17] Vendor/affiliate claims about crypto-bot profitability (Altrady, Coincub, etc.)
- url: https://www.altrady.com/blog/crypto-bots/are-ai-crypto-trading-bots-profitable-2026 ; https://coincub.com/are-crypto-trading-bots-worth-it-2025/
- type: vendor/blog
- published: 2025–2026
- accessed: 2026-06-11
- reliability: B for existence of the claims, D for their truth
- why-this-tier: bot vendors/affiliates with direct COI; no auditable underlying data
- claims:
  - C1: Typical marketing-adjacent claims: "about 60% of retail algorithmic traders show positive annual returns", "bots outperformed manual trading by 15–25% in volatile markets" — no methodology, period, or fee disclosure given.
  - C2: Even these sources concede: "less than 1% of all day traders, whether automated or manual, consistently profit net of all fees" and that selection bias dominates the public record (losers go silent, winners post screenshots).
- contradicts: P2-14 C1 (the "60% profitable" claim is irreconcilable with census-level exchange data)
- notes: log kept mainly to document the claim landscape; no exchange has published audited per-user bot profitability data as of 2026-06

## [P2-18] PANews — Alpha Arena Season 1 conclusion wire
- url: https://www.panewslab.com/en/articles/f8d31740-8128-4bb8-bf9d-b47944ad4e3d
- type: news
- published: 2025-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: crypto trade press, numbers consistent with P2-1/P2-3
- claims:
  - C1: Season 1 concluded 2025-11-03/04; Qwen3 Max won with ~22% (~$12,287 final equity); DeepSeek second ~+4–5%; GPT-5 lost >60% of starting capital.
- notes: corroborates P2-1 and P2-3
