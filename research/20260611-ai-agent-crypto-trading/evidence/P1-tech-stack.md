# Evidence Ledger — P1 tech-stack

## [P1-1] GitHub API repo metadata — open-source trading bot / agent repos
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

## [P1-2] Agentic Trading: When LLM Agents Meet Financial Markets (survey)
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

## [P1-3] TradingAgents repo (TauricResearch)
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

## [P1-4] FreqAI documentation (Freqtrade)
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

## [P1-5] Coinbase AgentKit repo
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

## [P1-6] elizaOS/eliza repo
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

## [P1-7] Hummingbot blog — "Introducing Condor: The Open Source Harness for Trading Agents"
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

## [P1-8] Kraken blog — "Announcing the Kraken CLI: the best crypto trading tool built for AI agents"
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

## [P1-9] velog — "AI 코인 트레이딩 봇 개발(업비트)" (Korean dev build log)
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

## [P1-10] OctoBot README (Drakkar-Software)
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

## [P1-11] Jesse — jesse.trade & PyPI (JesseGPT, ML pipeline, Monte Carlo)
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

## [P1-12] 3Commas — site/blog (hosted commercial bot)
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

## [P1-13] Datawallet — "What is Virtuals Protocol? AI Agents, Tokenomics & Risks"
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

## [P1-14] WebCryptoAgent / AgentTrading (recent practitioner-academic designs)
- url: https://arxiv.org/html/2601.04687v1 (WebCryptoAgent); https://medium.com/@gwrx2005/agenttrading-a-risk-gated-custody-aware-autonomous-trading-agent-for-cryptoassets-architecture-620f522297f6
- type: paper (preprint) + blog
- published: 2026-01 (arXiv 2601.04687); Medium 2026-05
- accessed: 2026-06-11 (via search result metadata; not deep-read)
- reliability: C
- why-this-tier: preprint + personal Medium writeup, not deep-read — used only as corroborating examples of the risk-gated agent pattern
- claims:
  - C1: 2026-era designs converge on agentic reasoning + "regime-aware risk management layer" and pre-trade risk gates (position concentration, gas efficiency, audit logging) around LLM decisions.
- notes: shallow-read; do not load-bear on these alone — pattern corroborated by P1-2 C2 and P1-7 C2.
