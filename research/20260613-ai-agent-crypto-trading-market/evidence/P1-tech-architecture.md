# P1 — 기술/아키텍처 Evidence Ledger

Perspective: LLM 에이전트 트레이딩 아키텍처 (데이터→시그널→리스크→실행 루프에서 LLM 위치), 룰베이스/퀀트 대비 차이, CEX API vs 온체인 DeFAI, 프레임워크 성숙도.
Accessed: 2026-06-13 KST. Recency-on (2025-01+).

---

## [P1-1] Agentic Trading: When LLM Agents Meet Financial Markets (arXiv:2605.19337) — taxonomy of where LLM sits in the loop + reproducibility audit
- url: https://arxiv.org/html/2605.19337v1
- type: paper
- published: 2026-05-19
- accessed: 2026-06-13
- reliability: A
- why-this-tier: peer-style systematic survey/audit (n=77 studies, 19-study empirical subset) with primary taxonomy.
- claims:
  - C1 [fact]: LLM agentic trading is framed as a 4-component pipeline: Perception(데이터 수집) → Memory(경험 저장) → Reasoning(의사결정) → Action/Execution(주문 발행). The LLM operates primarily in the **reasoning layer**. (verbatim: "Reasoning is treated here as the decision function that transforms perceptions and memories into candidate actions.")
  - C2 [fact]: LLM role varies by system across signal generation / portfolio management / risk management / execution orchestration — not fixed to one slot.
  - C3 [fact]: Three reasoning paradigms by compute budget: **Reactive (ms, pre-compiled rules — CANNOT use LLMs due to latency)**, Reflective (seconds, CoT, inspectable rationale), Strategic (minutes-hours, tree search/MCTS). (verbatim: reactive "cannot use LLMs due to latency constraints")
  - C4 [fact]: Technical difference vs quant: LLM agents add "an explicit loop—perceiving market information, storing experiences, reasoning about decisions, executing trades, and learning from outcomes" vs traditional systems that "generate price or return predictions without explicit reasoning chains or adaptive capabilities."
  - C5 [fact]: Reproducibility is the field's bottleneck: of 19 closed-loop studies, only 2/19 report time-consistent splits, 1/19 specifies transaction-cost model, 1/19 documents survivorship, 11/19 report execution timing, 15/19 are R0 (no reproducible artifacts), 0/19 reach R3.
  - C6 [fact]: Named failure modes: hallucination propagation through agent loops; look-ahead bias in perception (publication vs availability timestamps → inflated backtests); "Oracle Fallacy" in memory (post-hoc narratives leak future info); "Lost-in-the-Middle" (stuffing all memory degrades reasoning); execution-semantics opacity (costs/latency omitted).
- contradicts: none (sets the skeptical baseline)
- notes: Strongest single source for KQ1 LLM-placement taxonomy AND for the credibility caveat that most reported returns are not reproducible.

---

## [P1-2] TradingAgents: Multi-Agents LLM Financial Trading Framework (arXiv:2412.20138 + GitHub TauricResearch) — flagship multi-agent signal architecture, adoption
- url: https://github.com/TauricResearch/TradingAgents ; paper https://arxiv.org/abs/2412.20138
- type: code + paper
- published: 2024-12 (paper); repo v0.2.5 released 2026-05
- accessed: 2026-06-13
- reliability: B
- why-this-tier: primary code + arXiv preprint; large adoption but self-reported backtest results (not independently audited).
- claims:
  - C1 [fact]: Architecture mimics a trading firm — specialized LLM agents: Fundamentals / Sentiment / News / Technical analysts → Bull & Bear researcher debate → Trader synthesizes → Risk Manager / Portfolio Manager approves/rejects. LLMs drive **reasoning across all phases**, not execution.
  - C2 [fact]: It is **research/backtest only** — trades execute in a "simulated exchange," no live brokerage integration. (verbatim: "designed for research purposes...not intended as financial, investment, or trading advice.")
  - C3 [fact]: Crypto supported via Yahoo Finance tickers (BTC-USD, ETH-USD).
  - C4 [adoption]: ~85.7k stars, 16.5k forks; built on LangGraph; multi-LLM (OpenAI, Anthropic, Google, xAI, DeepSeek, Qwen, GLM, MiniMax, Ollama, Azure); 6 releases, active to 2026-05 (v0.2.5 adds GPT-5.5 coverage).
  - C5 [fact]: Reported improvements over baselines in cumulative return, Sharpe, max drawdown (self-reported, Jan–Mar 2024 dataset).
- contradicts: P1-1 C5 (its self-reported gains fall into the unreproducible majority the survey flags)
- notes: Highest-adoption LLM trading repo, but the gap between research framework and live trading is load-bearing for KQ1.

---

