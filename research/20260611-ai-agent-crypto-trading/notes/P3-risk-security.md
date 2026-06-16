# Notes — P3 risk-security (KQ4)

Defensive framing only. For a developer deciding whether/how to adopt. Not an attack guide.

## (1) Technical risks of LLM agents handling money

### Hallucination / non-determinism → bad orders
- LLMs are non-deterministic: same prompt → different outputs; can fabricate plausible prices/trends with no grounding data [P3-14 C1]. In an order-placing loop this means non-reproducible and occasionally invented decisions.
- Treating agent state/positions as LLM "memory" is itself a vulnerability — it should be a structured tool-exposed store, not free-form context [P3-14 C3].
- Field-level caution: of 77 LLM-trading-agent studies only 19 met minimal empirical standards; 1 documented transaction costs; none fully reproducible [P3-14 C2]. So "the agent works" claims are largely unverified (feeds SKEPTIC/P2).

### Prompt injection via ingested news/social data — DEMONSTRATED IN LAB
- Princeton "AI Agents in Cryptoland" (2025-03) demonstrated indirect prompt injection via X replies causing an unauthorized ETH transfer on mainnet against ElizaOS; plus direct injection and a novel memory-injection attack [P3-1 C1].
- Prompt-based defenses are insufficient: verbatim "prompt-based defenses are insufficient, as malicious inputs can corrupt an agent's stored context" [P3-1 C2]. XML-tagging untrusted data failed [P3-1 C5].
- Memory injection is cross-platform: a poisoned history via Discord propagates to every platform sharing the memory DB; "a single successful manipulation... can compromise the integrity of the entire system" [P3-1 C3]. ElizaOS bots managed >$25M [P3-1 C4].
- This is the central technical finding: agents that ingest untrusted external text (news, social, tool outputs) and can move funds are exploitable, and prompts alone don't fix it.

### Documented agent-wallet/key compromise — EXPLOITED IN WILD
- AIXBT (2025-03-18): attacker got unauthorized dashboard access and "queued two fraudulent prompts" instructing the agent to transfer funds; 55.5 ETH (~$106K) stolen [P3-2 C1,C2]. Real-world abuse via a control surface, not a model-internals failure per team [P3-2 C3]. Token dropped ~16-20%.
- Note distinction: ElizaOS = lab-demonstrated injection; AIXBT = in-wild exploit of an admin/control surface (still a prompt-channel abuse).

### API key leakage patterns + exchange security practices
- 3Commas leak (2022-12): user Binance/KuCoin API keys+secrets leaked; ZachXBT confirmed 44 cases / $14.8M as a floor [P3-6 C1,C2]. Canonical bot key-leak event (pre-2025, tagged stale).
- Exchange/platform mitigations [P3-6 C3, P3-7]: IP allowlist (restrict key to known IPs), keep WITHDRAW permission disabled, role-scoped permissions (analytics ≠ trade), unique key per tool, quarterly rotation, revoke unused keys, alerts on out-of-parameter trades.

## (2) Market risks
- Backtest overfitting is the top pitfall; heuristic: Sharpe drops >40% or drawdown doubles out-of-sample = overfit [P3-12 C3].
- Fees/slippage/funding eat returns: a 180% backtest became a 12% loss after adding Binance 0.1% per-side fee — fees reversed the sign [P3-12 C1]. Slippage 0.05-0.30% normally, worse in stress; claim that 73% of auto-traders lose money in 6 months [P3-12 C2]. (Vendor/edu numbers — directional, mark uncertain.)
- Flash crashes / volatility: CFTC stresses AI "can't predict the future or sudden market changes" [P3-3 C1].
- MEV/sandwich on onchain agents: >95k ETH sandwiches Nov2024-Oct2025, ~$60M/yr; one trader lost >$215K in <8s on a USDC→USDT swap; Solana bots took $370-500M over 16mo [P3-11]. Mitigation: private mempools, tight dynamic slippage limits.

## (3) Fraud landscape ("AI trading bot" scams)
- Pattern (CFTC) [P3-3 C2]: guaranteed/100% returns, 100% win rate, "no experience needed," influencer promotion, new domains, fake demo-account balances. Largest figure: Mirror Trading International $1.7B / 23,000 victims, "proprietary bot," fake MetaTrader demos [P3-3 C3].
- US 2025 enforcement: SEC PR 2025-144 — $14M, fake platforms + AI "investment clubs," fabricated AI-generated tips on WhatsApp [P3-4]. SEC v. Nathan Fuller (TX) — $12.3M AI-bot fraud, 40-50%/30-45d, "guaranteed" >100% in 21d; part of a 2025 crackdown wave [P3-5].
- Korea 사례:
  - "AI 자동매매 원금보장" Papaco(파파코): 280 victims, 23B KRW (~$17M), fake app showing fabricated profits, influencer marketing; indicted 2025-07; earlier defendants got 8-12yr [P3-8]. Red flags: "AI 자동매매" + "원금 손실 없음."
  - 투자리딩방 (Busan): 118 arrested/28 detained, 284 victims, 24.5B KRW, laundered via USDT; "원금과 고수익 보장" [P3-9].
  - FSS consumer alert 2025-10-29: SNS 리딩방, small early "wins" to build trust then tiered upsell + pump-dump (-85% in a day) [P3-10].
- Red flags consolidated: guaranteed/no-loss returns, "AI"/proprietary-bot mystique, fake apps/demo balances, influencer + private-chat funnel, small initial payouts, pressure to scale deposits, withdrawal friction.

## (4) Documented mitigations
- Paper trading: Freqtrade dry_run=true simulates orders, no real exchange orders [P3-13 C1].
- Position limits: Freqtrade one-position-per-pair, refuses entry without stoploss room (5% reserve) [P3-13 C2].
- Kill switch: Hummingbot kill switch stops bot at profit/loss threshold [P3-13 C3].
- Human-in-the-loop: Telegram /stopentry + /forceexit all [P3-13 C2].
- Key scoping/sandboxing: withdrawal-disabled keys, IP allowlist, role-scoped + unique keys, rotation [P3-7].
- For LLM agents specifically [P3-1 C6]: don't rely on prompt defenses; use address whitelisting + out-of-band human confirmation for transfers; keep keys/wallets out of agent reach behind authenticated tools; structured state store not LLM memory [P3-14 C3].

## Contradictions / hype flags
- Vendor "AI bot" performance claims vs reproducibility reality: only 1 of 77 studies documented transaction costs, none fully reproducible [P3-14 C2] — undercuts most marketed return figures (cross-ref P2/SKEPTIC).
- ElizaOS creator framing ("agents don't hold keys directly, tools are auth-gated") vs Princeton finding that memory injection bypasses such auth layers [P3-1 C3] — note as conflict; higher-tier (A, Princeton) wins main line.
- P3-12 friction stats are vendor/edu (tier C) — directionally consistent with academic transaction-cost concern [P3-14] but specific percentages unverified.
- 3Commas is self-interested on its own incident [P3-6]; ZachXBT independent figure is the load-bearing number.
