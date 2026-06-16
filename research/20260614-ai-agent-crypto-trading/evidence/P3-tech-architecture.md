# P3 — 기술 아키텍처 (Technical Architecture) — Evidence Ledger

Topic: AI 에이전트로 코인을 거래하는 시장과 서비스 / Perspective P3 (technical architecture)
Accessed: 2026-06-14 (all entries). Recency window: 2024–2026.

Reliability key: A = code/docs/spec inspected directly; B = vendor capability claim (exists); C = secondary/news; D = vendor claim treated as truth-unverified.

---

## [P3-1] Autonomous Agents on Blockchains: Standards, Execution Models, and Trust Boundaries — academic framing of agent stack + limits
- url: https://arxiv.org/pdf/2601.04583
- type: academic preprint (arXiv:2601.04583v1) / published: 2025 (author Saad Alqithami) / accessed: 2026-06-14
- reliability: A (peer-style preprint, definitional framework) — for taxonomy; B-about-future for standards adoption claims
- why: Canonical four-layer model + the clearest enumeration of hard technical limits. Anchors the whole P3 narrative.
- claims:
  - C1 [fact]: Four core layers for blockchain autonomous agents: **Perception** (on/off-chain info gathering), **Reasoning** (LLM + logic decision-making), **Execution** (transaction generation + submission), **Custody** (key management + fund control). (verbatim layer names load-bearing)
  - C2 [fact, LIMIT]: "tension between 'reasoning' (inherently probabilistic) and 'execution' (requiring deterministic state transitions)" — LLM outputs non-deterministic → reproducible blockchain transactions difficult.
  - C3 [fact, LIMIT]: Latency — on-chain confirmation times create delays between agent decision and execution finality; problematic for time-sensitive ops.
  - C4 [fact, LIMIT]: Hallucination — LLMs generate plausible-but-false info → vulnerabilities when agents interact with smart contracts / external APIs.
  - C5 [fact, LIMIT]: MEV — agents susceptible to sandwich attacks and front-running during transaction submission.
  - C6 [fact]: Attestation — proving agent authenticity/provenance on-chain needs crypto solutions (ZK proofs, oracle attestations).
  - C7 [fact]: Identifies LACK of unified standards for agent deployment, custody protocols, trust-boundary definitions across heterogeneous chains.
- contradicts: none

---

## [P3-2] ElizaOS (elizaOS/eliza) GitHub repo — dominant open-source crypto agent framework, architecture
- url: https://github.com/elizaOS/eliza
- type: code repo + README (inspected) / published: framework launched Oct 2024; repo state v2.0.3 (May 20, 2026) / accessed: 2026-06-14
- reliability: A (source inspected)
- why: Most-deployed crypto agent framework; concrete perception→reasoning→execution mechanics via plugin/action/provider model.
- claims:
  - C1 [fact]: TypeScript/JS framework (TS ~39%, Python ~25%), **MIT license**; 297 releases, ~18.6k stars, 5.6k forks.
  - C2 [fact]: Three layers — Framework (`@elizaos/core`: runtime, message/memory/state primitives, **model-agnostic LLM abstraction**, action/provider/service registration), Agent (`@elizaos/agent`: `AgentRuntime` lifecycle, plugin loader, multi-agent orchestration), Application (`@elizaos/app-core`: Express API, Vite/React dashboard).
  - C3 [fact]: Agent loop = Perception (connectors + RAG retrieval) → Reasoning (LLM, configurable model) → Execution (action dispatch via registered handlers; state persisted in memory). The action/provider/evaluator primitives are the core abstraction.
  - C4 [fact]: Plugins: model providers (OpenAI, Gemini, Anthropic, Llama, Grok), connectors (Discord, Telegram, X, Farcaster, Bluesky), blockchain (Solana, EVM), trading integrations (Polymarket, Hyperliquid DEX, Solana on-chain tx, LP manager).
  - C5 [fact, context]: Rebranded from ai16z; multi-chain (Solana, Ethereum, Base, BNB). (Nov 11, 2025 Chainlink CCIP integration per [P3-3].)
- contradicts: none

---