## [P1-3] WebCryptoAgent (arXiv:2601.04687) — crypto-specific two-tier LLM+latency-guard architecture
- url: https://arxiv.org/html/2601.04687v1
- type: paper
- published: 2026-01
- accessed: 2026-06-13
- reliability: A
- why-this-tier: primary research with explicit crypto backtest (BTCUSDT/ETHUSDT/POLUSDT, 2025-01→2026-01) and named methods.
- claims:
  - C1 [fact]: Two-tier design resolving the LLM-latency problem: **Strategic Tier (hourly)** = LLM reasoning over multi-modal Evidence Document (News+Social+Market); **Tactical Tier "Shock Guard" (second-level)** = non-LLM high-frequency tick monitor triggering low-latency emergency bypass. (verbatim quotes both tiers.)
  - C2 [fact]: Risk layer is classical-quant, not LLM: ATR-based position sizing, fractional Kelly, circuit breakers, exposure limits, cost gates (edge must exceed frictional cost).
  - C3 [fact]: Memory: experience buffer with exponential decay; LLM reflects over 4h/8h/24h/7d horizons.
  - C4 [fact]: Results mixed/no dominant config — BTCUSDT w/ memory: GPT-5.2 +1.15%, DeepSeek +5.29%; memory helped some pairs, hurt others (Qwen-Max ETHUSDT).
  - C5 [limitation]: Relies on proprietary LLMs → reproducibility concern; reflection uses "simple heuristics."
- contradicts: none
- notes: Best evidence that production-grade crypto LLM agents put the LLM at the SLOW (strategic) tier and keep execution/risk on classical fast-path code — directly answers KQ1 "where is the LLM."

---

## [P1-4] Freqtrade / FreqAI (GitHub) — the quant/ML baseline (no LLM) for technical contrast
- url: https://github.com/freqtrade/freqtrade ; docs https://www.freqtrade.io/en/stable/freqai/
- type: code + docs
- published: ongoing; v2026.5.1 released 2026-06-03
- accessed: 2026-06-13
- reliability: B
- why-this-tier: mature primary open-source project; large user base; claims are from official docs/repo.
- claims:
  - C1 [fact]: FreqAI sits at the **signal-generation layer** using classical ML/RL (self-adaptive retraining, 10k+ feature engineering, optional RL); **no LLM**. ML decides *when to trade*; bot handles *how to execute*.
  - C2 [fact]: Three-layer arch (data ingestion / processing / output); async so FreqAI compute doesn't block trade execution; per-pair sequential retraining on separate thread/GPU.
  - C3 [adoption]: ~51.4k stars, 10.7k forks, 114 releases, 32k+ commits, active to 2026-06; Python 98.5%, TA-Lib, SQLite.
- contradicts: P1-1 C4 — represents exactly the "prediction without explicit reasoning chain" quant class the LLM survey contrasts against.
- notes: Canonical answer to "rule/quant vs LLM" technical difference: same loop position (signal), different engine (ML model vs reasoning LLM), no natural-language reasoning trace.

---

## [P1-5] Hummingbot (GitHub) — CEX+DEX market-making framework; MCP/Claude bridge
- url: https://github.com/hummingbot/hummingbot ; MCP https://github.com/hummingbot/mcp
- type: code
- published: v2.14.0 released 2026-04-21
- accessed: 2026-06-13
- reliability: B
- why-this-tier: mature primary repo (since 2019), official release data.
- claims:
  - C1 [fact]: Modular connector framework spanning CLOB CEX (spot+perp), CLOB DEX (non-custodial onchain orderbooks), and AMM DEX via Gateway middleware; 30+ connectors (Binance/Coinbase/Kraken; Uniswap/Jupiter/Raydium). Mission: "democratize high-frequency trading."
  - C2 [fact]: Core strategies are **rule/parametric** (market making, arbitrage, cross-exchange) — not LLM-driven. LLM only enters via the separate **Hummingbot MCP**: "Enables AI assistants like Claude and Gemini to interact with Hummingbot for automated cryptocurrency trading across multiple exchanges."
  - C3 [adoption]: ~18.9k stars, 4.7k forks, 108 releases, 27k+ commits, active 2026; Python 97% + Cython; Docker.
- contradicts: none
- notes: Shows the bridging pattern — LLM as an *orchestration/instruction layer ON TOP OF* a classical execution engine, not embedded in the hot path. Spans both CEX-API and DEX worlds.

---

## [P1-6] Coinbase AgentKit (GitHub) — onchain/DeFAI execution rails; LLM-outside-the-toolkit model
- url: https://github.com/coinbase/agentkit ; docs https://docs.cdp.coinbase.com/agent-kit/welcome
- type: code + vendor docs
- published: ongoing 2025-2026; Solana + OpenAI Agents SDK support added 2025
- accessed: 2026-06-13
- reliability: B
- why-this-tier: primary vendor code/docs; Coinbase official.
- claims:
  - C1 [fact]: LLM is **framework-agnostic and OUTSIDE the toolkit** — it doesn't execute trades directly; LLM decisions are routed through predefined **action providers** (50+ TS / 30+ Python actions). (verbatim: "Every AI Agent deserves a wallet.")
  - C2 [fact]: Each agent gets a crypto wallet (Coinbase CDP / Privy / Viem providers); onchain actions: transfers, swaps, contract deploy, DeFi (Compound, Morpho, Jupiter, Superfluid, OpenSea, Zora) across Base/Ethereum/Solana (EVM+SVM).
  - C3 [fact]: Plugs into LangChain, Vercel AI SDK, OpenAI Agents SDK.
  - C4 [adoption]: ~1.2k stars, 741 forks, 517 commits; TS 54% / Python 44%; nightly builds.
