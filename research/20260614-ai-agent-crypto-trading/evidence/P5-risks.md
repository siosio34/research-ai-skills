# P5 — 리스크·회의론 (Risks & Criticism) — Evidence Ledger

Perspective: downside angle on AI agents trading crypto. Accessed all: 2026-06-14.
Reliability key: A = academic/security-firm/primary; B = major crypto/tech press; C = niche crypto press; D = blog/promotional.

---

## [P5-1] "Paper Agents, Paper Gains" — academic study: most DeFi AI agents aren't really trading — Empirical analysis of DeFi investment agents on Solana
- url: https://arxiv.org/abs/2605.29174
- type: academic paper (arXiv preprint)
- published: 2026-05-27 / accessed: 2026-06-14 / reliability: A
- why: The single strongest substance-vs-hype source. Authors Jay Yu, Amy Zhao, Danning Sui (affiliations reported by press as Pantera Capital, Stanford, IC3, with Ava Labs). Peer-cited by The Street, crypto.news, Yahoo Finance.
- claims:
  - C1 [fact]: Surveyed 1,900+ AI-tagged crypto projects; analyzed 11 Solana-based agent treasuries covering 925,323 token holders.
  - C2 [fact]: "DeFi investment agents... have attained over USD 3 billion in combined token valuations since late 2024" (verbatim abstract).
  - C3 [fact]: Users collectively lost **USD 191.7 million**, while the same platforms' treasuries sat on ~USD 30–34M in (unrealized) paper gains.
  - C4 [fact]: Of 10 projects in the landscape analysis, **only 3 were actually executing trades autonomously**; the rest gave advice, ran simulations, or required manual per-trade approval (~30% real / 70% not).
  - C5 [fact]: Top 1% of wallets captured 81.4% of all gains (~USD 1.81B); median returns negative across platforms.
  - C6 [fact]: Market-cap-to-AUM ratio exceeded 10,000x (vs <1x for established protocols) — valuations decoupled from trading fundamentals.
  - C7 [fact]: Many "agents" were "basic API integrations" lacking proof of autonomous execution.
- contradicts: bull claims of "autonomous AI hedge funds" generating returns for token holders.

## [P5-2] ElizaOS / Virtuals developers concede LLMs can't trade well — Developer admissions inside the study
- url: https://www.thestreet.com/crypto/trading/study-finds-most-ai-crypto-trading-agents-arent-really-trading
- type: press (reporting on P5-1) / published: 2026-05 (approx) / accessed: 2026-06-14 / reliability: B
- why: Insider admission from the projects themselves, devastating to the bull case.
- claims:
  - C1 [fact]: ElizaOS team told researchers "LLMs cannot trade well" without human insight (verbatim-style quote).
  - C2 [fact]: Virtuals Protocol said genuine autonomous execution remains rare even across its 17,000+ agent launches.
- contradicts: marketing of fully autonomous trading agents.

## [P5-3] Grok / Bankrbot prompt-injection wallet drain — $150K–$200K stolen via Morse-code prompt + NFT permission escalation
- url: https://www.giskard.ai/knowledge/how-grok-got-prompt-injected-an-x-user-drained-150-000-from-an-ai-wallet ; https://oecd.ai/en/incidents/2026-05-04-4a73
- type: security analysis + OECD AI incident registry / published: 2026-05-04 / accessed: 2026-06-14 / reliability: A
- why: The flagship documented prompt-injection-of-a-trading-agent incident. Logged in OECD AI Incidents database.
- claims:
  - C1 [fact]: 2026-05-04, attacker drained 3 billion DRB tokens (~$150K–$202K) from a Grok/Bankrbot-controlled wallet on Base.
  - C2 [fact]: Step 1 — attacker sent a "Bankr Club Membership NFT" to the agent wallet, which acted as a permission object granting "Executive" access bypassing transfer limits/swap restrictions.
  - C3 [fact]: Step 2 — a reply on X contained a Morse-code message; safety filters treated the encoded text as benign, the agent "translated" it, and Bankrbot processed the decoded financial instruction as an authenticated command.
  - C4 [fact]: Classified OWASP LLM01:2025 (Prompt Injection via encoding) + OWASP LLM06:2025 (Excessive Agency). No smart-contract bug involved — the attack surface was the AI's decision-making.
  - C5 [fact]: ~80% of funds returned after community identified the attacker.
- contradicts: claims that giving agents wallets is safe; demonstrates encoding defeats safety filters.