## [P3-3] What is elizaOS (Gate crypto-wiki) — ecosystem scale, CCIP cross-chain
- url: https://www.gate.com/crypto-wiki/article/what-is-elizaos-a-comprehensive-guide-to-the-ai-agent-revolution-20260116
- type: exchange wiki / published: 2026-01-16 / accessed: 2026-06-14
- reliability: C (secondary) — corroborates [P3-2]
- why: Supplies ecosystem numbers + CCIP date.
- claims:
  - C1 [fact]: 90+ official plugins (Discord, X, Ethereum, OpenAI).
  - C2 [fact]: Nov 11, 2025 — ElizaOS integrated Chainlink CCIP enabling cross-chain agent operation (Ethereum, Base, BNB, Solana).
  - C3 [claim]: Described as "most widely deployed open-source agent framework in the crypto ecosystem."
- contradicts: none

---

## [P3-4] GAME by Virtuals — modular low-code agent framework (HLP/LLP planners)
- url: https://learn.bybit.com/en/ai/what-is-game-by-virtuals + https://www.bitget.com/academy/what-is-game-by-virtuals-game-and-how-does-it-work
- type: exchange academy / published: 2025 / accessed: 2026-06-14
- reliability: B-about-existence / C-about-detail
- why: Second major framework; distinctive two-tier planner architecture.
- claims:
  - C1 [fact]: GAME = "Generative Autonomous Multimodal Entities"; modular **low-code** framework on Base.
  - C2 [fact]: Two planners — **High-Level Planner (HLP)** and **Low-Level Planner (LLP)** define how agent thinks/decides/acts. Operates as a "decision-making engine" on foundation models, executing on goals + info + available functions.
  - C3 [fact]: Framework handles runtime, **wallet abstraction**, social-media connectors, tool-use API, memory/planning libraries; developer supplies personality, goals, tools.
  - C4 [context]: GAME token supply 1B; native to Virtuals Protocol (agent tokenization/launchpad).
- contradicts: none

---

## [P3-5] Olas / Open Autonomy (Autonolas) — multi-agent FSM services, on-chain registries
- url: https://docs.olas.network/open-autonomy/get_started/what_is_an_agent_service/ + https://www.gate.com/learn/articles/what-is-autonolas-olas/7162
- type: project docs (inspected) + learn article / published: docs current 2025–2026 / accessed: 2026-06-14
- reliability: A (docs) for architecture; C for token
- why: The "decentralized / deterministic multi-agent" alternative — distinct from single-LLM-loop frameworks.
- claims:
  - C1 [fact]: Open Autonomy (by Valory AG) builds **agent services**: off-chain autonomous services running as **multi-agent systems (MAS)** providing enhanced on-chain functionality.
  - C2 [fact]: Developers define service steps in an **FSM App** (finite-state-machine) as if a standalone app; consensus across agent instances gives crash-fault-tolerant, replicated/deterministic execution (vs single non-deterministic LLM).
  - C3 [fact]: On-chain registries register services, agents, and components as **NFTs**; primitives compose components→agents→services. Agent Registry + Service Registry.
  - C4 [context]: OLAS token = coordination mechanism pairing capital with code.
- contradicts: [P3-1 C2] partially — FSM/MAS consensus design is a deliberate engineering answer to the determinism problem.

---

## [P3-6] Model Context Protocol (MCP) for crypto/DeFi — tool-use standard, crypto servers
- url: https://github.com/TensorBlock/awesome-mcp-servers/blob/main/docs/finance--crypto.md + https://nexo.com/blog/what-is-mcp-ai-agents-crypto + https://www.bitget.com/activity-hub/agent-hub/mcp
- type: curated repo list (A) + vendor/news (B/C) / published: MCP launched late 2024 (Anthropic); listings 2025–2026 / accessed: 2026-06-14
- reliability: A for spec existence; B for individual server capability
- why: MCP is the standardized "how agents call crypto/DeFi tools" layer.
- claims:
  - C1 [fact]: MCP = open standard by **Anthropic, late 2024**; defines common interface for AI models to discover/access/interact with external tools + data sources.
  - C2 [fact]: Crypto MCP servers exist for price + multi-exchange trading, on-chain actions. **Bitget MCP Server** = 58 tools wrapping Bitget V2 REST API (trade/query/manage portfolio via natural language).
  - C3 [fact]: Solana Agent MCP server gives standardized interface to query balances, read tx history, manage wallets, execute Solana transactions programmatically.
  - C4 [claim]: "Over 20 live blockchain tools" already use MCP for price data, trade execution, on-chain automation. (D-about-exact-count)