- contradicts: none
- notes: Defines the DeFAI execution pattern — LLM = decision/intent generator; deterministic action-provider + wallet = execution. Smaller repo than ElizaOS but backed by Coinbase infra. Security model deferred to wallet providers (no explicit MPC mention in repo readme).

---

## [P1-7] ElizaOS (ex-ai16z) — dominant DeFAI agent framework; hype-vs-reality contradiction
- url: https://github.com/elizaOS/eliza ; https://www.elizaos.ai/ ; rebrand https://unchainedcrypto.com/ai16z-is-rebranding-as-elizaos-after-request-from-venture-firm-a16z/
- type: code + news
- published: rebranded 2025-01-28; repo updated 2026-05-05
- accessed: 2026-06-13
- reliability: C
- why-this-tier: primary repo for tech facts, but trading-performance/value claims are secondary/promotional and token sits amid litigation.
- claims:
  - C1 [fact]: Blockchain-agnostic plugin-based framework; modular agent "swarms" across Discord/Telegram/X and onchain via unified message bus; widely cited as the "Linux of crypto agents."
  - C2 [fact]: ~18.3k GitHub stars, updated 2026-05-05; active issues into 2026.
  - C3 [adoption/risk]: ai16z→ElizaOS rebrand was requested by a16z over name confusion (2025-01-28). Token (ELIZAOS/AI16Z) ATH $2.45 on 2025-01-02 then lost most gains.
  - C4 [RED FLAG]: April 2026 class-action lawsuit alleges predecessor AI16Z "orchestrated a large-scale fraud involving fabricated associations and non-existent technology"; persistent community FUD over no clear token use case / product-value disconnect.
- contradicts: the "ElizaOS dominates HFT on Solana" marketing claim (Coincub/Ledger, D-tier) is unverified and contradicted by C4's fraud allegations and token collapse.
- notes: Real, actively-maintained framework BUT autonomous-trading performance claims are promotional and legally contested. Treat capability ≠ proven profitability.

---

## [P1-8] Virtuals Protocol (GAME engine) — tokenized agent launchpad; severe market correction
- url: https://www.virtuals.io/ ; https://www.dextools.io/tutorials/what-is-virtuals-protocol-ai-agents-base-guide-2026
- type: vendor + news
- published: peak early-2025; data to 2026-04
- accessed: 2026-06-13
- reliability: C
- why-this-tier: vendor + crypto-media secondary; price/adoption figures from secondary trackers.
- claims:
  - C1 [fact]: GAME (Generative Autonomous Multimodal Entities) framework lets agents plan/decide/act autonomously incl. onchain transactions; built on Llama 3.3 70B, DeepSeek R1/V3, Qwen 2.5 72B; GAME Cloud (low-code, X agents) + open-source GAME SDK; on Base, extended to BNB Chain 2026-03.
  - C2 [RED FLAG]: VIRTUAL touched ~$5B market cap early 2025, corrected ~87% to ~$0.63 by 2026-04. Genesis launchpad replaced by "Unicorn" late 2025.
- contradicts: P1-7-style hype narrative; reinforces that AI-agent-token sector ≠ working autonomous trading economics.
- notes: Evidence that the DeFAI/agent-token wave is largely speculative launchpad activity; technical framework exists but market collapsed. Useful for the "hype vs substance" axis.

---

## Cross-source synthesis flags
- **Convergent (KQ1):** P1-1, P1-3, P1-5, P1-6 all independently put the LLM at the SLOW reasoning/decision tier; execution + low-latency risk stays on deterministic/classical code (Shock Guard, action providers, connectors). Reactive/HFT layer cannot be an LLM (P1-1 C3).
- **Convergent (KQ2 CEX vs DEX):** CEX-API bots (Freqtrade P1-4, Hummingbot P1-5) = mature, classical-engine, LLM optional/bolt-on. Onchain DeFAI (AgentKit P1-6, ElizaOS P1-7, Virtuals P1-8) = LLM-native intent + wallet execution, but younger and entangled with token speculation/legal risk.
- **Credibility caveat (cross-cut):** P1-1 C5/C6 + P1-7 C4 + P1-8 C2 → most performance claims are unreproducible and the agent-token economy collapsed ~87%. Date-stamp and discount profitability claims.
