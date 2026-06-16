# VERIFY: ai16z/ElizaOS market cap + AI agent sector cap

Claim under test:
1. "ai16z/ElizaOS 토큰은 정점 시총 ~$2.5B에서 2026-06-13 현재 시총 약 $549K로 -99.98% 사실상 전손."
2. "AI 에이전트 토큰 섹터는 정점 $15-20B에서 현재 ~$3.34B로 약 -79%."

Verdict: **PARTIALLY-CONFIRMED / MISLEADING on #1** — the $549K is a stranded legacy contract, not the live project token.

---

## [V1-1] CoinGecko ai16z (legacy AI16Z contract)
- url: https://www.coingecko.com/en/coins/ai16z
- type: data
- published: live page / accessed: 2026-06-13
- reliability: HIGH (primary aggregator)
- claims [fact]: Price $0.0005010; Market Cap $549,217; FDV $549,217; circ supply 1,099,900,505; ATH $2.47 on 2025-01-02. Page banner: "AI16Z (AI16Z) has been rebranded to ElizaOS (ELIZAOS). They migrated from their old contract to a new contract." 24h vol only ~$9.2K (near-dead liquidity).

## [V1-2] CoinGecko ElizaOS (live ELIZAOS contract — the real token)
- url: https://www.coingecko.com/en/coins/elizaos
- type: data
- published: live page / accessed: 2026-06-13
- reliability: HIGH
- claims [fact]: Price $0.0007150; Market Cap $5,349,501 (circulating); FDV $6,748,426; circ supply 7,482,200,000; total 9,438,838,138; max 11,000,000,000. Rebranded from AI16Z ~7 months prior (Nov 2025). ATH (mcap) ~$10.86M reached 2025-11-07 (post-migration ATH, not the ai16z peak).

## [V1-3] Bitget / Binance / Crypto.com / Mudrex — swap mechanics
- url: https://www.bitget.com/support/articles/12560603842595 ; https://crypto.news/binance-announces-support-for-ai16z-token-swap-to-elizaos/ ; https://mudrex.com/blog/token-rebranding-of-ai16z-to-elizaos/
- type: data (exchange notices)
- published: Nov 2025 / accessed: 2026-06-13
- reliability: HIGH (multiple independent exchanges corroborate)
- claims [fact]: Holder swap ratio 1 AI16Z → 6 ELIZAOS. Total supply expands 1.1B → 11B (the extra 4 of every 6 tokens go to a "Generative Treasury", NOT to holders). Migration window 2025-11-06 18:00 UTC → 2026-02-04 (90 days). Multichain (Solana/ETH/Base/BSC).

## [V1-4] CoinGecko AI Agents category
- url: https://www.coingecko.com/en/categories/ai-agents
- type: data
- published: live page / accessed: 2026-06-13
- reliability: MEDIUM-HIGH (number is real; category membership is CoinGecko-curated/arbitrary)
- claims [fact]: AI Agents category total mcap $3.34B, +6.3% 24h, 631 tokens.

## [V1-5] Sector decline corroboration (independent)
- url: https://beincrypto.com/crypto-ai-agents-market-cap-falls/ ; https://crypto.news/ai-agent-market-cap-down-to-6-6b-as-top-tokens-market-caps-bleed-in-double-digits/ ; https://medium.com/@superex/...854ebd71ac66
- type: news
- published: early-mid 2026 / accessed: 2026-06-13
- reliability: MEDIUM
- claims [fact]: AI agent sector down 65-67% from peaks; one source cites cap dropping to ~$6.6B at an earlier point. Confirms a large drawdown narrative but exact peak ($15-20B) and current ($3.34B) are CoinGecko-category-dependent and vary by source/date.

---

## Analysis / why claim #1 is misleading

- The $549K figure is the **abandoned legacy AI16Z contract**. Holders migrated 1:6 into ELIZAOS during Nov 2025–Feb 2026. The legacy contract is a near-zero-liquidity ghost (24h vol ~$9K). Quoting it as "the project's current market cap" overstates the collapse.
- The economically honest comparison: peak ai16z mcap ~$2.5–2.7B (ATH $2.47 × ~1.1B, Jan 2025) vs **live ELIZAOS circulating mcap ~$5.35M today**. That is **~-99.8%**, still a near-total collapse — but the corrected current number is **~$5.3M, not $549K** (a ~10x difference).
- Per-holder dilution caveat: a holder got 6 ELIZAOS per AI16Z, but 4/6 of new supply went to treasury, so holder share of value is diluted vs a clean 1:1 swap. Even so, "$549K / -99.98%" double-counts the collapse by pointing at the dead contract.
- Sector #2: $3.34B current is verified on CoinGecko; -79% from $15-20B peak is directionally right and roughly corroborated (other sources say -65–67% over shorter windows), but the figure is entirely dependent on CoinGecko's arbitrary 631-token "AI Agents" category and which peak date is chosen. Should be stated as "by CoinGecko's AI Agents category."
