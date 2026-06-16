# P1 — Definition & Spectrum: Evidence Ledger

Topic: AI 에이전트로 코인을 거래하는 시장과 서비스 / Perspective P1: 정의·스펙트럼
Accessed: 2026-06-14

---

## [P1-1] Ledger Academy — DeFAI Explained
desc: Definitional primer on DeFAI and AI agents in DeFi by major hardware-wallet vendor's education arm.
url: https://www.ledger.com/academy/topics/defi/defai-explained-how-ai-agents-are-transforming-decentralized-finance
type: docs (vendor education)
published: 2025-06-09 / accessed: 2026-06-14
reliability: B
why-this-tier: Major established vendor education content; widely cited definitional source; not peer-reviewed.
claims:
- C1 [def, verbatim]: DeFAI is "a fusion of AI and DeFi that leverages intelligent algorithms to enhance onchain financial systems."
- C2 [def, verbatim]: "autonomous bots, known as agents, are given the ability to perform specific tasks onchain, such as finding the best pricing when swapping tokens or the lowest available lending rates."
- C3 [mechanism, verbatim]: Agents work by "gathering data from onchain transactions, market prices, and external sources like news or social media. Agents then decide actions, such as trading assets or allocating funds, based on their analysis." Execution = "interactions with smart contracts to execute decisions like swapping tokens or providing liquidity."
- C4 [distinction]: DeFAI agents differ from traditional bots by being "capable of refining their strategies by learning from outcomes to improve performance."
- C5 [framing]: "DeFi is already autonomous" (self-executing code); DeFAI adds an intelligent decision-making agent layer on top.
- C6 [named projects 2025]: Virtuals Protocol (GAME engine), ChainGPT, Bankr, Kvants, Defi App.
contradicts: none yet

## [P1-2] RPC Fast — AI Agents vs Trading Bots: What Actually Works in Crypto (2026)
desc: Technical blog drawing sharp bot/agent line on autonomy, memory, wallet authority; lists frameworks.
url: https://rpcfast.com/blog/ai-agents-vs-trading-bots
type: blog (infra vendor)
published: 2026-05-12 / accessed: 2026-06-14
reliability: B
why-this-tier: Infra-vendor blog with concrete, internally consistent technical taxonomy; not independent research firm.
claims:
- C1 [def bot, verbatim]: "A trading bot is a program that executes pre-defined logic against market data. It does not interpret. It does not reason."
- C2 [def agent, verbatim]: An onchain AI agent has three properties a bot lacks — "Goals, not rules... Multi-modal input... Persistent memory."
- C3 [autonomy line, verbatim]: "The agent owns or controls a wallet, signs and submits transactions, and operates without per-trade human approval."
- C4 [table]: Bot = deterministic/rule-based, sub-ms latency, prices+orderbooks, manual tuning. Agent = probabilistic/goal-directed, hot-path sub-ms + 1–5s reasoning, market+news+social+governance inputs, autonomous strategy adjustment.
- C5 [hybrid architecture]: Production agents = fast classifier/rule layer in hot path + async LLM reasoning layer for interpretation/planning/memory.
- C6 [named retail bots]: 3Commas, Cryptohopper, Bitsgap, HaasOnline, Hummingbot, Pionex.
- C7 [named agent frameworks]: ElizaOS, Olas, LangGraph, Microsoft AutoGen.
- C8 [data]: $47.43B bot market (2025 figure cited); April 2026 = $45M security incidents; Feb 2026 PolyStrat agent 4,200+ trades.
contradicts: none

## [P1-3] Bitsgap — AI Trading Agents vs Trading Bots in 2026: Why Smarter Isn't Safer
desc: Bot-platform vendor blog; clean "executes vs decides the strategy" distinction + risk data.
url: https://bitsgap.com/blog/ai-trading-agents-vs-trading-bots-in-2026-why-smarter-isnt-safer
type: vendor (bot platform)
published: 2026 (undated month) / accessed: 2026-06-14
reliability: B
why-this-tier: Vendor with commercial interest in bots; but distinction framing is clear and corroborated; risk figures cite external.
claims:
- C1 [def bot, verbatim]: "A trading bot is software that executes predefined rules: buy at this level, sell at that one, take profit at this percentage, cut the loss at that threshold."
- C2 [def agent, verbatim]: "An AI trading agent is software that uses artificial intelligence to analyze information and take action toward a goal with some degree of independence."
- C3 [crux, verbatim]: "A bot executes a strategy; an agent may decide the strategy — and that single difference drives everything else: predictability, testability, and control."
- C4 [hype-vs-reality]: Agents excel at research (news summarization, sentiment, on-chain monitoring); become dangerous at execution with opaque reasoning + wallet authority.
- C5 [risk data]: $17B lost to crypto scams/fraud in 2025; AI-enabled scams 4.5x more profitable; 158,000 wallet-compromise incidents in 2025 ($713M stolen).
- C6 [market size]: AI-agent token combined cap $25–28B range (H1 2026).
contradicts: none