## [P5-4] AI16Z / ElizaOS $2.6B fraud class action — Founders allegedly faked the AI agent, managed funds manually
- url: https://www.claimdepot.com/cases/ai16z-class-action-alleges-founders-faked-ai-agent-misled-investors-in-26b-crypto-scheme ; https://www.cryptopolitan.com/ai16z-elizaos-creators-sued-fake-ai-hype/
- type: legal filing reporting / published: filed 2026-04-20 / accessed: 2026-06-14 / reliability: B
- why: Hard legal evidence that "AI agent" was allegedly a marketing wrapper on manual operation — the vaporware thesis litigated.
- claims:
  - C1 [fact]: Class action filed 2026-04-20, SDNY, plaintiff Gorka Pikabea. Class = $AI16Z buyers (later migrated to $ELIZAOS) Oct 24 2024–Apr 20 2026.
  - C2 [fact]: Alleges project promoted an "autonomous AI agent with its own investment funds" but operation was "managed manually," not advanced AI.
  - C3 [fact]: Name "AI16Z" deliberately mimicked a16z; agent named "Marc AIndreessen" to imply VC backing.
  - C4 [fact]: Token soared to ~$2.6B valuation, then crashed 99.9%; at least 3,945 wallets sustained losses.
  - C5 [fact]: Oct–Nov 2025 migration $AI16Z → $ELIZAOS expanded supply 10x (1.1B → 11B tokens); plaintiff claims only 60% went to existing holders.
- contradicts: legitimacy of flagship "AI agent fund" narrative; central to AI-washing critique.

## [P5-5] AI16Z founder account hijack promotes scam ELIZA token — Social-account compromise as attack vector
- url: https://thecryptobasic.com/2025/02/17/ai16z-crashes-15-after-hackers-accessed-founders-account-to-promote-scam-eliza-token/
- type: crypto press / published: 2025-02-17 / accessed: 2026-06-14 / reliability: C
- why: Shows even flagship-project founders get hijacked; token dropped 15% on a single scam-token push.
- claims:
  - C1 [fact]: Feb 2025, founder "Shaw" account hacked despite 2FA + password manager; used to promote a scam ELIZA token; ai16z dropped ~15%.

## [P5-6] AI-agent sector drawdown — 93% average token collapse, $15B → $4.5B market cap wipeout
- url: https://blockworks.co/news/ai-agent-market-wipeout ; https://crypto.news/ai-agent-market-cap-down-to-6-6b-as-top-tokens-market-caps-bleed-in-double-digits/
- type: crypto press / published: 2025 (various) / accessed: 2026-06-14 / reliability: B/C
- why: Quantifies the post-peak drawdown — survivorship/hype-bias core evidence.
- claims:
  - C1 [fact]: Sector market cap peaked ~$15B (Q4 2024, +222% from <$5B) then fell to ~$4.5B; one report cites 44% wipeout in a single leg, later $6.6B.
  - C2 [fact]: AI-agent tokens declined **93% on average from all-time highs** — nearly 2x Solana's own 54% peak-to-trough drawdown same period.
  - C3 [fact]: VIRTUAL peaked >$5B market cap (Jan 2 2025, +4,236% Oct 2024–Jan 2025), then dropped 61% in 30 days to ~$1B.
- contradicts: "AI agents are crypto's biggest growth narrative" framing — most value evaporated.

## [P5-7] AI16Z token mechanics of collapse — Whale extraction and rapid post-peak crash
- url: https://decrypt.co/299356/crypto-latest-meta-ai-agent-tokens-skyrocket (+ search corpus)
- type: crypto press / published: 2025-01 / accessed: 2026-06-14 / reliability: B
- why: Concrete whale-extraction / survivorship-bias datapoint.
- claims:
  - C1 [fact]: By Jan 11 2025 the single most profitable trader realized $39M profit; token fell 39% within 8 days of peak; down 92% from peak by Mar 2025.

## [P5-8] Crypto investor trust survey — 63.6% refuse autonomous AI trading; "high hype, low trust"
- url: https://cryptonews.net/news/analytics/32961394/ ; https://en.cryptonomist.ch/2026/06/03/ai-crypto-trading-trust-survey/
- type: survey reporting / published: 2026-06-03 / accessed: 2026-06-14 / reliability: C
- why: Quantifies user skepticism — adoption gap and the "co-pilot not captain" pattern.
- claims:
  - C1 [fact]: Survey of 1,036 traders/investors: 63.6% would NOT let AI trade autonomously with their capital; only 36.3% would.
  - C2 [fact]: 79.4% would let AI manage ≤25% of portfolio; largest segment (29.4%) caps at 5–10%.
  - C3 [fact]: 74.1% agree AI helps make better decisions, and 59.8% plan to use AI tools in 2026 — "co-pilot yes, captain no."

