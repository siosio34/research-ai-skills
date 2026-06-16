# P1 — Definition & Spectrum: Notes

Perspective: 정의·스펙트럼. Accessed 2026-06-14. Sources read: 8 (5 full-fetch + 3 search-synthesis). Reliability skew B/C; one A (Coinbase CDP docs primary).

## THE SPECTRUM (4 tiers) — the core deliverable

| Tier | Name | Decision logic | Custody | Examples | Evidence |
|------|------|----------------|---------|----------|----------|
| (a) | Classic rule-based bots | Deterministic if-then templates; "executes a strategy"; doesn't decide IF a trade should happen | User's exchange via API key (no wallet held) | 3Commas, Cryptohopper, Pionex, Bitsgap, HaasOnline, Hummingbot, Gunbot | P1-2 C6, P1-7 |
| (b) | ML / quant bots | Statistical/ML models, backtested; still user-defined objective | User-hosted / API | Freqtrade (FreqAI), Trality, Jesse AI | P1-7 C3 |
| (c) | LLM-based "agentic" / DeFAI | LLM reasons over multi-modal inputs, chooses tools, adapts strategy; "may decide the strategy" | Often still human-key w/ progressive authorization | Wayfinder, HeyAnon, Bankr, aixbt; frameworks ElizaOS, Virtuals/GAME, Olas | P1-3 C3, P1-5 C2/C3, P1-1 |
| (d) | Fully autonomous on-chain agents | Goals not rules; persistent memory; signs & submits tx without per-trade approval | Holds/controls own wallet (MPC), own custody domain | Coinbase Agentic Wallets, Trust Wallet TWAK, OKX Agent Trade Kit | P1-2 C2/C3, P1-5 C1, P1-8 |

Boundary line between (a/b) and (c/d): autonomy over the DECISION + wallet custody. "A bot executes a strategy; an agent may decide the strategy" (P1-3 C3). "The agent owns or controls a wallet, signs and submits transactions, and operates without per-trade human approval" (P1-2 C3).

## KEY DEFINITIONS (answers KQ3)
- **DeFAI** = DeFi + AI; "a fusion of AI and DeFi that leverages intelligent algorithms to enhance onchain financial systems" (P1-1 C1). Emerged late 2024 (P1-5 C2). Adds a "decision layer" on top of already-autonomous smart-contract DeFi (P1-1 C5).
- **Agentic finance / on-chain agent** = "autonomous software that hold wallets, analyze market data, and execute on-chain transactions without per-action human approval" (P1-5 C1).
- **Agent framework** = dev stack to build/own/monetize agents: ElizaOS (open-source, no native token), Virtuals Protocol + GAME (launchpad+framework, $VIRTUAL on Base, 18k+ agents), Olas/Autonolas, plus generic LangGraph/AutoGen (P1-6, P1-2 C7).
- **"Shells"** = Wayfinder's transaction-executing sub-agents (P1-4 C3).
- **Execution standard (d)** = x402 (HTTP-402 payment protocol, 50M+ tx) + MCP servers + AgentKit/Agentic Wallets (P1-8).

## ANSWERS TO KEY QUESTIONS
- KQ1 (what it means + spectrum): see 4-tier table. Term spans from glorified cron-job bots to wallet-holding autonomous agents — most confusion comes from collapsing these.
- KQ2 (agent vs bot): 4 differentiators — (1) goals not rules, (2) multi-modal inputs (news/social/governance not just price), (3) persistent memory, (4) wallet custody + per-trade autonomy (P1-2 C2/C3). Bots don't "evaluate whether the trade should happen" (P1-7 C4).
- KQ3 (term use/abuse): peaked ~$16B cap late-2024, crashed >90% (P1-4 C1). "Most projects were just wrappers around fine-tuned/prompt-engineered OpenAI/Anthropic models" (P1-4 C4); "same five ideas (wallets, launchpads, trading bots) repackaged as innovation" — Shaw Walters, Eliza Labs (P1-5 C4). Reality check: narrow agents work; fully-autonomous multi-step finance fails 60–80% (IBM), 84% of retail AI-tool users lost money 2025, compound-error problem (P1-5 C5/C6/C7).

## LEARNINGS
- The "AI agent" label is heavily abused; rigorous reports should anchor on the 4-tier spectrum and the autonomy+custody axes.
- Industry split into "consumer side" (human keeps keys, AI = assistant) vs "developer side" (agent in own custody) — useful framing for P1 (P1-8 C4).
- 2025 = "DeFAI Act One" (hype/crash); 2026 = "Act Two" / specialized narrow agents + exchange-grade agent SDKs (Kraken, Binance, OKX, Coinbase) — infra maturing even as token speculation cooled.
- Market-size figures are inconsistent (selection of token basket + date): ~$16B peak (P1-4) vs $25–28B H1 2026 (P1-3). Flag for P-market perspective; do not present as single number.

## OPEN FOLLOW-UPS (hand to other perspectives)
- gate.com 4-frameworks page returned 403 — framework deep-dive incomplete (got via secondary). For P-tech/landscape.
- Quantify the (a)/(b) classic-bot market size vs (c)/(d) agent market — for P-market.
- Regulatory/custody-liability of tier (d) self-custodial agents — for P-risk/regulation.
- aixbt / Virtuals tokenomics & sustainability — for P-market/risk.
