# P5 — Risks & Criticism — Notes (as of 2026-06-14)

## Top learnings
1. **The substance gap is documented academically.** "Paper Agents, Paper Gains" (arXiv 2605.29174, 2026-05-27; Pantera/Stanford/IC3/Ava Labs) is the spine: of agents analyzed, only ~30% actually trade autonomously; users lost $191.7M while treasuries held paper gains; market-cap-to-AUM ratios >10,000x. This converts "vaporware" from opinion to peer-reviewable finding. (P5-1, P5-2)
2. **The biggest flagship may be a fraud, per litigation.** AI16Z/ElizaOS $2.6B class action alleges the "autonomous AI agent" was managed manually and the name deliberately impersonated a16z. Token crashed 99.9%. This is the cleanest "AI-washing / marketing wrapper" case. (P5-4)
3. **Prompt injection of trading agents is real, not theoretical.** Grok/Bankrbot drain (2026-05-04, ~$150–200K, OECD-logged) used an NFT to escalate permissions + Morse-code encoding to bypass safety filters. The attack surface is the AI's reasoning, not the contract. (P5-3, P5-12)
4. **The sector had a textbook hype-bubble drawdown.** ~$15B → ~$4.5B market cap; 93% average token decline (2x worse than SOL). Survivorship bias is severe — current "recovery" narratives cherry-pick survivors. (P5-6, P5-7)
5. **Even bullish users don't trust autonomy.** 63.6% refuse to let AI trade their capital autonomously; "co-pilot yes, captain no." (P5-8)
6. **Security firms (SlowMist, CertiK) treat agent wallets as a new exploit class** — supply-chain "malicious skills," privilege escalation, prompt injection. The very existence of new frameworks signals current deployments are unsafe. (P5-10)

## Ranked risks (severity × likelihood × documentation)
1. **Vaporware / AI-washing** — agents that don't autonomously trade; manual ops marketed as AI. Best-documented (academic + litigation). HIGH.
2. **Prompt injection / excessive agency on wallet-enabled agents** — real incidents, encoding defeats filters. HIGH and rising.
3. **Rug pulls / token-supply dilution in launchpad space** — AI16Z 10x supply migration; 99.9% crashes. HIGH.
4. **Hype-bias / drawdown blowups** — 93% avg loss; whale extraction ($39M single trader). HIGH for retail.
5. **Supply-chain "malicious skills" / MCP poisoning** — CertiK flags as primary vector at scale. MEDIUM-HIGH, emerging.
6. **Market-structure amplification** — wash trading, spoofing, herding/flash crashes. MEDIUM, mostly modeled not yet documented at scale.
7. **Social-account hijack to pump scam tokens** — AI16Z founder hack. MEDIUM.
8. **LLM hallucination → bad trades** — admitted by ElizaOS ("LLMs cannot trade well"). MEDIUM, under-quantified.

## Weakest bull claims (attack these in the report)
- "Autonomous AI hedge funds earn returns for token holders" → refuted: net user losses $191.7M, only ~30% actually autonomous (P5-1).
- "AI agents are crypto's defining growth narrative" → 93% drawdown, $15B→$4.5B (P5-6).
- "Giving agents wallets is safe with guardrails" → Morse-code injection bypassed guardrails; NFT permission escalation (P5-3).
- "Token valuation reflects fundamentals" → market-cap-to-AUM >10,000x (P5-1 C6).

## Open follow-ups (depth not yet fully closed)
- Quantified hallucination/bad-trade loss data for specific agents (only qualitative admission so far).
- Whether SlowMist's 5-layer framework has been independently tested/adopted post-2026-Q1.
- Specifics of the $500K router/tool-call drain (P5-12) — primary source and date.
- Status/outcome of the AI16Z class action (filed Apr 2026; no ruling yet at access date).
- aixbt-specific manipulation incidents (searched; found general manipulation framing but no single hard incident yet — candidate for cross-check with other perspectives).

## Cross-perspective contradictions to flag
- A bull/recovery source claims sector tripled to $22.6–27B by May 2026 (reframing drawdown as a "purge of zero-usage tokens"). This is partly true but is survivorship-biased framing — note tension with P5-6.
