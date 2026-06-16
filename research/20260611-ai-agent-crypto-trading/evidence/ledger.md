# Consolidated Evidence Ledger — S1..Sn

(order: P1→P2→P3→P4→SKEPTIC; `was:` keeps the local ID)

## [S1] GitHub API repo metadata — open-source trading bot / agent repos
- was: P1-1
- url: https://api.github.com/repos/freqtrade/freqtrade (and sibling repos, see claims)
- type: data
- published: live API, snapshot 2026-06-11
- accessed: 2026-06-11
- reliability: A
- why-this-tier: primary machine-readable data from GitHub API, directly queried
- claims:
  - C1: freqtrade/freqtrade — 51,342 stars, 10,698 forks, last push 2026-06-11, 32 open issues. Desc: "Free, open source crypto trading bot".
  - C2: hummingbot/hummingbot — 18,857 stars, last push 2026-06-10. Desc: "high-frequency crypto trading bots".
  - C3: jesse-ai/jesse — 8,011 stars, last push 2026-06-08.
  - C4: Drakkar-Software/OctoBot — 6,053 stars, last push 2026-06-11. Desc: "automate AI, Grid, DCA and TradingView strategies on Binance, [Hyperliquid and 15+ exchanges]".
  - C5: elizaOS/eliza — 18,556 stars, last push 2026-06-11. Desc: "Open source agentic operating system".
  - C6: TauricResearch/TradingAgents — 85,137 stars, 16,463 forks, last push 2026-06-01, 352 open issues.
  - C7: AI4Finance-Foundation/FinRL — 15,393 stars, last push 2026-05-25. AI4Finance-Foundation/FinGPT — 20,467 stars, last push 2026-06-01.
  - C8: coinbase/agentkit — 1,246 stars, 738 forks, last push 2026-06-10, 204 open issues. Desc: "Every AI Agent deserves a wallet."
  - C9: krakenfx/kraken-cli — 627 stars, created 2026-03-06, last push 2026-04-20. Desc: "The first AI-native CLI for trading crypto, stocks, forex, and derivatives."
  - C10: okx/agent-trade-kit — 327 stars, created 2026-03-03, last push 2026-06-11. Desc: "OKX trading MCP server — connect AI agents to spot, swap, futures, options & grid bots via the Model Context Protocol." okx/agent-skills — 137 stars, created 2026-03-06, last push 2026-06-11.
  - C11: hummingbot/condor — 110 stars, last push 2026-06-10. Desc: "An open source harness for creating and managing AI trading agents".
  - C12: game-by-virtuals/game-node (Virtuals GAME SDK) — 93 stars, created 2025-01-09, last push 2026-03-06 (≈3 months stale as of 2026-06-11).
- notes: all numbers are point-in-time 2026-06-11; stars ≠ usage but pushed_at is a hard maintenance signal. Virtuals GAME node SDK shows weakest maintenance of the set.


## [S2] Agentic Trading: When LLM Agents Meet Financial Markets (survey)
- was: P1-2
- url: https://arxiv.org/html/2605.19337v1
- type: paper
- published: 2026-05-19 (arXiv preprint v1; screening window 2022-01-01–2026-03-09)
- accessed: 2026-06-11
- reliability: A (for taxonomy/audit findings; preprint, not yet peer-reviewed — borderline A/C, treated A for its systematic audit method)
- why-this-tier: systematic survey of 77 studies with explicit inclusion criteria; primary source for the field taxonomy
- claims:
  - C1: LLM trading agents differ from rule-based systems via an explicit perceive–remember–reason–act–learn loop (verbatim: "LLM-based trading agents often implement an explicit loop—perceiving market information, storing experiences, reasoning about decisions, executing trades, and learning from outcomes.")
  - C2: Reference pipeline = Perception (text/time-series/multimodal) → Memory (working/episodic/semantic) → Reasoning (reactive/reflective/strategic) → Action/Execution (order mapping, cost modeling, latency) → Feedback, with a risk/compliance constraint layer.
  - C3: LLM-generated rationales are not guaranteed faithful (verbatim: "such text is not guaranteed to be faithful to the true internal decision process.")
  - C4: Of 77 surveyed studies only 19 had real action output + closed-loop evaluation; "only 2/19 studies report extractable time-consistent split protocols, 1/19 reports an explicit transaction-cost model...0/19 reach R3 reproducibility."
  - C5: Named systems: FinAgent (2024), TradingAgents (2024), AlphaAgent (2025), FinMem (2023), FinCon (2024), CryptoTrade (2024), RAPTOR (2025).
- notes: C4 is key counter-evidence for P2/SKEPTIC — academic LLM-trading results are largely irreproducible.


## [S3] TradingAgents repo (TauricResearch)
- was: P1-3
- url: https://github.com/TauricResearch/TradingAgents
- type: code
- published: repo active; v0.2.5 released 2026-05-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official README, primary for own design; no third-party validation of trading performance
- claims:
  - C1: "a multi-agent trading framework that mirrors the dynamics of real-world trading firms" — teams: Analyst (fundamental/sentiment/news/technical), Researcher (bull vs bear structured debate), Trader, Risk Management & Portfolio Manager with final approval authority.
  - C2: Built with LangGraph ("built with LangGraph to ensure flexibility and modularity"); supports OpenAI, Anthropic, Google, xAI, DeepSeek, Qwen, GLM, MiniMax, OpenRouter, Azure, Ollama.
  - C3: Covers "any market Yahoo Finance covers" incl. "Crypto: BTC-USD, ETH-USD" — i.e., decision/analysis framework, not an exchange-connected execution bot.
  - C4: Disclaimer: "designed for research purposes... not intended as financial, investment, or trading advice."
- notes: 85k stars (P1-1 C6) make it the most-starred LLM trading project, but it outputs decisions, not orders — no live CEX execution layer.


## [S4] FreqAI documentation (Freqtrade)
- was: P1-4
- url: https://www.freqtrade.io/en/stable/freqai/
- type: docs
- published: undated (stable docs, current as of access)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official project docs, primary for own functionality
- claims:
  - C1: FreqAI = "a software designed to automate a variety of tasks associated with training a predictive machine learning model to generate market forecasts given a set of input signals."
  - C2: Classical ML, not LLM: regressors/classifiers/CNN (LightGBM, XGBoost, CatBoost, PyTorch) plus reinforcement learning; "self-adaptive retraining" with models "consistently retrained, with a predetermined frequency, to adapt to market conditions."
  - C3: Supports 10k+ engineered features and retraining on a separate thread/GPU concurrent with live trading.
- notes: anchors the contrast: the biggest open-source "AI" crypto bot uses predictive ML inside a rule-based strategy shell, not an LLM agent loop.


## [S5] Coinbase AgentKit repo
- was: P1-5
- url: https://github.com/coinbase/agentkit
- type: code
- published: active; nightly builds daily
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official Coinbase repo, primary for own capabilities
- claims:
  - C1: "AgentKit is Coinbase Developer Platform's toolkit for giving AI agents a crypto wallet and onchain interactions"; "framework-agnostic" and "wallet-agnostic" (CDP wallet, Privy, Viem).
  - C2: Integrates with LangChain, ElizaOS, Vercel AI SDK, MCP, OpenAI Agents SDK, Strands; 50+ actions (TypeScript) / 30+ (Python) incl. transfers, swaps, trading.
  - C3: Maintenance: ~517 commits, 80 open issues, nightly builds; TS+Python codebase.
- notes: onchain wallet/action layer for agents — it executes, it does not generate signals.


## [S6] elizaOS/eliza repo
- was: P1-6
- url: https://github.com/elizaOS/eliza
- type: code
- published: v2.0.3 released 2026-05-20
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official README/docs, primary for own architecture
- claims:
  - C1: "an open-source framework for building autonomous AI agents"; core runtime `@elizaos/core` with "the agent loop, the plugin model (actions, providers, services)".
  - C2: Trading via plugins/examples: `trader`, `polymarket`, `lp-manager`, `HyperliquidBench`; on-chain benchmarks/examples for Solana and EVM.
  - C3: Active: v2.0.3 (2026-05-20), 31,355 commits, 297 releases.
- notes: README no longer mentions ai16z branding (rebranded from the ai16z org during 2025); trading is a plugin use-case, not the core product. Token-side history → P4.


## [S7] Hummingbot blog — "Introducing Condor: The Open Source Harness for Trading Agents"
- was: P1-7
- url: https://hummingbot.org/blog/introducing-condor-the-open-source-harness-for-trading-agents/
- type: blog (vendor/official project)
- published: 2026-04-21
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official project engineering writeup; design claims primary, benefit claims self-interested
- claims:
  - C1: Condor = "an open source harness that connects LLMs to the Hummingbot trading infrastructure" — natural-language control of bots/agents across "50+ exchanges and blockchains".
  - C2: Two-layer architecture: probabilistic LLM layer "interprets market conditions, reasons about strategy, decides what to do"; deterministic Hummingbot API layer "converts decisions into orders with reliability and auditability". Rationale: "LLMs and trade execution have fundamentally different requirements."
  - C3: LLM connects via MCP tools; hard risk limits (max position size, daily loss, max drawdown) — "limits are guardrails the agent cannot exceed... can only be modified by the user, never by the agent."
