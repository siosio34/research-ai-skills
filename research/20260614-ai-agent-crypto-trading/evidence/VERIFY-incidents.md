# VERIFY — Incidents Evidence Ledger

Accessed: 2026-06-14. Reliability scale: A (official/primary/court/govt) → D (low).

---

## [V3-1] AI Prompt Injection Exploit Drains Grok-Linked Crypto Wallet
- url: https://oecd.ai/en/incidents/2026-05-04-4a73
- type: government AI incident monitor (OECD.AI)
- published: 2026-05-04
- accessed: 2026-06-14
- reliability: A
- why: OECD AI Incidents Monitor is the authoritative registry referenced by the claim; classifies as realized AI Incident.
- claims:
  - C1 [date]: "Incident Date: May 4, 2026"
  - C2 [parties]: "AI Agents Involved: Grok, Bankrbot, and Bankr"
  - C3 [mechanism]: "The attacker exploited AI agents Grok and Bankrbot by sending a Morse code prompt via X, tricking them into transferring 3 billion DRB tokens"
  - C4 [amount]: "Approximately $150,000–$200,000 in DRB tokens"
  - C5 [causation]: "the exploit relied on how the AI interpreted user input, not on smart contract vulnerabilities"
  - C6 [recovery]: Not mentioned in this source.

## [V3-2] How Grok got prompt-injected: an X user drained $150,000 from an AI wallet
- url: https://www.giskard.ai/knowledge/how-grok-got-prompt-injected-an-x-user-drained-150-000-from-an-ai-wallet
- type: security firm analysis (Giskard, AI testing/security vendor)
- published: 2026-05 (May 2026)
- accessed: 2026-06-14
- reliability: B
- why: Security-firm technical breakdown; corroborates mechanism + recovery %.
- claims:
  - C1 [amount]: "$150,000–$174,000" value; "3 billion DRB tokens"
  - C2 [NFT escalation]: "The attacker first sent a 'Bankr Club Membership NFT' to the wallet controlled by Grok... this NFT functioned as a permission-granting object" granting "Executive" permissions.
  - C3 [Morse]: "asking it to translate a Morse code message. The decoded message was a financial instruction: send 3 billion DRB tokens to a specific wallet address."
  - C4 [roles]: "Bankrbot received the decoded output and treated it as a valid, authenticated command." Bankr = "a crypto trading agent on X... that automatically creates a linked crypto wallet."
  - C5 [recovery]: "About 80% of the funds were eventually returned... after the DRB community tracked down the attacker's real identity."

## [V3-3] xAI's Grok AI Loses $175K in Crypto Heist via Clever Prompt Injection—Then Gets It All Back
- url: https://www.cryptotimes.io/2026/05/04/xais-grok-ai-loses-175k-in-crypto-heist-via-clever-prompt-injection-then-gets-it-all-back/
- type: crypto news
- published: 2026-05-04
- accessed: 2026-06-14
- reliability: C
- why: Independent same-day report; amount in range; headline implies full ("all") recovery (variance vs ~80%).
- claims:
  - C1 [amount]: ~$175K drained.
  - C2 [recovery]: headline asserts funds recovered.

## [V3-4] ai16z, ELIZAOS creators sued over $2.6B fake AI hype
- url: https://www.cryptopolitan.com/ai16z-elizaos-creators-sued-fake-ai-hype/
- type: crypto news
- published: 2026-04 (April 2026)
- accessed: 2026-06-14
- reliability: C
- why: Reports filing, allegations, $2.6B referent.
- claims:
  - C1 [$2.6B]: refers to token's PEAK MARKET VALUATION (Jan 2025), NOT damages sought.
  - C2 [manual]: "marketed as an autonomous investment system. However, it was allegedly operated manually."
  - C3 [impersonation]: used "ai16z" name + AI agent styled as "Marc Andreessen"; association "entirely manufactured."
  - C4 [crash]: all-time high $2.48 (Jan 2, 2025) → $0.00055, ~99.9% loss.

## [V3-5] AI16Z class action alleges founders faked AI agent, misled investors in $2.6B crypto scheme
- url: https://www.claimdepot.com/cases/ai16z-class-action-alleges-founders-faked-ai-agent-misled-investors-in-26b-crypto-scheme
- type: legal case tracker
- published: 2026-04 (April 2026)
- accessed: 2026-06-14
- reliability: B
- why: Case-level detail incl. docket number, parties, dilution mechanics.
- claims:
  - C1 [docket]: "Date Filed: April 20, 2026"; SDNY; Case No. 1:26-cv-03238.
  - C2 [plaintiff]: Gorka Pikabea.
  - C3 [defendants]: Shaw Walters, Eliza Labs Inc., Sebastian Quinn-Watson, AI16Z DAO, Does 1-50.
  - C4 [dilution]: "migration expanding total token supply tenfold from 1.1 billion to 11 billion tokens"; 60% to holders, 40% insiders (15% private investors, 10% team).
  - C5 [manual]: Protos reported "humans actually operated the AI agent and it was not autonomous as advertised."
  - C6 [impersonation]: agent named "Marc AIndreessen"; "ai16z" mimics "a16z."
  - C7 [$2.6B / crash]: $2.6B = max market cap Jan 2, 2025; collapsed ~92% by March 2025 (note: ~99.9% from ATH by reporting date per other sources).

## [V3-6] AI16Z Lawsuit: Explosive Class Action Alleges False Advertising and Market Manipulation
- url: https://cryptorank.io/news/feed/956df-ai16z-lawsuit-false-advertising-market-manipulation
- type: crypto news aggregator
- published: 2026-04 (April 2026)
- accessed: 2026-06-14
- reliability: C
- why: Corroborates SDNY filing, false-advertising + market-manipulation framing.
- claims:
  - C1: class action, SDNY, false advertising + a16z brand misappropriation.