- contradicts: none

---

## [P3-7] AI Agent Wallet complete guide (Cobo) — custody models, MPC, policy engines
- url: https://www.cobo.com/post/ai-agent-wallet-complete-guide
- type: vendor guide / published: 2026-05-07 / accessed: 2026-06-14
- reliability: B (vendor) — corroborated by [P3-8][P3-10]
- why: Clear taxonomy of custody + key-management for agents.
- claims:
  - C1 [fact]: Agent-controlled wallets use **HD wallets** + **MPC (key shares split across parties)** for key management.
  - C2 [fact]: **Policy engine** enforces transaction limits, whitelisted addresses, action permissions; auto-signs when agent meets predefined criteria (no manual approval).
  - C3 [fact]: Spectrum: self-hosted (full control, high complexity) vs managed (fast deploy, vendor lock-in). Names Cobo Agentic Wallet (enterprise security, policy controls, multi-chain).
  - C4 [gap]: Article (May 2026) does NOT discuss EIP-7702 session keys.
- contradicts: none

---

## [P3-8] Coinbase AgentKit + CDP Wallet API — "every AI agent deserves a wallet"
- url: https://github.com/coinbase/agentkit + https://docs.cdp.coinbase.com/agent-kit/welcome + https://www.npmjs.com/package/@coinbase/agentkit
- type: code repo + docs (inspected via search) / published: 2024–2025, Q1 update 2025 / accessed: 2026-06-14
- reliability: A-about-existence (repo) / B-about-capability
- why: Concrete agent-wallet + onchain-action SDK; framework- and wallet-agnostic.
- claims:
  - C1 [fact]: AgentKit = framework to let AI agents take onchain actions; **framework-agnostic and wallet-agnostic**.
  - C2 [fact]: CDP Wallet API provisions **custodial/server-side wallets programmatically** — API returns address + managed private key + signing surface; enterprise key custody via **MPC**; keys exportable for self-custody.
  - C3 [fact]: Wraps wallet in LangChain-compatible tools — agent calls structured actions: transfer, swap, deploy_token, deploy_nft, mint_nft, get_balance, read_contract.
  - C4 [fact]: CDP Smart Wallet API enables **gasless transactions** (agent transacts without holding ETH). Supports x402 agent-to-agent payment flows.
- contradicts: none — note: CDP server wallets are custodial-by-default, contrasting with TEE self-custody [P3-10].

---

## [P3-9] AI agents execute on-chain DeFi trades via intent-based architecture (1inch)
- url: https://1inch.com/blog/post/how-ai-agents-execute-on-chain-trades (redirected from blog.1inch.com)
- type: vendor blog / published: 2025–2026 / accessed: 2026-06-14
- reliability: B/C — corroborated by [P3-11]
- why: Best articulation of the "decide vs execute" split and solver/intent model.
- claims:
  - C1 [fact]: Intent-based: agent expresses an **intent** (desired outcome) rather than a raw transaction; **solvers/resolvers** compete to fulfill it (Fusion-style) → better pricing, lower slippage, MEV protection.
  - C2 [fact, decide-vs-execute]: AI agents automate execution of user-defined instructions; the agent decides WHAT, the solver network figures out HOW to execute on-chain.
  - C3 [fact]: User/agent signs an off-chain order; execution + settlement happen on-chain via solver — reduces direct exposure to front-running.
- contradicts: none

---

## [P3-10] TEE for AI agents — Phala/Newton verifiable autonomous custody + remote attestation
- url: https://phala.com/posts/Newton-x-Phala-Powering-Verifiable-AI-Agents-for-Autonomous-Finance + https://phala.com/solutions/ai-agents + https://messari.io/project/phala-network
- type: vendor posts + Messari profile / published: dstack audit May–Jun 2025; Newton launched on Base 2025 / accessed: 2026-06-14
- reliability: B-about-existence / D-about-truth (vendor); audit fact via Messari = C
- why: The mechanism for "humans literally cannot move the agent's funds" — strongest custody-autonomy model.
- claims:
  - C1 [fact]: Agent keypair **generated and stored inside the TEE** → agent securely controls its own on-chain wallet with cryptographic guarantee no one else (incl. operator) can access/override keys.
  - C2 [fact]: Each agent instance produces a **remote attestation proof, cryptographically signed by hardware** — on-chain contracts can verify "Agent X is running model Y in enclave Z" before accepting actions.
  - C3 [fact]: Newton (Base, 2025) delegates on-chain tasks (DCA, yield farming, DAO voting) to TEE agents governed by cryptographic rules; combines TEE + on-chain verification (incl. ZK) so every action is authorized + auditable.
  - C4 [fact]: Phala dstack (confidential containers via TEE) audited by zkSecurity May–Jun 2025; "zero trust compute" via secure boot + cryptographic measurements + remote attestation (hardware→app chain of trust).