- notes: clearest practitioner statement of the 2026 consensus architecture (LLM = reasoning, deterministic code = execution + risk caps).


## [S8] Kraken blog — "Announcing the Kraken CLI: the best crypto trading tool built for AI agents"
- was: P1-8
- url: https://blog.kraken.com/news/industry-news/announcing-the-kraken-cli
- type: vendor blog
- published: 2026-03-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official exchange announcement; primary for product facts, promotional in framing
- claims:
  - C1: Kraken CLI = "an open-source, single-binary execution engine... gives AI agents and developers direct, native access to crypto markets" — 134 commands: spot, futures, staking, subaccounts, WebSocket streaming.
  - C2: "native support for the Model Context Protocol (MCP)"; "the first crypto exchange CLI natively compatible with agentic coding tools like Claude Code, Codex, and Cursor"; NDJSON machine-readable output; built-in "local paper trading engine."
  - C3: Framing: "the next evolution of financial infrastructure... will be driven by autonomous AI agents."
- contradicts: a web-search aggregate claimed Kraken CLI launched "November 2025"; the blog date (2026-03-11) and repo creation date (2026-03-06, P1-1 C9) show March 2026 is correct.
- notes: exchanges (Kraken Mar 2026, OKX Mar 2026 per P1-1 C10, Binance agent skills per C-tier reports) shipping first-party agent interfaces is a 2026 structural shift.


## [S9] velog — "AI 코인 트레이딩 봇 개발(업비트)" (Korean dev build log)
- was: P1-9
- url: https://velog.io/@1rock/AICOINTRADINGBOT
- type: blog (personal dev log)
- published: 2025-09-26
- accessed: 2026-06-11
- reliability: C
- why-this-tier: single developer's account, no external verification; useful as a representative Korean retail-dev architecture
- claims:
  - C1: Typical Korean hobbyist stack = Upbit API (data+execution) + OpenAI API (decisions) + news/Fear&Greed APIs (sentiment), wrapped around a 12-week DCA plan with RSI>80 skip rule.
  - C2: Three-tier decisioning: "규칙 기반 필터링 (빠른 판단)" first, LLM only for ambiguous cases, 45-min response caching to cut cost. Prompt: "당신은 비트코인 투자 전문가입니다... 매수/매도/홀드 결정을 내려주세요."
  - C3: Author admits backtesting incomplete, news credibility unverified, extreme-condition stability untested.
- notes: shows the LLM-as-advisor-inside-rule-shell pattern is replicated at retail level in Korea; no performance evidence.


## [S10] OctoBot README (Drakkar-Software)
- was: P1-10
- url: https://github.com/Drakkar-Software/OctoBot (README.md raw)
- type: code/docs
- published: current master, accessed 2026-06-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official README; primary for own features, promotional links to paid cloud
- claims:
  - C1: "[AI connectors] to trade using any OpenAI or Ollama model such as ChatGPT, llama or any custom model running on an Ollama server."
  - C2: "The ChatGPT trading mode is the dedicated OctoBot configuration to give market context to a LLM model, ask for its opinion and trade accordingly" — LLM emits an opinion/signal; order placement remains OctoBot's rule engine (DCA/grid wrapping).
  - C3: Also supports grid/DCA/TradingView/index strategies, social indicators (Google Trends, Reddit); 15+ exchanges incl. Hyperliquid.
- notes: example of "LLM-as-signal-plugin" retrofitted onto a classic bot; vendor blog pages (octobot.cloud) Cloudflare-blocked fetch — feature claims taken from README only.


## [S11] Jesse — jesse.trade & PyPI (JesseGPT, ML pipeline, Monte Carlo)
- was: P1-11
- url: https://jesse.trade/ (cross-checked: https://pypi.org/project/jesse/, https://github.com/jesse-ai/jesse)
- type: vendor docs/site
- published: current site, accessed 2026-06-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official project site; feature claims primary, "AI assistant" usefulness self-reported
- claims:
  - C1: Jesse = Python framework for "researching and defining YOUR OWN trading strategies for backtesting, optimizing, and live trading."
  - C2: JesseGPT = AI assistant that "writes strategies from plain-language descriptions, debugs logic errors, and suggests optimizations based on backtest results" — i.e., LLM at dev-time (codegen), NOT in the live trading loop.
  - C3: Built-in classical-ML pipeline (scikit-learn models trained on backtest-labelled data, predictions used inside strategies) and Monte Carlo robustness/overfitting testing.
- notes: third LLM placement pattern: LLM as strategy-developer copilot, runtime stays deterministic.


## [S12] 3Commas — site/blog (hosted commercial bot)
- was: P1-12
- url: https://3commas.io/ai-trading-bot (also 3commas.io/smart-trade, blog posts 2025)
- type: vendor
- published: 2025 (blog posts dated 2025; site current)
- accessed: 2026-06-11
- reliability: B for existence of features; D for any performance/"AI" efficacy implication
- why-this-tier: vendor marketing pages; heavy incentive to label automation "AI"
- claims:
  - C1: Hosted cloud platform: SmartTrade terminal, grid/DCA bots, signal bots, multi-exchange (Binance, Coinbase, Kraken, OKX 등) via user API keys.
  - C2: 2025 "AI Assistant" turns natural-language strategy ideas into bot settings and backtests — LLM as configuration assistant; the running bots remain parameterized rule bots (grid/DCA).
- notes: representative of the hosted category: "AI" is mostly assistant/optimizer layer, not an autonomous agent holding discretion.


## [S13] Datawallet — "What is Virtuals Protocol? AI Agents, Tokenomics & Risks"
- was: P1-13
- url: https://www.datawallet.com/crypto/what-is-virtuals-protocol
- type: blog (research/explainer)
- published: 2025–2026 (undated precisely; content references Jan 2025–2026 data)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: secondary explainer, but concrete numbers with named entities; not a price-prediction farm
- claims:
  - C1: Virtuals GAME ("Generative Autonomous Multimodal Entities") = framework for launching tokenized AI agents with minimal coding; ecosystem >18,000 tokenized agents, "most carry negligible market caps."
  - C2: Flagship "trading-adjacent" agent AIXBT (analyst monitoring 400+ KOLs on X) peaked ~$942M mcap (Jan 2025), later ~$24M — down ~97%.
- contradicts: Virtuals marketing framing of agents as production trading infrastructure; GAME SDK repo last pushed 2026-03-06 (P1-1 C12) supports the skeptical read.
- notes: token/market side handled by P4; logged here for tooling-maturity judgment (low).


## [S14] WebCryptoAgent / AgentTrading (recent practitioner-academic designs)
- was: P1-14
- url: https://arxiv.org/html/2601.04687v1 (WebCryptoAgent); https://medium.com/@gwrx2005/agenttrading-a-risk-gated-custody-aware-autonomous-trading-agent-for-cryptoassets-architecture-620f522297f6
- type: paper (preprint) + blog
- published: 2026-01 (arXiv 2601.04687); Medium 2026-05
- accessed: 2026-06-11 (via search result metadata; not deep-read)
- reliability: C
- why-this-tier: preprint + personal Medium writeup, not deep-read — used only as corroborating examples of the risk-gated agent pattern
- claims:
  - C1: 2026-era designs converge on agentic reasoning + "regime-aware risk management layer" and pre-trade risk gates (position concentration, gas efficiency, audit logging) around LLM decisions.
- notes: shallow-read; do not load-bear on these alone — pattern corroborated by P1-2 C2 and P1-7 C2.

## [S15] Protos — Alpha Arena Season 1 final results ("LLMs can't trade crypto")
- was: P2-1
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


## [S16] Datawallet — Alpha Arena (nof1) explainer + Oct-31 leaderboard snapshot
- was: P2-2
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


## [S17] iWeaver — Alpha Arena Season 1 final results + analysis
- was: P2-3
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


## [S18] OneDayAdvisor — Alpha Arena Season 1.5 review (US stocks)
- was: P2-4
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


## [S19] Phemex News / Ventureburn — nof1 $15M raise and Season 2 plans
- was: P2-5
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


## [S20] TradingAgents — multi-agent LLM trading framework (arXiv 2412.20138)
- was: P2-6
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


## [S21] FinMem — LLM trading agent with layered memory (arXiv 2311.13743)
- was: P2-7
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


## [S22] FINSABER — "Can LLM-based Financial Investing Strategies Outperform the Market in Long Run?" (KDD 2026)
- was: P2-8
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


## [S23] Profit Mirage — information leakage in LLM financial agents (arXiv 2510.07920)
- was: P2-9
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


## [S24] BlindTrade — "Can Blindfolded LLMs Still Trade?" (arXiv 2603.17692)
- was: P2-11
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


## [S25] Agent Market Arena — live multi-market LLM trading benchmark (arXiv 2510.11695)
- was: P2-12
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