## [P1-4] CoinGecko — AI Agent Market Map: Hype Ends, Technology Continues
desc: Research-firm market map: taxonomy of agent categories + hype-cycle timeline + buzzword critique.
url: https://www.coingecko.com/learn/ai-agent-market-map-hype-ends-technology-continues
type: data (research firm education)
published: 2025 (post-crash; undated month) / accessed: 2026-06-14
reliability: B
why-this-tier: Established market-data firm; structured taxonomy; corroborated figures; education content not formal report.
claims:
- C1 [market]: Agent tokens peaked ~$16B total cap; crashed >90% from peaks after late-2024 hype.
- C2 [verbatim]: "The AI agent market lost momentum after token prices crashed, but technology development continues steadily."
- C3 [taxonomy]: (1) early general-purpose agents (failed), (2) specialized function agents (emerging), (3) DeFAI projects reviving (Wayfinder, HeyAnon using "Shells" = transaction-executing agents), (4) infrastructure (Virtuals ACP — Agent Commerce Protocol, inter-agent comms).
- C4 [critique, verbatim]: "Most projects were just wrappers around fine-tuned or prompt-engineered OpenAI or Anthropic foundation models."
- C5 [critique, verbatim]: Projects "built advanced chatbots for X or Telegram rather than developing independent services" and "their actual operations barely differed from memecoins."
- C6 [named]: ElizaOS (ai16z), G.A.M.E (Virtuals), Theoriq, General Impression; partial successes aixbt, Soleng.
contradicts: market-size figures vary by source (P1-3 cites $25–28B AI-agent token cap H1 2026 vs P1-4 ~$16B peak then -90%) — different dates/baskets.

## [P1-5] Coinpaprika — AI Agents in Crypto and DeFi: What They Actually Do Today
desc: Skeptical, evidence-based survey separating working agent categories from hype; sharp definitions.
url: https://coinpaprika.com/education/ai-agents-in-crypto-and-defi-what-they-actually-do-today/
type: blog (data-site education)
published: undated (2025/2026, cites 2025 data) / accessed: 2026-06-14
reliability: B
why-this-tier: Reviews actual deployments with cited figures + named primary voices (Shaw Walters, IBM); skeptical balance.
claims:
- C1 [def agent, verbatim]: "AI agents in crypto are autonomous software that hold wallets, analyze market data, and execute on-chain transactions without per-action human approval."
- C2 [def DeFAI, verbatim]: DeFAI emerged "in late 2024 when projects started combining autonomous AI decision-making with DeFi protocol execution"; adds "the decision layer: agents that analyze, decide, and act across protocols."
- C3 [bot vs agent, verbatim]: traditional bots "follow pre-programmed rules (if price drops 5%, buy)"; AI agents use "a language model to reason about market conditions, decide which tools to call, and adapt its strategy."
- C4 [critique, verbatim, attrib Shaw Walters/Eliza Labs]: "the same five ideas (wallets, launchpads, trading bots) repackaged as innovation."
- C5 [reality]: Working = security auditing ($4.6M exploits found), yield optimization (narrow, $25M TVL Theoriq), smart-money tracking (Nansen, Chainalysis), governance (Olas Governatooorr). Failing = retail trading (84% of retail AI-tool users lost money in 2025), fully autonomous finance (IBM: agents fail 60–80% of tasks standalone).
- C6 [compound error]: at 85% per-step accuracy, a 10-step workflow succeeds only ~20% of the time.
- C7 [thesis, verbatim]: "Narrow agents with well-defined parameters work. 'Fully autonomous' agents that make complex multi-step financial decisions fail most of the time."
contradicts: tempers vendor optimism in P1-1/P1-2.