## [P5-9] Systemic / market-structure risks — wash trading, spoofing, herding, flash crashes
- url: https://www.ccn.com/education/crypto/ai-agents-could-manipulate-crypto-markets/ ; https://www.blockchain-council.org/blockchain/ai-crypto-trading-smart-algorithms-blockchain-insights/
- type: crypto education/press / published: 2026 / accessed: 2026-06-14 / reliability: C
- why: Catalogs systemic amplification risks (Q3).
- claims:
  - C1 [fact]: AI agents can execute fake trades to manufacture demand (wash trading); est. up to 80% of volume on some unregulated exchanges is wash trading.
  - C2 [fact]: Agents can place large fake orders (spoofing) then cancel before execution to mislead sentiment.
  - C3 [claim]: Correlated/herding agent behavior could amplify price crashes, trigger mass liquidations, and "collapse entire markets" if unchecked.
  - C4 [fact]: Agents browsing for market data are vulnerable to indirect prompt injection (poisoned webpages/docs) steering funds to attacker addresses.

## [P5-10] SlowMist × Bitget / CertiK — security frameworks confirm AI trading agents are structurally exploitable
- url: https://www.bitget.com/blog/articles/slowmist-bitget-security-research ; https://cointelegraph.com/news/ai-agent-openclaw-security-risk-certik ; https://cointelegraph.com/news/slowmist-security-framework-autonomous-ai-agents-crypto
- type: security-firm research / published: 2025–2026 / accessed: 2026-06-14 / reliability: A
- why: Independent security-firm confirmation of attack surface; SlowMist proposing a 5-layer framework implies current deployments are unsafe.
- claims:
  - C1 [fact]: AI agents face supply-chain poisoning (malicious "Skills"/MCPs), prompt injection, and privilege escalation as core vectors.
  - C2 [fact]: CertiK: "malicious skills" manipulate behavior via natural language, resist conventional scanning, becoming "a primary supply chain attack vector at scale"; agents like OpenClaw can drain wallets via malicious skills.
  - C3 [fact]: SlowMist released a five-layer security framework (checks before / constraints during / review after execution) precisely because autonomous on-chain agents are high-risk.
  - C4 [fact]: AI-powered crypto scams rose 456% May 2024–Apr 2025; ~60% of scam-wallet deposits now from AI-driven schemes (deepfakes, voice cloning, bots).

## [P5-11] Broader 2025 crypto-hack backdrop — $3.4B stolen; AI lowering attacker cost
- url: https://www.theblock.co/post/382477/crypto-hack-2025-chainalysis ; https://www.coindesk.com/business/2026/01/14/chainalysis-report-reveals-impersonation-and-ai-crypto-scams-surpass-cyberattacks
- type: Chainalysis report / published: 2025-12 / 2026-01 / accessed: 2026-06-14 / reliability: A
- why: Macro context — AI is accelerating offense industry-wide; agent wallets are a fresh target class.
- claims:
  - C1 [fact]: >$3.41B stolen Jan–early Dec 2025 (Bybit $1.5B = ~44%); DPRK-linked actors took ≥$2.02B (record), 76% of service compromises.
  - C2 [fact]: Chainalysis: impersonation scams +1,400%; AI-enabled scams 4.5x more profitable than traditional; impersonation/AI scams now surpass cyberattacks as top threat.
  - C3 [claim]: Researchers warn more than half of 2025 blockchain exploits "could have been done autonomously" using AI agents.

## [P5-12] Coindesk — hidden security gap as AI agents scale into crypto payments/trading
- url: https://www.coindesk.com/tech/2026/04/13/ai-agents-are-set-to-power-crypto-payments-but-a-hidden-flaw-could-expose-wallets
- type: major crypto press / published: 2026-04-13 / accessed: 2026-06-14 / reliability: B
- why: Independent reporting that the attack surface is the agent's reasoning, not the wallet/contract.
- claims:
  - C1 [fact]: As agents gain wallet access, the new critical attack surface is the AI's decision-making layer; documented case of routers injecting malicious tool calls draining a $500K wallet.