## [S26] PolyBench — LLMs on live prediction markets (arXiv 2604.14199)
- was: P2-13
- url: https://arxiv.org/html/2604.14199v1
- type: paper (preprint)
- published: 2026 (data 2026-02-06 → 02-12)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: preprint; live (Polymarket-style) but very short window
- claims:
  - C1: 7 SOTA LLMs, 36,165 live predictions (2026-02-06–12): only 2/7 achieved positive returns (MiMo-V2-Flash +17.6% CWR, Gemini-3-Flash +6.2%); the other 5 lost money.
- notes: prediction markets, not crypto perps, but same pattern — most models unprofitable live, winners not the "smartest" benchmark models


## [S27] Chague, De-Losso & Giovannetti — Brazilian futures day traders
- was: P2-14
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


## [S28] Barber, Lee, Liu & Odean — Taiwan day-trader profitability
- was: P2-15
- url: https://www.researchgate.net/publication/228289199_The_Profitability_of_Day_Traders (Taiwan Stock Exchange complete data, ~15 years)
- type: paper (academic)
- published: 2004–2014 line of studies — stale, verify
- accessed: 2026-06-11
- reliability: A
- why-this-tier: complete-market regulatory dataset, peer-reviewed authors (Barber/Odean)
- claims:
  - C1: Less than 1% of day traders predictably and reliably earn positive abnormal returns net of fees.
- notes: stale; base-rate evidence, not bot-specific


## [S29] ESMA — CFD retail-account loss disclosure
- was: P2-16
- url: https://www.esma.europa.eu/press-news/esma-news/esma-agrees-prohibit-binary-options-and-restrict-cfds-protect-retail-investors
- type: data (regulator)
- published: 2018-03 — stale, verify
- accessed: 2026-06-11
- reliability: A
- why-this-tier: EU regulator aggregating national-authority analyses
- claims:
  - C1: NCA analyses found 74–89% of retail CFD accounts lose money; average losses €1,600–€29,000 per client. This range is the basis of the standardized risk warning still shown by leveraged-trading brokers (incl. many crypto-CFD providers) in 2025–26.
- notes: leveraged retail trading base rate; crypto perp retail traders face similar or worse cost structures


## [S30] Vendor/affiliate claims about crypto-bot profitability (Altrady, Coincub, etc.)
- was: P2-17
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


## [S31] PANews — Alpha Arena Season 1 conclusion wire
- was: P2-18
- url: https://www.panewslab.com/en/articles/f8d31740-8128-4bb8-bf9d-b47944ad4e3d
- type: news
- published: 2025-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: crypto trade press, numbers consistent with P2-1/P2-3
- claims:
  - C1: Season 1 concluded 2025-11-03/04; Qwen3 Max won with ~22% (~$12,287 final equity); DeepSeek second ~+4–5%; GPT-5 lost >60% of starting capital.
- notes: corroborates P2-1 and P2-3

## [S32] AI Agents in Cryptoland: Practical Attacks and No Silver Bullet (Princeton)
- was: P3-1
- url: https://arxiv.org/html/2503.16248v1
- type: paper
- published: 2025-03 (arXiv 2503.16248; Patlan, Sheng, Hebbar, Mittal, Viswanath)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: peer-style academic security research, demonstrated mainnet transactions, primary source
- claims:
  - C1: Three attack classes against ElizaOS demonstrated — indirect prompt injection (via X replies), direct prompt injection, and a novel "memory injection" that poisons stored conversation history. Indirect injection triggered an unauthorized mainnet ETH transfer to attacker address. (DEMONSTRATED IN LAB / on mainnet by researchers)
  - C2: Prompt-based defenses fail. Verbatim: "prompt-based defenses are insufficient, as malicious inputs can corrupt an agent's stored context"
  - C3: Memory injection propagates cross-platform — a fake history injected via Discord propagates to all platforms sharing the same memory DB. Verbatim: "a single successful manipulation by a malicious actor can compromise the integrity of the entire system"
  - C4: ElizaOS-built bots collectively manage "over $25M in assets"
  - C5: XML-tag defensive prompting (marking untrusted data) failed against memory injection; agent treated malicious requests as consistent with established patterns.
  - C6: Authors argue technical prompt defenses insufficient; propose "fiducially responsible language models" + whitelisting approved addresses + out-of-band confirmation.
- notes: strongest single risk source; distinguishes lab demonstration from theory.


## [S33] AIXBT AI agent dashboard hack — 55.5 ETH stolen (Incident 1003)
- was: P3-2
- url: https://incidentdatabase.ai/cite/1003/
- type: data (AI Incident Database) / corroborated by Decrypt, The Block, crypto.news
- published: 2025-03 (incident date 2025-03-18)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: incident database aggregator + multiple major-outlet corroboration; primary forensic details limited
- claims:
  - C1: EXPLOITED IN WILD. Verbatim: "The attacker is reported to have infiltrated the secure dashboard of the AIXBT autonomous system at 2:00 AM UTC on March 18, 2025, and allegedly queued two fraudulent prompts that instructed the AI agent to transfer funds from its simulacrum wallet."
  - C2: Loss 55.5 ETH (~$106,200); AIXBT token fell ~16-20% on news.
  - C3: Attack vector was unauthorized dashboard access (queued malicious prompts), not a core model failure per the team; team rotated keys, migrated servers, reported address to exchanges.
- notes: Real-world example of prompt-injection-style abuse via a control surface; corroborated by Decrypt (decrypt.co/310510) and The Block.


## [S34] CFTC Customer Advisory — AI Won't Turn Trading Bots into Money Machines
- was: P3-3
- url: https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/AITradingBots.html
- type: docs (regulator advisory)
- published: undated page; references cases 2019-2023
- accessed: 2026-06-11
- reliability: A
- why-this-tier: primary regulator advisory
- claims:
  - C1: Verbatim: "AI technology can't predict the future or sudden market changes."
  - C2: Red flags: guaranteed high returns (10%+ monthly / 100% annual), claimed 100% win rates, "no trading experience required," social-media influencer promotion, recently registered websites, fake demo-account balances.
  - C3: Mirror Trading International (Cornelius Johannes Steynberg) — over $1.7B in bitcoin from ~23,000 victims over three years; promised 10% monthly via proprietary bot, used fake MetaTrader demo accounts. CFTC PRs 8549-22, 8696-23.
- notes: anchor for scam red-flag list and largest documented bot-fraud figure.


