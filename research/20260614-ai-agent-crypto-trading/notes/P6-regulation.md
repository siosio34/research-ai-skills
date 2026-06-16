# P6 — Regulation & Legal — Notes (learnings / follow-ups / tagged answers)

Date: 2026-06-14. Method: recursive breadth→depth (R1 4 angles → R2 4 follow-ups → R3 2 depth). 14 sources read (EN + KO).

## LEARNINGS (cross-cutting)
- **No jurisdiction has a bespoke "AI agent trading crypto" law yet (as of 2026-06).** Everyone applies EXISTING frameworks: securities/commodities law, market-abuse rules, AML/KYC, investment-adviser fiduciary duty, and agency/tort liability. AI-specific guidance is task-force / supervision-advisory stage, not statute.
- **Consistent liability principle worldwide: autonomy ≠ immunity.** The human behind the agent (developer / operator / beneficiary) is liable. AI has no legal personhood, cannot form intent (TRM, agency-law Restatement). Ooki DAO proves even code/DAO can be deemed a "person" and held liable — courts will pierce to accountable humans/entities.
- **The active US fault test is now "governance failure," not "did a human press the button."** Did permission caps, counterparty limits, escalation, and anomaly monitoring exist? This is the de-facto compliance checklist for anyone shipping an autonomous trading agent.
- **Token classification is the US fork in the road:** SEC (security) vs CFTC (commodity). Same agent strategy can be legal or illegal depending on token status (P6-1 C4). Project Crypto + CLARITY Act trying to resolve.
- **EU is the most concrete:** MiCA fully applies (30 Dec 2024); CASP authorization + MAR-style market-abuse prohibition + mandatory automated surveillance software "capable of operating in an algorithmic trading environment" (P6-5 C2) — i.e., MiCA explicitly anticipates algorithmic trading and demands matching surveillance.
- **Korea = strict gatekeeping.** Investor-protection law (시행 2024-07-19) criminalizes 시세조종/불공정거래 (1yr+ prison or 3–5x disgorgement) and mandates 거래소 이상거래 상시감시. 특금법 KYC + 트래블룰 (≥1M KRW) kills anonymous autonomous on-chain transfers via Korean VASPs. Corporate trading only being phased in (1단계 비영리/거래소 2025-06; 2단계 상장사/전문투자자 2025-H2; 일반법인 later). Foreign-exchange apps being blocked (Google Play 2026-01-28) — retail access to foreign AI-agent services pushed to VPN/APK grey zone.

## TAGGED ANSWERS TO KEY QUESTIONS
- **Q1 (how regulators treat AI/autonomous agents trading crypto):**
  - US: no AI-specific crypto rule; CFTC Reg 166.3 non-delegable supervision of algorithmic systems (P6-2), SEC withdrew predictive-analytics rule and applies existing fiduciary duty (P6-3), Project Crypto + CFTC Innovation Task Force explicitly naming "AI and autonomous systems" (P6-1 C3). Token = security→SEC, commodity→CFTC.
  - EU: MiCA (full 2024-12-30) — agent operators likely need CASP authorization; MAR-style market-abuse ban applies to manipulative agent behavior; mandatory algorithmic-grade surveillance software (P6-4, P6-5).
  - Korea: 가상자산이용자보호법 unfair-trading regime + 이상거래 감시 apply; no AI-specific carve-out (P6-10, P6-14).
- **Q2 (who is liable / AML-KYC):**
  - Liable = humans behind the agent: developer/operator/beneficiary/knowing infra provider (P6-6 C2). Precedent Ooki DAO: decentralization/automation no shield (P6-7). Personhood debated but not granted; legal-entity wrappers (Wyoming DAO LLC) used to host liability (P6-8). AML: governance-failure test; poorly-constrained agents risk routing through sanctioned/high-risk venues = operator's AML/sanctions exposure (P6-6 C4). Korea: 특금법 KYC/STR/트래블룰 (P6-11).
- **Q3 (Korea specifics + what users can access):**
  - 가상자산이용자보호법 (2024-07-19) + 특금법 = strong custody/AML/unfair-trading regime; AI agent must not commit 시세조종, exchanges monitor 이상거래 (P6-10, P6-11).
  - Access: Korean retail can use AI-trading on the 4 licensed won-market exchanges (Upbit/Bithumb/Coinone/Korbit) only within KYC + real-name account + travel-rule limits; autonomous self-custody on-chain agents and foreign-exchange-based agent services are largely blocked / grey-zone (Google Play block 2026-01-28, 미신고 영업 불법) (P6-13). Corporate/algorithmic-trading entities only phased in (P6-12).

## OPEN FOLLOW-UPS (for synthesis / other perspectives)
- [ ] Does any Korean exchange offer an official API + bot policy? (특금법 KYC implies API keys tied to verified accounts; confirm Upbit/Bithumb API ToS on automated trading — partial via P6-11 only.)
- [ ] Korea capital-markets robo-advisor (로보어드바이저) testbed rules — do they extend to crypto? (Likely not yet; 2단계 입법 may import.) 
- [ ] EU AI Act: is a crypto-trading AI "high-risk"? (Financial-services AI for creditworthiness is high-risk; trading agents likely not auto-high-risk — needs confirm via AI Act Annex III. R3 search returned MAR/MiCA but not a clean AI Act classification.)
- [ ] US state money-transmission / MSB licensing for an agent holding custody (BitLicense NY) — not covered.
- [ ] Verify "Manfred/ClawBank" self-incorporation claim (single low-reliability source, P6-9).
- [ ] MiCA enforcement against DeFi/MEV agents — explicitly flagged unclear (P6-5 C4); watch ESMA 2026.

## SOURCE RELIABILITY MIX
A (regulator primary): P6-1, P6-3, P6-5, P6-7, P6-10. B (law-firm/industry): P6-2, P6-4, P6-6, P6-11, P6-12, P6-13, P6-14. C (analysis/news, verify): P6-8, P6-9.
## FETCH FAILURES (403, captured via search snippet instead): FSC press-release page, blockchain.news personhood article.