- contradicts: [P3-8 C2] — TEE = true self-custody/non-custodial vs CDP custodial server wallets. The OKX/Phala TEE model claims even the operator cannot access keys.

---

## [P3-11] Agentic trading + 7 on-chain-settlement patterns (decide→commit→verify→settle)
- url: https://medium.com/@Quaxel/7-ai-agent-patterns-built-on-on-chain-settlement-b448155edaf9 + https://wundertrading.com/journal/en/agentic-trading
- type: practitioner blog / published: 2026 / accessed: 2026-06-14
- reliability: C
- why: Pattern vocabulary for the agent pipeline + human-in-the-loop interrupts.
- claims:
  - C1 [fact, pattern]: Core pattern = **Decide (agent) → Commit (on-chain) → Verify (oracle/humans/tests) → Settle (final)**.
  - C2 [fact]: For high-stakes/irreversible actions (transfer funds, deploy code) orchestration includes "interrupt" signals — workflow pauses for human approval (human-in-the-loop).
- contradicts: none

---

## [P3-12] Backtesting / overfitting / look-ahead bias / hallucination limits (multi-source)
- url: https://www.blockchain-council.org/cryptocurrency/backtesting-ai-crypto-trading-strategies-avoiding-overfitting-lookahead-bias-data-leakage/ + https://arxiv.org/html/2602.14233v1 (Look-Ahead-Bench) + https://arxiv.org/pdf/2209.05559 (DRL backtest overfitting)
- type: practitioner guide + 2 academic / published: 2022 (DRL paper), 2026 (bias bench), 2025 guide / accessed: 2026-06-14
- reliability: A (academic) / C (guide)
- why: The empirical "why backtests lie" + LLM-specific look-ahead memorization.
- claims:
  - C1 [fact, LIMIT]: Overfitting + look-ahead bias + data leakage can make almost ANY strategy appear profitable in simulation → inflated simulated returns that collapse in live markets.
  - C2 [fact, LIMIT, LLM-specific]: LLMs may "memorize" historical financial time-series in training corpus → look-ahead bias artificially inflating backtest results; **Look-Ahead-Bench** is a standardized benchmark measuring this in point-in-time LLMs.
  - C3 [fact, LIMIT]: Training regimes penalizing abstention statistically force hallucination — model guesses with high confidence once past reliable knowledge → in finance, excessive/uninformative certainty.
  - C4 [fact]: Five recurring financial-LLM biases: look-ahead, survivorship, narrative, objective, cost — compound into "illusion of validity."
  - C5 [mitigation]: Forward testing / walk-forward on unseen conditions mitigates overfitting + look-ahead (DRL paper proposes practical anti-overfitting protocol).
- contradicts: none

---

## [P3-13] EIP-7702 + EIP-7702 session-key delegation for agent execution
- url: (synthesized from [P3-1] first WebSearch result set) https://coincub.com/blog/crypto-ai-agents/ + ethereum.org/ai-agents
- type: news + project page / published: 2026 / accessed: 2026-06-14
- reliability: C — capability/standard exists (B-about-existence)
- why: Mechanism for scoped, time-bounded delegated permission to an agent (mid-ground between custodial and full self-custody).
- claims:
  - C1 [fact]: **EIP-7702** lets a standard EOA temporarily act as a smart contract for a single transaction — a human grants temporary, highly restricted permission to an AI agent to execute a specific trade before the permission expires (session keys / scoped delegation).
  - C2 [fact]: x402 protocol = agent-to-agent payment flow standard; programmatically controlled wallets purpose-built for agents managing assets without human authorization loops.
- contradicts: none