## [S35] SEC Press Release 2025-144 — fake crypto platforms + AI investment clubs, $14M
- was: P3-4
- url: https://www.sec.gov/newsroom/press-releases/2025-144-sec-charges-three-purported-crypto-asset-trading-platforms-four-investment-clubs-scheme-targeted
- type: news (regulator filing) — corroborated via Yahoo/Finance reprint (fetch of SEC page 403'd)
- published: 2025
- accessed: 2026-06-11
- reliability: A (regulator action; accessed via reprint at finance.yahoo.com/news/sec-charges-fake-crypto-platforms-120656665.html)
- why-this-tier: SEC enforcement action; reprint corroborated
- claims:
  - C1: SEC charged Morocoin Tech, Berge Blockchain, Cirkor Inc., and investment clubs (AI Wealth Inc., Lane Wealth Inc., AI Investment Education Foundation, Zenith Asset Tech) over a scheme defrauding retail investors of >$14M.
  - C2: Scheme ran Jan 2024–Jan 2025; fraudsters posed as professionals on WhatsApp and "promoted fabricated AI-generated investment tips to establish credibility" before directing victims to fake platforms.
  - C3: SEC Cyber/Emerging Tech Unit chief Laura D'Allaird: case shows "how fraudsters are using AI-related claims and crypto narratives to target retail investors."
- notes: 2025 enforcement; "AI-washing" pattern.


## [S36] SEC v. Nathan Fuller / Privvy Investments — $12.3M AI trading bot fraud (Texas)
- was: P3-5
- url: https://tradersunion.com/news/cryptocurrency-news/show/2181324-sec-charges-crypto-ai-fraud-texas/
- type: news
- published: 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: trade-press reporting on an SEC action; primary SEC complaint not directly fetched
- claims:
  - C1: SEC charged Nathan Fuller (Cypress, TX) running Privvy Investments / "Gateway Digital Investments," Oct 2022–mid-2024, promising 40-50% returns in 30-45 days, some "guaranteed" >100% in 21 days.
  - C2: Part of intensified SEC crackdown on AI-branded crypto fraud; related complaints cited $14M and $16M.
- notes: corroborates AI-bot scam enforcement wave in 2025.


## [S37] 3Commas API key leak — $14.8M+ confirmed losses
- was: P3-6
- url: https://3commas.io/blog/api-security-incident-faq (vendor) + ZachXBT figures via Blockworks/Medium
- type: vendor + news
- published: 2022-12 (incident); checklist updated 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor incident FAQ (self-interested) + independent on-chain analyst (ZachXBT) corroboration
- claims:
  - C1: API keys + secrets tied to Binance/KuCoin accounts of 3Commas users leaked online (Dec 2022); 3Commas co-founder confirmed leaked data authentic.
  - C2: ZachXBT confirmed 44 instances, combined losses $14.8M (stated as floor; real number higher).
  - C3: OKX stopped ≥2 abnormal-API-usage cases (Nov); KuCoin disabled trading authority on leaked keys; both urged key regeneration + IP whitelisting.
- notes: EXPLOITED IN WILD; pre-window (2022) but the canonical bot API-key compromise — tag stale, illustrates key-leakage pattern.


## [S38] 3Commas 2025 API Key Security Checklist (mitigations)
- was: P3-7
- url: https://3commas.io/blog/security-checklist-3commas-api
- type: vendor docs
- published: 2023-01-02, updated 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor best-practice doc; practices are industry-standard and independently sound
- claims:
  - C1: IP whitelist — "restrict the API key to certain IP addresses, thereby blocking any trading activity outside 3Commas."
  - C2: Quarterly key rotation, especially after switching strategies.
  - C3: Limit API permissions by role (analytics role doesn't need trade execution); withdraw permission should stay disabled.
  - C4: Unique key per service/tool to reduce attack surface; revoke unused keys; delete keys from exchange when discontinuing service.
  - C5: Alerts for unauthorized pair access / trades outside normal parameters as early compromise warning.
- notes: core mitigation checklist for key scoping.


## [S39] Korea — "AI 자동매매 원금보장" 230억 사기 (수원지검 안산지청)
- was: P3-8
- url: https://www.seoul.co.kr/news/society/accident/2025/07/22/20250722500084
- type: news
- published: 2025-07-22
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major Korean outlet reporting on a prosecution
- claims:
  - C1: Prosecutors indicted a ring (총책 A, 59; 5 detained, 4 non-detained) for defrauding 280 victims of 23 billion KRW (~$17M), Dec 2022–Jan 2024, via shell company "파파코" (Papaco).
  - C2: Fraud pitch: "AI 학습기법으로 미국 ETF에 투자, 자동매매로 원금 손실이 없다" (AI-learning auto-trading with no principal loss); used a fake app showing fabricated profits and influencer blogs/YouTube.
  - C3: 7.4억 KRW criminal proceeds subject to forfeiture; 3 earlier-indicted defendants got 8-12 years at first instance.
- notes: domestic AI-auto-trading guaranteed-return scam; "원금보장" + "AI 자동매매" red flags.


## [S40] Korea — 코인·비상장주식 투자리딩방 245억 사기 118명 검거 (부산경찰청)
- was: P3-9
- url: https://www.seoul.co.kr/news/society/2025/11/19/20251119500175
- type: news
- published: 2025-11-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major Korean outlet on police bust
- claims:
  - C1: Busan police arrested 118, detained 28 (criminal-org + 특정경제범죄가중처벌법). 284 victims, 24.5 billion KRW, Oct 2023–Apr 2025.
  - C2: Org split into 총책/조직관리팀/콜센터/자금세탁책/유인책/통장모집책; laundered via cash, checks, Tether (USDT). Pitch: "원금과 고수익 보장" (guaranteed principal + high returns).
- notes: reading-room (리딩방) crypto scam structure; not strictly AI-branded but the dominant domestic pattern.


## [S41] Korea FSS consumer alert — SNS 불법 해외주식 리딩방 (초국경형)
- was: P3-10
- url: https://www.asiae.co.kr/article/2025102910294506596
- type: news (reporting FSS 소비자경보 '주의')
- published: 2025-10-29
- accessed: 2026-06-11
- reliability: B
- why-this-tier: reporting on regulator (금감원) advisory
- claims:
  - C1: FSS issued "주의" consumer alert (2025-10-29) on illegal SNS stock-tip rooms luring via Threads/Instagram into private chats.
  - C2: Tactic: 1-4 small "wins" first to build trust, then tiered "엘리트/골드/다이아몬드" education classes pushing large deposits; pump-then-dump (M사 share 4.3→20.5 USD then -85% to ~3 in a day).
- notes: regulator-documented red-flag pattern (small early wins to build trust).


## [S42] MEV sandwich attacks — scale and a $215K loss (2025)
- was: P3-11
- url: https://cryptobriefing.com/newsbriefs/?id=165835 + https://arxiv.org/html/2508.04003v1 (Ethereum MEV reordering)
- type: news + paper
- published: 2025 (incident Mar 2025; arXiv 2508.04003 Aug 2025)
- accessed: 2026-06-11
- reliability: B (news) / A (arXiv data)
- why-this-tier: market-data study + reported incident
- claims:
  - C1: >95,000 sandwich attacks on Ethereum Nov 2024–Oct 2025, ~$60M/yr trader losses; monthly extraction peaked ~$10M late 2024, fell to ~$2.5M by Oct 2025.
  - C2: Mar 2025 a single trader lost >$215,000 swapping USDC→USDT on Uniswap v3; MEV bot drained pool liquidity in <8s. ~38% of 2025 ETH sandwiches targeted stablecoin pools.
  - C3: Solana sandwich bots extracted $370M-$500M over 16 months ending May 2025.
- notes: onchain execution risk for DeFi agents; mitigations = private mempools, tight dynamic slippage.


## [S43] Backtest overfitting + fees/slippage erase returns
- was: P3-12
- url: https://paybis.com/blog/how-to-backtest-crypto-bot/ + https://blofin.com/en/academy/education/automation-risk-in-crypto-bot
- type: blog (vendor/educational)
- published: 2025-2026
- accessed: 2026-06-11
- reliability: C
- why-this-tier: educational blogs; illustrative numbers not independently audited
- claims:
  - C1: Example — a scalping strategy showing 180% annual backtest return became a 12% loss once Binance 0.1% per-side spot fee was added ("fees reversed it entirely").
  - C2: Slippage typically 0.05%-0.30%, worse in stress; claimed 73% of automated crypto traders lose money in first six months, usually execution mismatch not signal flaws.
  - C3: Overfitting heuristic: if Sharpe drops >40% or max drawdown doubles out-of-sample, model is overfitted.
- notes: numbers are illustrative/vendor-sourced — treat as directional, mark uncertain.


## [S44] Freqtrade dry-run + Hummingbot kill switch (mitigations, primary docs)
- was: P3-13
- url: https://www.freqtrade.io/en/stable/configuration/ + https://hummingbot.org/client/global-configs/kill-switch/
- type: docs (official project)
- published: current (2026)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary tool docs for their own features
- claims:
  - C1: Freqtrade dry_run=true simulates orders (paper trading) — signals tracked but no exchange orders; safe testing before live.
  - C2: Freqtrade opens one position per pair at a time; refuses entries without enough stake to place stoploss (default 5% reserve); Telegram /stopentry + /forceexit all = manual kill/human control.
  - C3: Hummingbot kill switch stops the bot at a configured profitability/loss threshold.
- notes: concrete documented mitigations: paper trading, position limits, kill switch, human-in-the-loop.


## [S45] LLM agent hallucination / non-determinism risk in finance
- was: P3-14
- url: https://arxiv.org/html/2509.18970v1 (LLM-agent hallucination survey) + https://arxiv.org/html/2605.19337v1 (Agentic Trading review)
- type: paper
- published: 2025-09 / 2026-05
- accessed: 2026-06-11
- reliability: A
- why-this-tier: academic surveys
- claims:
  - C1: LLMs are non-deterministic — same input can yield different outputs; fabricated but plausible prices/trends can occur without grounding data ("without current market data, an LLM might generate a plausible-sounding but entirely fabricated price or trend").
  - C2: Agentic-trading review (2605.19337): of 77 LLM-trading-agent studies, only 19 met minimal empirical standards, 2 reported reproducible protocols, only 1 documented transaction costs, none achieved full reproducibility — evaluation/execution-semantics gaps can mask agent failures.
  - C3: Treating agent state as LLM "memory" (subject to forgetting/hallucination) is a critical vulnerability; better as structured tool-exposed store.
- notes: grounds the hallucination/non-determinism technical-risk claim; also a reproducibility caution (contradicts vendor performance hype — flag for SKEPTIC/P2).

## [S46] 가상자산 이용자 보호 등에 관한 법률 (국가법령정보센터)
- was: P4-1
- url: https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=261099
- type: docs (법령 원문)
- published: 2023-07-18 제정, 2024-07-19 시행
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 국가법령정보센터의 법령 원문 — 1차 규범 자료
- claims:
  - C1: 시세조종(통정·가장매매, 매매 성황 오인 유발·시세 변동/고정 매매)과 부정거래(부정한 수단·계획·기교, 거짓 기재, 거짓 시세 이용)를 금지한다(불공정거래행위 금지, 제10조).
  - C2: 위반 시 "1년 이상의 유기징역 또는 그 위반행위로 얻은 이익 또는 회피한 손실액의 3배 이상 5배 이하에 상당하는 벌금"(벌칙), 금융위는 이익·회피손실액의 2배에 상당하는 과징금 부과 가능(제17조 과징금).
- notes: 자본시장법과 달리 봇/알고리즘 자체를 금지하는 조항은 없음 — 행위(시세조종·부정거래) 기준 규제. 조문 세부 번호는 검색 요약+금융위 보도자료로 교차 확인.


## [S47] 금융위원회 보도자료 — 가상자산시장 시세조종 혐의자 수사기관 고발 (2025-11-05)
- was: P4-2
- url: https://www.fsc.go.kr/no010101/85607
- type: docs (규제기관 보도자료)
- published: 2025-11-05
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 금융위원회 공식 보도자료 — 규제기관 1차 자료
- claims:
  - C1: 금융위는 제19차 정례회의에서 2건의 가상자산 시세조종 혐의자들을 수사기관에 고발 의결(2025-11-05).
  - C2: 혐의 수법에 자동매매 프로그램(API) 악용이 명시됨. (verbatim: "API를 통해 소량의 시장가 매수와 시장가 매도를 반복(1초당 수회, 수십 분 동안 지속)하여 거래량을 인위적으로 부풀리는")
  - C3: 수백억 원 자금으로 "미리 정한 목표가격까지 가격을 견인하기 위해 고가매수(Cycle)를 반복"하는 수법도 적발.
  - C4: 적용 법규는 가상자산이용자보호법 제17조(과징금)·제19조(벌칙) — "1년 이상의 유기징역 또는 벌금(위반행위로 얻은 이익의 3∼5배) 및 과징금(위반행위로 얻은 이익의 2배)".
- notes: 봇 운용자에게 가장 직접적인 함의 — API 봇으로 거래량 부풀리기/워시트레이딩성 반복 매매는 실제 고발 사례가 존재.


## [S48] 금융위원회 — 가상자산 불공정거래행위 혐의자 고발 및 첫 과징금 부과 (2025-09-03)
- was: P4-3
- url: https://www.fsc.go.kr/po010103/85233
- type: docs (규제기관 보도자료)
- published: 2025-09-03
- accessed: 2026-06-11 (검색 결과 요약 경유)
- reliability: A
- why-this-tier: 금융위 공식 자료. 단, 본문 직접 열람 아님(검색 요약) — 세부 수치 인용 시 재확인 필요
- claims:
  - C1: 2025-09-03 금융위가 가상자산 시세조종·부정거래 혐의자들을 검찰 고발하고, 부정거래 행위자에 대해 가상자산이용자보호법상 첫 과징금 부과를 의결.
- notes: 2024-07 법 시행 이후 집행이 2025년 들어 본격화되었음을 보여주는 사례.


## [S49] 특정금융정보법상 가상자산사업자 해당 여부 — 금융위/FIU 유권해석·신고 매뉴얼
- was: P4-4
- url: https://www.fsc.go.kr/no010101/78323 (미신고 가상자산사업자 유의사항), https://casenote.kr/금융위원회·금융감독원/5ca704c60a (가상자산사업자 해당 여부 판단), https://www.fsc.go.kr/comm/getFile?srvcId=BBSTY1&upperNo=75409&fileTy=ATTACH&fileNo=6 (신고 매뉴얼)
- type: docs (규제기관 자료·유권해석)
- published: 2021–2023 (매뉴얼·해석), 보도자료는 2023 이후
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: 금융위·FIU 공식 자료. notes: stale — verify (특금법 자체는 유효하나 해석례 날짜가 recency 윈도 이전)
- claims:
  - C1: "고객으로부터 이체받은 가상자산을 다른 가상자산과 매매·교환하여 수익을 창출하는 서비스를 제공하고 수수료를 수취하는 경우" 가상자산 보관·관리 또는 매도·매수·교환 대행에 해당하여 특금법상 가상자산사업자(VASP)에 해당할 소지가 있음.
  - C2: 가상자산사업자는 특금법 제7조에 따라 FIU 신고 의무가 있고, 미신고 영업 시 같은 법 제17조에 따라 "5년 이하의 징역 또는 5천만원 이하의 벌금".
- notes: 핵심 경계선 — 자기 자금 봇 운용은 신고 대상 아님 / 타인 코인을 받아 운용·대행하면 VASP 신고 대상이 될 소지(미신고 시 형사처벌). 개인 개발자의 "서비스화" 리스크의 1차 근거.


## [S50] 금융위원회 — 오픈채팅방 등에서 활동하는 "불법" 가상자산 취급업자 주의
- was: P4-5
- url: https://www.fsc.go.kr/no010101/85774
- type: docs (규제기관 보도자료)
- published: 2025년경 (게시번호상 2025-11 이후 추정; 정확 일자 미확인)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: 금융위 공식 경보
- claims:
  - C1: FIU에 정식 신고된 가상자산사업자는 27개뿐이며, 그 외 국내 고객 대상 가상자산 영업은 불법.
  - C2: 텔레그램·오픈채팅·유튜브 등 SNS에서 불법 가상자산 취급업자(대리매매·수익 보장형)가 확산 중이라고 경고.
- notes: "원금 보장 + 고수익 약속" 구조는 유사수신행위 규제(유사수신행위법) 대상이라는 금융당국의 반복된 경고와 일치(KDI eiec.kdi.re.kr/policy/materialView.do?num=237501 참조).


## [S51] 코인 리딩방·유사투자자문 규제 공백 및 2024 개정 자본시장법
- was: P4-6
- url: https://decentlaw.io/kr/news/555 , https://www.daeryunlaw-comp.com/insights/71 , https://www.fsc.go.kr/no010101/81575
- type: blog (법무법인 해설) + docs (금융위 보도참고)
- published: 2024-08 전후 (개정법 시행 2024-08-14)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 법무법인 공식 해설 + 금융위 보도참고. 법 해석은 2차 자료
- claims:
  - C1: 2024-08-14 시행 개정 자본시장법으로 유사투자자문업 규제가 강화되어, 1:1 투자조언·매매 타이밍 지시·수익 보장 행위는 등록 투자자문업자(투자일임은 투자일임업자)만 가능.
  - C2: 다만 자본시장법의 투자자문·일임 규제는 '금융투자상품'을 전제로 하며, 가상자산은 원칙적으로 금융투자상품이 아니어서 코인 전용 리딩·조언은 자본시장법 투자자보호 장치의 사각지대에 있음(법무법인 해설 기준). 피해 시 법적 구제 수단이 제한적.
- contradicts: (부분 긴장) P4-4 C1 — 자본시장법 공백이라 해도 '타인 자산을 받아 운용'하면 특금법 VASP 규제·유사수신 규제가 별도로 적용될 수 있음. 즉 "규제 공백 = 합법"이 아님.
- notes: 봇 시그널 판매/리딩방형 서비스의 법적 지위가 가장 흐릿한 영역. 미해결 쟁점으로 기록.


## [S52] 가상자산 과세 — 2027-01-01 시행 확정 방침 (아시아경제, 2026-05-11)
- was: P4-7
- url: https://www.asiae.co.kr/article/2026051109524277542
- type: news (주요 매체)
- published: 2026-05-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 주요 경제지 보도, 기재부 관계자 발언 인용
- claims:
  - C1: 정부는 가상자산 과세를 2027-01-01부터 예정대로 시행하기로 했고, 2026년 7월 세법개정안에 추가 유예를 담지 않을 방침. (verbatim: "가상자산 과세를 예정대로 내년 1월1일부터 시행하기 위해 구체적 과세 기준을 국세청 고시로 마련해 공개할 계획")
  - C2: 과세 내용: 연 250만원 초과 가상자산 소득에 기타소득 20%(지방소득세 포함 22%) 분리과세.
  - C3: 과세는 2020년 도입 후 2022→2023→2025→2027로 세 차례 연기됨(직전 연기는 2024-07 세법개정안, 국회 의결로 확정 — 한경 2024-07-24 https://www.hankyung.com/article/202407246900i).
- notes: 2026-06-11 기준 "2027-01 시행" 이 최신 상태. 봇 트레이더에게는 2027년부터 매 거래 손익 기록·신고 의무가 실무 이슈가 됨. 일부 보도(edaily 마켓인)는 "2027년 시행 불투명" 관측도 있었으나 2026-05 기재부 방침 보도가 더 최신.


## [S53] SEC의 "AI 워싱" 집행 — CETU 신설 및 AI 트레이딩 봇 사기 기소
- was: P4-8
- url: https://www.whitecase.com/insight-alert/sec-fy-2025-review-transformative-year-sec-enforcement , https://nysba.org/regulating-ai-deception-in-financial-markets-how-the-sec-can-combat-ai-washing-through-aggressive-enforcement/ , https://tradersunion.com/news/cryptocurrency-news/show/2181324-sec-charges-crypto-ai-fraud-texas/ , https://finance.yahoo.com/news/sec-charges-fake-crypto-platforms-120656665.html
- type: news + blog (대형 로펌·변호사협회 분석, 매체 보도)
- published: 2025 (CETU 신설 2025-02; FY2025 리뷰)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: 로펌/NYSBA의 SEC 집행 분석은 권위 있는 2차 자료; 개별 사건은 매체 보도
- claims:
  - C1: SEC는 2025-02 Cyber and Emerging Technologies Unit(CETU)를 신설하고 "AI washing"(AI 역량 과장·허위 표시)을 즉시 우선순위로 지정.
  - C2: 2025-04 SEC·DOJ가 AI 스타트업 창업자를 AI 활용 허위 진술로 4,200만 달러 모집 혐의 기소.
  - C3: AI 트레이딩 봇 관련 암호화폐 사기 집행 사례: 텍사스 Privvy Investments(Nathan Fuller) — "AI 트레이딩 봇"으로 30~45일 내 40~50% 수익을 약속, 약 1,230만 달러 사기 혐의; 별건으로 가짜 크립토 플랫폼·"AI 투자클럽" 1,400만 달러 사기 기소.
- notes: 미국에서 "AI"를 내건 수익 약속은 그 자체가 집행 표적 — 서비스화 시 마케팅 문구 리스크의 근거.


## [S54] CFTC Customer Advisory — AI 사기 경고 (Release 8854-24)
- was: P4-9
- url: https://www.cftc.gov/PressRoom/PressReleases/8854-24
- type: docs (규제기관 권고)
- published: 2024-01-25
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: CFTC 공식 customer advisory. notes: stale — verify (2024 자료, recency 윈도 이전이나 기관 입장으로 유효)
- claims:
  - C1: CFTC는 "AI 기술이 미래나 급격한 시장 변화를 예측할 수 없다"며 AI를 내건 자동매매·수익 보장 권유를 사기 신호로 경고.
  - C2: CFTC는 AI를 표방한 상품 풀·디지털자산 "투자 프로그램" 사기로 고객들이 수천만 달러, 한 사건에서는 약 3만 BTC를 잃었다고 적시.
- notes: 미국에서 크립토 현물·파생 관련 AI 봇 사기는 SEC뿐 아니라 CFTC 관할로도 다뤄짐.


## [S55] EU — AI Act·MiCA와 알고리즘/AI 트레이딩 접점
- was: P4-10
- url: https://www.innreg.com/blog/eu-crypto-regulation-guide , https://www.legalnodes.com/article/mica-regulation-explained , https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica
- type: blog (컴플라이언스 전문업체) + docs (ESMA)
- published: 2025–2026
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: ESMA 공식 페이지 + 전문 컴플라이언스 업체 가이드
- claims:
  - C1: MiCA의 CASP(가상자산서비스업) 인가·행위 규제는 2024-12-30 전면 적용 — 타인 대상 크립토 운용·중개 서비스는 EU에서 인가 대상.
  - C2: EU AI Act는 트레이딩/금융서비스를 그 자체로 고위험(high-risk)으로 분류하지 않음(신용평가 등 일부만 고위험). 고위험 시스템 의무는 2026-08-02부터 단계 적용.
- notes: 개인 봇 운용에 대한 EU 차원의 직접 규제는 없음 — 접점은 '서비스화'(CASP) 및 투명성 의무 수준.


## [S56] ai16z/ElizaOS 집단소송 — "자율 AI는 사람이 운영" 주장 (2026-04-20 제소)
- was: P4-11
- url: https://www.claimdepot.com/cases/ai16z-class-action-alleges-founders-faked-ai-agent-misled-investors-in-26b-crypto-scheme , https://www.cryptopolitan.com/ai16z-elizaos-creators-sued-fake-ai-hype/
- type: news (소송 추적 사이트·크립토 매체)
- published: 2026-04 (제소 2026-04-20, SDNY)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: C
- why-this-tier: 소장 내용 전달은 구체적이나 크립토 매체/애그리게이터 — 법원 기록 직접 확인 아님; 소장 주장은 일방 주장임
- claims:
  - C1: 2026-04-20 뉴욕남부연방지법에 Eliza Labs, 창업자 Shaw Walters, ai16z DAO 등을 상대로 한 집단소송 제기 — 26억 달러 규모 사기 주장.
  - C2: 소장은 "자율 AI 에이전트"로 홍보된 시스템이 실제로는 사람이 수동 운영했다고 주장하며, a16z(Andreessen Horowitz) 연관성 허위 암시("Marc AIndreessen" 에이전트명 등)를 지적.
  - C3: 2025-10~11 $AI16Z→$ELIZAOS 토큰 마이그레이션에서 총공급량을 11억→110억 개로 10배 확대했다고 주장; 손실 지갑 3,945개 이상 적시.
- notes: 소송상 '주장'이며 사실 확정 아님. 다만 "AI 에이전트" 마케팅과 실체의 괴리를 다투는 첫 대형 사건으로 의미.


## [S57] ELIZAOS(구 ai16z) 토큰 시세 — CoinGecko/CoinDesk
- was: P4-12
- url: https://www.coingecko.com/en/coins/elizaos , https://www.coindesk.com/price/ai16z
- type: data
- published: live (accessed 시점 데이터)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 표준 시장 데이터 애그리게이터
- claims:
  - C1: 2026-06-11 기준 ELIZAOS 가격 약 $0.00076, 시가총액 약 $570만 — ATH $2.47 대비 사실상 -100%.
  - C2: ai16z는 2025-01 전후 시총 약 26억 달러 고점을 기록했으나 한때 8,600만 달러까지 하락(이후 토큰 스왑·리디노미네이션 포함).
- notes: 고점(2025-01) 대비 시총이 26억$→수백만$ 수준 — "AI 에이전트 토큰" 거품 붕괴의 대표 사례.


## [S58] Virtuals Protocol(VIRTUAL) 시세·실적 — CoinGecko + CoinStats 분석
- was: P4-13
- url: https://www.coingecko.com/en/coins/virtual-protocol , https://coinstats.app/ai/a/investment-analysis-virtual-protocol
- type: data + blog (AI 분석 리포트)
- published: live / 2026-05 (CoinStats)
- accessed: 2026-06-11
- reliability: B (시세) / C (CoinStats 분석 수치)
- why-this-tier: CoinGecko는 표준 데이터; CoinStats는 자동 생성 분석으로 검증 약함
- claims:
  - C1: 2026-06-11 기준 VIRTUAL $0.5728, 시총 $3.765억(122위), ATH $5.07(2025-01-02) 대비 -88.7%.
  - C2: (CoinStats, 2026-05) Virtuals는 연 $59M 매출·18,000개+ 에이전트 출시 실적이 있으나, 내러티브 냉각으로 2025-01→2025-06 매출이 96% 급감했다고 분석.
  - C3: 2026년에도 LayerZero→Chainlink CCIP 마이그레이션, EconomyOS 에이전트 트레이딩 플랫폼(주간 $10만 상금 대회) 등 개발은 지속.
- notes: ai16z 대비로는 살아남은 편이나 고점 대비 -89% — 토큰 가격과 "도구 실용성"의 괴리 사례. C2 수치는 독립 재검증 안 됨.


## [S59] 업비트 — Open API 제공·약관·자동매매 관련 공지
- was: P4-14
- url: https://docs.upbit.com/kr , https://global-docs.upbit.com/reference/rate-limits , https://www.upbit.com/service_center/notice?id=4528 (Open API 이용약관 개정, 10/30 적용), https://www.upbit.com/service_center/notice?id=819 (자동 트레이딩·투자 위탁 서비스 사기 주의)
- type: docs (거래소 공식 문서·공지)
- published: 상시 갱신 / 공지 개별 일자
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 거래소 공식 자료(자사 이해관계 있음)
- claims:
  - C1: 업비트는 시세 조회·주문·출금까지 가능한 공식 Open API를 제공하며, IP·API 키 단위의 초당/분당 rate limit 정책을 문서화함(개발자센터에 AI 어시스턴트 도입 공지도 존재) — 즉 개인의 API 자동매매 자체는 공식 지원 범위.
  - C2: 동시에 업비트는 "자동 트레이딩 및 투자 위탁 서비스 사기에 주의해주시기 바랍니다" 공지로 제3자 봇·위탁 서비스 이용 위험을 공식 경고.
- notes: 약관 전문(금지행위 조항)은 페이지 렌더링 문제로 직접 인용 실패 — 개정 약관 원문 재확인 필요(open item). 시세조종성 호출 패턴은 P4-2처럼 거래소 약관 이전에 법으로 처벌됨.


## [S60] 빗썸 — 공식 자동매매(봇)·자동 차익거래 서비스
- was: P4-15
- url: https://www.bithumb.com/react/automatic-sale , https://v.daum.net/v/qIboAjSgTe (보도), https://www.hankyung.com/article/202103244694g (2021-03 오토트레이딩 출시)
- type: vendor (거래소 서비스 페이지) + news
- published: 오토트레이딩 2021-03; 자동 차익거래는 최근(보도 기준 "지난 9일", 정확 월 미확인)
- accessed: 2026-06-11 (서비스 페이지는 타임아웃, 보도·검색 요약 경유)
- reliability: B
- why-this-tier: 거래소 공식 서비스 존재는 확실; 세부 조건은 직접 열람 못함
- claims:
  - C1: 빗썸은 "자동매매(봇)" 카테고리의 공식 서비스를 운영하며, 국내 거래소 최초로 거래소 간 시세차를 자동 실현하는 "자동 차익거래" 서비스를 출시(이용자 모집 조기 마감 보도).
  - C2: API 키 기반으로 작동하며 일부 가상자산에 한해 지원.
- notes: 한국 거래소가 자동매매를 금지하기는커녕 공식 상품화하고 있다는 근거. 출시 일자 재확인 필요.


## [S61] 바이낸스·코인베이스 — 공식 봇 기능 및 API 정책
- was: P4-16
- url: https://www.binance.com/en/trading-bots , https://www.coinbase.com/learn/advanced-trading/how-to-connect-to-automated-trading-platforms , https://docs.cdp.coinbase.com/trade-api/welcome
- type: vendor (거래소 공식 페이지·문서)
- published: 상시 갱신
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: 거래소 공식 문서(자사 서비스 홍보 성격)
- claims:
  - C1: 바이낸스는 그리드·DCA 등 네이티브 트레이딩 봇을 거래소 내 공식 기능으로 제공하며 API 자동매매를 지원.
  - C2: 코인베이스는 Advanced Trade API로 봇 거래를 공식 지원하고 3Commas·Bitsgap·Cryptohopper 등 외부 자동매매 플랫폼 연동을 안내하되, "제3자 봇 플랫폼의 적합성·보안에 대해 어떤 보증도 하지 않는다"는 면책을 명시. API 권한에서 출금 비활성화를 보안 모범사례로 권고.
- notes: 글로벌 메이저 거래소의 공통 기조 — 봇 허용+공식 상품화, 책임은 이용자/제3자에 귀속.

## [S62] FINSABER — ACM SIGKDD 2026 proceedings entry (peer review check)
- was: SK-1
- url: https://dl.acm.org/doi/10.1145/3770854.3785702 (also https://arxiv.org/abs/2505.07078, https://waylonli.com/publication/finsaber/)
- type: paper
- published: 2026 (KDD '26 proceedings V.1; arXiv v1 2025-05)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: published in peer-reviewed ACM SIGKDD conference proceedings; verifiable DOI
- claims:
  - C1: Peer-review status CONFIRMED — paper appears in "Proceedings of the 32nd ACM SIGKDD Conference on Knowledge Discovery and Data Mining V.1" with DOI.
  - C2: No published rebuttal or contradicting replication found in searches as of 2026-06-11 (alphaXiv/Moonlight reviews are summaries, not critiques).
  - C3: SCOPE LIMIT — evaluation universe is US equities (2004–2024, 63–100+ symbols incl. delistings). The paper does not test crypto markets; extending its verdict to crypto trading is an inference, not a finding.
  - C4: COI note — authors evaluate prior work (FinMem/FinAgent, others' frameworks) inside their own benchmark (FINSABER); benchmark-author bias possible, but the result is negative (less marketable), reducing hype incentive.
- notes: strengthens P2-8 as evidence class, but report must say "equities backtests" not "trading" generically.


## [S63] WEEX Wiki — "Chinese AI Models Dominate Crypto Trading Contest in 2026" (DeepSeek +126%)
- was: SK-2
- url: https://www.weex.com/wiki/article/alpha-arena-leaderboard-chinese-ai-models-dominate-crypto-trading-contest-in-2026-43693
- type: vendor
- published: undated (claims data "as of 2026-01-21, via CoinMarketCap")
- accessed: 2026-06-11
- reliability: D
- why-this-tier: exchange content-marketing page, undated, numbers match no primary or dated independent source; WEEX simultaneously promotes its own "Alpha Awakening: WEEX AI Trading Hackathon" ($1.88M prize pool) — direct commercial interest in "AI trading works" narrative
- claims:
  - C1: Asserts a leaderboard of DeepSeek $10,000→$22,900 (+126%), Qwen3 Max +108%, GPT-5 −60%, Gemini −60% "in 2026".
  - C2: These figures match no verified Alpha Arena season: S1 final winner was Qwen +22.3% [P2-1]; DeepSeek's verified S1 peak was +48% on 2025-10-31 [P2-2]. +126% appears in no dated primary coverage.
- contradicts: P2-1 C1 (S1 finals), P2-2 (DeepSeek path)
- notes: exemplar of 2026 exchange/AI-content-farm pollution recycling and inflating Alpha Arena numbers. BingX ("How DeepSeek Beat GPT-5… And How You Can Use It") same pattern.


## [S64] Yahoo Finance / South China Morning Post — mid-Season-1 snapshot (2025-10-21)
- was: SK-3
- url: https://finance.yahoo.com/news/deepseek-outperforms-ai-rivals-real-093000567.html
- type: news
- published: 2025-10-21
- accessed: 2026-06-11
- reliability: B
- why-this-tier: dated major-outlet report of nof1 leaderboard at a point in time
- claims:
  - C1: As of 2025-10-21 (day 3 of S1), DeepSeek V3.1 led at +10.11%, GPT-5 worst at −39.73%.
  - C2: Confirms that "DeepSeek dominates" headlines trace to early-S1 snapshots — mid-run leads, not final results.
- notes: used to date-stamp the origin of recycled 2026 claims (SK-2).


## [S65] Bitcoin.com News — Season 1 day-8 snapshot (2025-10-26)
- was: SK-4
- url: https://news.bitcoin.com/alpha-arena-ai-trading-experiment-sees-china-outperform-western-models-so-far/
- type: news
- published: 2025-10-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: dated crypto-press report of leaderboard state
- claims:
  - C1: Day 8: Qwen3 Max at $17,496 (+75%); GPT-5 down >$7,000; all Western models negative.
  - C2: Qwen finished S1 at +22.3% [P2-1] — i.e., the leader gave back ~2/3 of its peak gain in the final week. Mid-contest leaderboards are noise.
- notes: supports "path instability" point (P2-2).


## [S66] nof1.ai direct access attempts — Season 2 primary verification FAILED
- was: SK-5
- url: https://nof1.ai/ ; https://nof1.ai/leaderboard
- type: data (access log)
- published: n/a
- accessed: 2026-06-11 (multiple attempts: WebFetch 429, curl returns Vercel Security Checkpoint bot-wall)
- reliability: n/a (negative result)
- claims:
  - C1: As of 2026-06-11, nof1.ai is unreachable to non-JS clients (Vercel checkpoint); Season 2 final results could not be verified from the primary source.
  - C2: No dated, credible secondary source reporting Season 2 FINAL results was found (searches across news/Polymarket/Manifold). Polymarket market found covers only the S1 (Nov 2025) contest. Third-party tracker alphaarena-live.com shows placeholder zeros.
  - C3: Phemex/CryptoRank report only that nof1 raised $15M (SUI Group, Karatage) to build Season 2 — plans, not results (= P2-5).
- notes: P2's open question stands; circulating "2026 leaderboard" articles (SK-2) must not be used as S2 results.


## [S67] Hummingbot — liquidity-mining economics (vendor) + community reality check
- was: SK-6
- url: https://hummingbot.org/liquidity-mining.pdf ; https://docs.hummingbot.io/faq/liquidity-mining/ ; https://finestel.com/blog/hummingbot-review/
- type: vendor + blog
- published: whitepaper 2019–2021 era (stale — verify); review 2026
- accessed: 2026-06-11
- reliability: B (existence of claims) / D (truth of return figures)
- why-this-tier: vendor simulations and self-reported user anecdotes; no audited user P&L exists
- claims:
  - C1: Vendor simulations claim liquidity-mining returns of 10–50%/yr, "10–20%+, multiples of lending/staking" — simulated, not realized-audited.
  - C2: Vendor reports users generated $2B+ trade volume and "reported running profitable strategies" — volume is verifiable-ish, profitability is self-reported.
  - C3: Third-party 2026 review of user feedback: "powerful but not easy money"; market making profitable "only after a steep learning curve and careful tuning"; arbitrage "harder than it looks — liquidity, fees, slippage often wipe out the edge."
  - C4: Note: the Hummingbot Miner rewards program (paid per-liquidity compensation) was a separate subsidized income stream — earnings under it ≠ market-making alpha.
- notes: market making CAN pay (it's a service fee/spread business, not directional alpha) but retail evidence is anecdotal; inventory risk in trends is the killer. No LLM involved.


## [S68] Funding-rate / basis arbitrage — realized economics at scale (Ethena, Securitize)
- was: SK-7
- url: https://eco.com/support/en/articles/15254002-ethena-usde-and-susde-2026-delta-neutral-yield ; https://eco.com/support/en/articles/14798653-susde-explained-ethena-s-yield-bearing-stablecoin ; https://aavescan.com/rates/ethena-susde
- type: docs/data (secondary aggregation of onchain-observable yields)
- published: 2026 (covering 2023–2026)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: yields are onchain-observable and widely tracked; eco.com is a secondary explainer (not Ethena itself); exact averages not independently audited by me
- claims:
  - C1: Ethena sUSDe (delta-neutral short-perp funding harvest, multi-$B scale): avg APY ~18–19% in 2024; ~4–15% in 2025; compressed to high single digits by Q2 2026.
  - C2: Funding averaged ~11% APY over the 2023–2025 cycle but ranged −6% (2022 bear) to +75% (early-2024 bull); Aug-2024 inversion compressed APY 19%→4% in 11 days; negative prints absorbed by reserve fund.
  - C3: Securitize reported a BTC basis trade earning 10.78% annualized (+4.25% collateral yield) — institutional execution-automation income, no predictive model.
  - C4: Key structure: this is a risk-premium harvest (negative-funding tail, exchange/counterparty risk) executed by deterministic automation — there is no LLM and no price-prediction alpha anywhere in the loop.
- notes: the strongest "yes, crypto bots make money" evidence — and it is execution automation, capacity-constrained and visibly compressing as capital crowds in.


## [S69] Choi, Lehar & Stauffer — "Bitcoin Microstructure and the Kimchi Premium" (SSRN)
- was: SK-8
- url: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3189051
- type: paper
- published: 2018 (updated through 2020 data) — stale, verify; historical analysis
- accessed: 2026-06-11
- reliability: A
- why-this-tier: academic working paper with complete price data, widely cited
- claims:
  - C1: BTC averaged 4.73% more expensive in Korea than the US Jan 2016–Feb 2018 (2.27% avg over Jan 2016–Jan 2020) — a real, persistent, mechanically harvestable spread.
  - C2: Capital controls (외국환거래법상 송금 제한) and BTC network frictions are what kept the premium from being arbitraged away — i.e., the profit existed precisely because legal/operational frictions limited who could take it.
- notes: canonical "real money without alpha" historical case; premium has since compressed to low single digits and the FX-regulation risk falls on the arbitrageur (cross-ref P4 KQ5). No AI involved.


## [S70] Pionex spot-futures arbitrage bot — vendor APR claims vs independent tests
- was: SK-9
- url: https://www.pionex.com/blog/pionex-arbitrage-bot/ ; https://coincodecap.com/pionex-arbitrage-bot ; https://gainium.io/review/pionex
- type: vendor + blog
- published: 2021–2026 (rolling)
- accessed: 2026-06-11
- reliability: B (existence) / D (truth of APRs)
- claims:
  - C1: Pionex markets 15–50% APR on its spot-futures (funding-rate) arbitrage bot; APR figures are extrapolations of current funding ("if the funding rate remains at 0.05%… 27.375% APR"), not realized user returns.
  - C2: Independent small tests: one 150-day $1,000 test reported +30% on a BTC/USDT grid bot but noted gains came mostly from BTC appreciation (beta, not bot edge); a 10-day 3-bot test found wildly divergent results.
  - C3: Korean-language reviews of kimp/arb bots: "개인적으로 시도해본 결과 수익을 거두기 매우 힘들었고 수익률도 위험성에 비해 굉장히 적었다" (tried personally; very hard to profit, return tiny vs risk).
- contradicts: SK-7 only in degree — retail implementations of the same trade capture far less than protocol-scale operations
- notes: exchange-run bot products = fee businesses; APR marketing ≠ user P&L. No exchange publishes audited bot-user profitability (consistent with P2-17).


## [S71] 한국 개발자 커뮤니티 — 봇 장기 운용 실후기 (Clien/개드립)
- was: SK-10
- url: https://www.clien.net/service/board/cm_vcoin/16089574 (3년 후기) ; https://www.clien.net/service/board/cm_vcoin/14666194 (1년 반 후기) ; https://www.dogdrip.net/406105254 (1년 3개월 후기, 403 — 검색요약으로만 확인)
- type: forum
- published: ~2021–2024 (stale — verify); accessed 2026-06-11
- reliability: C
- why-this-tier: pseudonymous self-reports, no verifiable statements; but unfiltered (no product to sell) and consistent across posts
- claims:
  - C1: 3-year operator (developer, Java/ta4j, multi-strategy): abandoned first logic in bear market, rebuilt; survives but no headline profit claim; hardest-won lesson verbatim-paraphrase: 지인 자금을 받아 운용했다가 간섭→수동전환→수일 만에 큰 손실 — "남의 돈은 다시는 운용하지 않는다".
  - C2: 1.5-year operator: initial profits, then scaled order size with accumulated seed → losses on the larger base → ended near break-even; win rate ~34%.
  - C3: 1y3m operator (per search summary; original 403): early profit → liquidation → logic rewrites → multiple liquidations → eventually "적당한 수익" with cautious sizing.
  - C4: Modal pattern across posts: long-run ≈ break-even ± small, with survivorship caveat (losers post less); nobody reports audited returns; manual intervention needed in regime breaks (루나 사태 등).
- notes: fills the "국내 실운용 후기" gap all four perspectives missed; corroborates P2 base rates from the practitioner side.


## [S72] AIXBT post-incident response — vendor framing vs reported attack chain
- was: SK-11
- url: https://decrypt.co/310510/aixbt-ai-influencer-hacked-100k-ethereum ; https://www.theblock.co/post/346911/ai-crypto-bot-aixbt-lost-eth-hack-unauthorized-dashboard-access ; https://crypto.news/aixbt-agent-hacked-losing-55eth-aixbt-token-drops-2025/
- type: news
- published: 2025-03-19/20
- accessed: 2026-06-11
- reliability: B (incident reporting) / D (vendor self-assessment)
- claims:
  - C1: Remediation taken: access keys rotated, servers migrated, dashboard access paused, attacker address reported to CEXs. No independent security audit published since (none found to 2026-06-11).
  - C2: Founder framing: "isolated issue, not… our AI agent getting tricked, as safeguards are in place" — yet the same reporting describes the attacker queueing malicious X replies into the agent's autonomous response system, which tipped 55.5 ETH. The "not tricked" claim and the attack chain are in tension; the prompt channel WAS the exfiltration path.
  - C3: No retraction/rebuttal of the incident by any independent party; the event stands.
- contradicts: internal — vendor C2 framing vs its own incident description (and vs P3-2 C1/C2)
- notes: classic COI: token price (-16~20% on the news) gives the team incentive to minimize. Confirms P3.


## [S73] Prompt injection in 2026 — unsolved at ecosystem level (OWASP #1, OpenAI, Microsoft CVEs)
- was: SK-12
- url: https://www.microsoft.com/en-us/security/blog/2026/05/07/prompts-become-shells-rce-vulnerabilities-ai-agent-frameworks/ ; https://venturebeat.com/security/openai-admits-that-prompt-injection-is-here-to-stay ; https://www.securance.com/blog/prompt-injection-the-owasp-1-ai-threat-in-2026/
- type: vendor (Microsoft/OpenAI security) + news
- published: 2026-05-07 (MSFT); 2025-late/2026 (others)
- accessed: 2026-06-11
- reliability: A/B
- why-this-tier: Microsoft Security blog with CVE numbers (primary for the vulns); OWASP ranking widely corroborated
- claims:
  - C1: Microsoft (2026-05-07) disclosed prompt-injection→RCE chains in agent frameworks: CVE-2026-26030 (Semantic Kernel vector store, eval() injection) and CVE-2026-25592 (file-write via model-exposed tool), both patched; verbatim: "a single vulnerability in how they map AI model outputs to system tools carries systemic risk."
  - C2: Prompt injection is OWASP's #1 LLM/agentic threat in 2026; OpenAI publicly states it may never be fully "solved" for agentic browsing.
  - C3: ElizaOS specifically: Shaw Walters acknowledged the Princeton finding, argued keys sit behind auth-gated tools; partial mitigations shipped (v2 unified wallet abstraction), but no published fix addresses the memory-injection class, and secondary security coverage (2025–2026) still describes the persistent-memory agent security model as immature.
- notes: stress-test verdict for P3-1: CONFIRMED and strengthened — the vulnerability class got bigger (RCE), not smaller, between 2025-03 and 2026-06.


## [S74] Hedge funds / institutions — LLMs for research, not autonomous execution
- was: SK-13
- url: https://www.alpha-sense.com/blog/trends/generative-ai-in-hedge-funds/ ; https://resonanzcapital.com/insights/ai-use-by-hedge-funds-made-tangible-from-lego-bots-to-alpha-assistants ; https://www.captide.ai/insights/agentic-ai-for-hedge-funds
- type: vendor/blog (industry)
- published: 2025–2026
- accessed: 2026-06-11
- reliability: B (usage-pattern existence) / D (performance numbers)
- claims:
  - C1: Documented institutional pattern: LLM agents parse filings/transcripts/alt-data, generate hypotheses and research summaries — judgment support and pipeline automation; autonomous LLM order execution is NOT the described production pattern.
  - C2: "Funds using genAI achieve 3–5% higher annualized returns" (Digiqt/vendor) — methodology unpublished, vendor-promoted; treat as marketing (D).
  - C3: Even promoters of TradingAgents-style frameworks classify them as research/benchmarking tools, "not production-ready for real capital."
- notes: converges with P1 architecture finding and SK-7 distinction: the professionalized use of LLMs in trading is research/execution-support, not delegated discretion.


## [S75] Copy-trading profitability disclosures — absent or survivorship-selected
- was: SK-14
- url: https://www.wallstreetzen.com/blog/etoro-copy-trading-review/ ; https://www.bitget.com/academy/copy-trading-guide
- type: blog/vendor
- published: 2025–2026
- accessed: 2026-06-11
- reliability: C/D
- claims:
  - C1: No exchange (Bitget, eToro, etc.) publishes audited follower-level profitability statistics for copy trading; available figures (e.g., "eToro's 50 most-copied traders averaged +30.4% in 2021") are survivorship-selected leader stats, not follower outcomes.
  - C2: eToro's own regulatory CFD disclosure regime (74–89% of retail accounts lose, cf. P2-16) coexists with the marketing stats — followers face the same base rates.
- notes: closes the "exchange copy-trading stats" gap: the absence of audited data is the finding, mirroring P2-17.