## [P1-6] Web search synthesis — Agent frameworks (ElizaOS, Virtuals/GAME, Olas)
desc: Cross-source framework definitions (gate.com 403'd; using corroborated search snippets).
url: https://www.weex.com/news/detail/5-best-ai-agents-in-2026-a-beginners-guide-to-cryptos-autonomous-future-689701 (+ search aggregate)
type: news/aggregate
published: 2025-01 (ElizaOS rebrand) / accessed: 2026-06-14
reliability: C
why-this-tier: Aggregated secondary snippets, primary framework page blocked; corroborated across multiple results.
claims:
- C1 [ElizaOS]: Open-source Web3 AI agent framework; Eliza Labs rebranded its decentralized investment fund to ElizaOS Jan 2025; framework itself has no native token (ai16z/ELIZA ecosystem).
- C2 [Virtuals Protocol]: Vertically-integrated AI-agent launchpad on Base; lets anyone create/tokenize/co-own autonomous agents (gaming, social, trading); $VIRTUAL token (peaked >$500M cap 2025); powers 18,000+ agents via GAME framework.
- C3 [GAME]: Virtuals' agent dev framework (Generative Autonomous Multimodal Entities), gaming/interactive focus.
- C4 [Olas/Autonolas]: Protocol to create/own/monetize autonomous on-chain+off-chain agents; Governatooorr handles DAO governance proposals.
- C5 [2026 leaders cited]: OpenClaw (NL trading), CLANKER (auto token launch), PolyStrat (prediction markets).
contradicts: none

## [P1-7] alexbobes / search synthesis — Classic & ML bot tier (Freqtrade, 3Commas, Pionex, Cryptohopper)
desc: Distinguishes rule-based template bots from ML-capable open-source bots; defines the (a)/(b) tiers of the spectrum.
url: https://alexbobes.com/crypto/freqtrade-vs-3commas-vs-cryptohopper/ (+ TradingView/Cointelegraph, backpack.exchange aggregate)
type: blog / news aggregate
published: 2026 / accessed: 2026-06-14
reliability: C
why-this-tier: Comparison blogs + Cointelegraph; consistent across sources but secondary; bot mechanics well-established.
claims:
- C1 [def, verbatim]: "An AI crypto trading bot is automated trading software that executes cryptocurrency trades using rule-based logic or machine learning models" connecting to exchanges via APIs.
- C2 [tier a — rule-based/template]: 3Commas (cloud DCA/SmartTrade/TradingView signals), Pionex (exchange w/ built-in free Grid/DCA/Infinity-Grid bots), Cryptohopper (cloud, social-trading marketplace). "do what the user (or a template) tells them to do."
- C3 [tier b — ML-capable]: Freqtrade (open-source self-hosted Python; backtesting via Hyperopt; ML via FreqAI; community strategies e.g. NostalgiaForInfinity), Trality, Jesse AI — allow importing ML models.
- C4 [key limitation, verbatim]: classic bots "share a limitation: they do what the user (or a template) tells them to do and don't evaluate whether the trade should happen in the first place." (= the boundary vs agents.)
contradicts: none

## [P1-8] Coinbase Developer Platform + TechCrunch — Agentic Wallets & x402 / MCP (autonomous execution standard)
desc: Primary infra for the (d) tier — agents holding their own wallet, signing tx, paying for resources autonomously.
url: https://docs.cdp.coinbase.com/agentic-wallet/mcp/welcome ; https://techcrunch.com/2026/06/11/coinbase-debuts-mcp-for-agent-trading/ ; https://www.x402.org/
type: docs (primary, vendor) + news (TechCrunch)
published: docs 2026; TechCrunch 2026-06-11 / accessed: 2026-06-14
reliability: A (Coinbase docs primary) / B (TechCrunch)
why-this-tier: Coinbase CDP docs = primary spec for agentic wallet/MCP; TechCrunch = major outlet, 3-day recency.
claims:
- C1 [def, verbatim]: "Agentic Wallet MCP is an MCP server & companion wallet app that combines wallets, onramps, and payments via x402 into a single solution for agentic commerce" — agents "autonomously discover and pay for services without API keys."
- C2 [x402, verbatim]: "x402 is the purpose-built payments protocol for autonomous AI use cases... over 50M transactions"; embeds payments in HTTP — server returns HTTP 402 with payment requirements, agent wallet pays & resubmits.
- C3 [stack]: Agentic Wallets bundle MPC-secured wallet + x402 payment client + programmable spend controls + gasless rail on Base; one CLI install or MCP server. AgentKit = build wallets into agents.
- C4 [custody split]: consumer side (human holds keys; AI = on-chain ops assistant under progressive authorization) vs developer side (agent operates in own custody domain w/ broader autonomy).
- C5 [ecosystem 2025–26, from search]: Kraken open-source Rust CLI Nov 2025 (134 trading commands); Binance 7 modular agent skills Mar 2026; OKX Agent Trade Kit (60+ chains, 500+ DEXs); MetaMask AI agent wallet; Trust Wallet TWAK Agent Kit (25+ chains).
contradicts: none — corroborates P1-2 C3 / P1-5 C1 wallet-custody definition.
