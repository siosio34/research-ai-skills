# P3 — 기술 아키텍처 — Notes (learnings, follow-ups, tagged answers)

Accessed 2026-06-14. Evidence IDs → P3-tech-architecture.md.

## LEARNINGS (synthesis)

1. **Canonical 4-layer stack is well-established** [P3-1]: Perception → Reasoning → Execution → Custody. Every framework maps onto it. Use this as the report's spine.

2. **Two framework philosophies, not one** —
   - Single-LLM-loop frameworks: **ElizaOS** [P3-2/3] (TS, MIT, plugin/action/provider, 90+ plugins, multi-LLM, multi-chain via CCIP) and **Virtuals GAME** [P3-4] (low-code, HLP/LLP two-tier planner, wallet abstraction, agent tokenization on Base). These are probabilistic, fast to ship.
   - **Deterministic multi-agent**: **Olas/Open Autonomy** [P3-5] uses FSM Apps + multi-agent consensus (MAS) + on-chain NFT registries — a deliberate engineering answer to the LLM-determinism problem [P3-1 C2]. This contrast is a strong report beat.

3. **MCP = the standardized tool-use layer** [P3-6]: Anthropic open standard (late 2024). Crypto MCP servers (Bitget 58 tools, Solana Agent, multi-exchange) let agents discover + call trading/on-chain tools uniformly. MCP is the "hands," LLM is the "brain."

4. **Custody is a 3-way spectrum** — the report's most important technical distinction:
   - CEX API keys (off-chain, simplest, counterparty + key-leak risk; Bitget MCP exemplifies).
   - **Custodial/server wallets**: Coinbase CDP/AgentKit [P3-8] — MPC-managed keys, programmatic provisioning, gasless smart wallets, structured actions (transfer/swap/deploy). Convenient but operator holds keys.
   - **Non-custodial / agent-controlled**: MPC + policy-engine wallets (Cobo [P3-7]) and **TEE self-custody** (Phala/Newton/OKX [P3-10]) where keys are generated INSIDE the enclave so even the operator cannot move funds; remote attestation proves "agent X runs code Y in enclave Z" on-chain.
   - Mid-ground: **EIP-7702 session keys** [P3-13] = scoped, time-bounded, expiring delegation to an agent.

5. **"Decide vs execute" split is real architecture, not just rhetoric** [P3-9][P3-11]: agent decides the INTENT; solver/resolver networks (1inch Fusion-style) compete to EXECUTE on-chain → better price, MEV protection. Pattern: Decide → Commit → Verify → Settle, with human-in-the-loop "interrupt" for irreversible actions.

6. **TEE remote attestation is the trust primitive** [P3-10] that makes "verifiable autonomous custody" possible — Phala dstack audited by zkSecurity May–Jun 2025; pairs hardware-signed attestation with on-chain (incl. ZK) verification.

7. **Hard technical limits cluster into five** [P3-1][P3-12]:
   - (a) Determinism gap — probabilistic LLM vs deterministic chain state [P3-1 C2].
   - (b) Latency — block confirmation vs time-sensitive trades [P3-1 C3].
   - (c) Hallucination/overconfidence — abstention-penalizing training forces confident guessing [P3-12 C3].
   - (d) Key security / custody trust boundary [P3-1 C4, P3-10].
   - (e) Backtest overfitting + look-ahead bias — incl. LLM corpus memorization (Look-Ahead-Bench) [P3-12 C1/C2]; mitigate via walk-forward/forward testing [P3-12 C5].
   - Plus MEV/front-running [P3-1 C5] (partly solved by intent/solver model [P3-9]).

## TAGGED ANSWERS to KEY QUESTIONS

- **Q1 (end-to-end how it works)**: ANSWERED. Perception (connectors/RAG + on-chain data + oracles like Pyth/Chainlink + social/sentiment) → Reasoning (LLM, often multi-agent role-split: TA/on-chain/macro/sentiment) → Execution (MCP tools or intent→solver) → Custody (CEX API / MPC server wallet / TEE self-custody). [P3-1,2,6,9]

- **Q2 (frameworks/infra)**: ANSWERED. ElizaOS (plugin runtime, MIT) [P3-2/3]; Virtuals GAME (HLP/LLP, wallet abstraction) [P3-4]; Olas (FSM multi-agent, on-chain registries) [P3-5]; TEE (Phala/Newton — enclave key-gen + attestation) [P3-10]; MCP (Anthropic tool-use standard + crypto servers) [P3-6]; Coinbase AgentKit/CDP (agent wallets + onchain actions) [P3-8].

- **Q3 (hard limits)**: ANSWERED. See learning #7 + [P3-1][P3-12].

## OPEN FOLLOW-UPS (for lead / other perspectives)
- [ ] Concrete latency numbers (ms LLM inference + block time) — not quantified in sources; would strengthen.
- [ ] Real incident data: agent key compromise / prompt-injection-into-trade exploits (overlap with P-risk perspective).
- [ ] OKX Agentic Wallet + MetaMask agent wallet primary-source docs (only via secondary here).
- [ ] Quantitative backtest-vs-live performance gap for shipped agents (CryptoTrade arXiv 2407.09546 is a lead).
- [ ] Oracle specifics: how Pyth/Chainlink Data Streams feed agents low-latency price (named but not deep-dived).

## SOURCE QUALITY NOTE
13 sources; mix of A (arXiv standards paper, ElizaOS repo, Olas docs, AgentKit repo, backtest academic) and B/C/D (vendor custody/TEE claims flagged). Vendor autonomy/security claims (Phala, Cobo, Coinbase) marked B-existence / D-truth — not independently verified beyond the zkSecurity audit mention.
