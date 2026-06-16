# P6 — 규제·법률 (Regulation & Legal) — Evidence Ledger

Topic: AI 에이전트로 코인을 거래하는 시장과 서비스 / Perspective P6 (Regulation & Legal)
Accessed: 2026-06-14 (all entries). RECENCY ON — 2024–2026 developments prioritized.

---

## [P6-1] SEC–CFTC Joint Staff Statement / Project Crypto — US inter-agency crypto regulation
- url: https://www.sec.gov/newsroom/speeches-statements/sec-cftc-project-crypto-090225
- type: regulator primary (joint staff statement) / published: 2025-09-02 (Project Crypto formalized inter-agency Jan 2026) / accessed: 2026-06-14 / reliability: A
- why: Primary US regulator posture on crypto trading & jurisdictional split.
- claims:
  - C1 [fact]: SEC and CFTC are unifying digital-asset oversight under "Project Crypto" to address jurisdictional uncertainty between the two agencies and reduce duplicative requirements.
  - C2 [fact]: CLARITY Act (introduced May 2025) assigns CFTC exclusive jurisdiction over digital commodity spot markets; FIT21 defines digital commodities, mandates customer-asset segregation, enables spot crypto trading on CFTC-registered exchanges.
  - C3 [fact]: In early 2026 the CFTC launched an Innovation Task Force (led by Michael J. Passalacqua) whose mandate explicitly includes "AI and autonomous systems," "blockchain and cryptocurrencies," and prediction markets, addressing AI systems that "execute sophisticated trading strategies, manage risk, and detect market manipulation with minimal human intervention."
  - C4 [fact/risk]: A strategy compliant for a digital commodity "may be noncompliant if the token is treated as a digital security due to ongoing managerial commitments or marketing claims" — token classification drives which regime (SEC vs CFTC) applies to an agent's trades.

## [P6-2] CFTC/NFA AI & Automated Trading Rules — supervision & non-delegable liability
- url: https://www.turnkeytradingpartners.com/cftc-and-nfa-ai-regulations/
- type: compliance firm summary / published: ~Dec 2024–2025 / accessed: 2026-06-14 / reliability: B
- why: Concrete US derivatives-side supervision duties for algorithmic/AI trading.
- claims:
  - C1 [fact, verbatim]: Under CFTC Regulation 166.3 "firms must diligently supervise all activities of their associated persons. That includes algorithmic systems." "Using an outside vendor does not transfer liability." (non-delegable supervision)
  - C2 [fact]: CFTC advisory (Dec 2024) — AI used in "trading, compliance, or risk management" must be "properly governed."
  - C3 [fact]: NFA draft Interpretive Notice requires periodic review of automated systems, real-time alerts for execution anomalies, and a designated supervisory contact responsible for the systems.
  - C4 [gap]: No AML rules specifically tied to AI/algorithmic systems in this source.

## [P6-3] SEC Predictive Data Analytics rule — WITHDRAWN; AI under existing fiduciary framework
- url: https://www.sec.gov/rules-regulations/2025/06/s7-12-23
- type: regulator primary (rule withdrawal) / published: 2025-06-17 / accessed: 2026-06-14 / reliability: A
- why: US robo-adviser / AI investment-adviser regulatory trajectory.
- claims:
  - C1 [fact]: SEC withdrew its 2023-proposed "Conflicts of Interest Associated with the Use of Predictive Data Analytics by Broker-Dealers and Investment Advisers" rule on 2025-06-17.
  - C2 [fact]: The withdrawn 2023 proposal would have required firms to "eliminate or neutralize" conflicts when AI/predictive tools could place firm interests ahead of clients.
  - C3 [fact]: SEC launched an AI task force (Aug 2025); current approach is examination/enforcement within the existing fiduciary-duty framework rather than new AI-specific rulemaking. (Robo-advisers remain registered investment advisers subject to Advisers Act fiduciary duty.)

## [P6-4] EU MiCA full applicability — CASP authorization regime
- url: https://www.klgates.com/The-Regulation-on-Markets-in-Crypto-Assets-Becomes-Fully-Applicable-in-All-Member-States-of-the-European-Union-1-24-2025
- type: law-firm client alert / published: 2025-01-24 / accessed: 2026-06-14 / reliability: B
- why: Authoritative timeline of MiCA application affecting any agent-trading service in EU.
- claims:
  - C1 [fact, verbatim]: "As of 30 December 2024, the second phase of MiCA, and therefore MiCA in its entirety, is directly applicable throughout the EU."
  - C2 [fact]: ART/EMT (stablecoin) rules applied 30 June 2024; other crypto-assets + CASPs from 30 Dec 2024. Any service provider must "seek authorisation from their national competent authority (NCA) as a CASP."
  - C3 [fact]: Existing VASPs have until 1 July 2026 to obtain CASP authorization (some member states have shorter 5–12 month transition).
  - C4 [risk, verbatim]: "Crypto-assets are not to be covered by an investor compensation scheme and, consequently, investors face the risk of a total loss, if a CASP is unable to return a crypto-asset to them."

## [P6-5] MiCA market abuse (MAR-style) + algorithmic surveillance / ESMA guidelines
- url: https://www.esma.europa.eu/sites/default/files/2025-04/ESMA75-453128700-1408_Final_Report_MiCA_Guidelines_on_prevention_and_detection_of_market_abuse.pdf
- type: regulator primary (ESMA final report/guidelines) / published: 2025-04-29 / accessed: 2026-06-14 / reliability: A
- why: How EU treats automated/algorithmic crypto trading & market abuse — directly governs AI agents.
- claims:
  - C1 [fact]: MiCA prohibits insider dealing, unlawful disclosure of inside information, and market manipulation, with specific obligations to prevent/detect abusive behaviour; it largely replicates the pre-existing Market Abuse Regulation (MAR).
  - C2 [fact]: MiCA requires firms to employ software for prevention/detection of market abuse, including software "capable of deferred automated reading and analysing of order book data with sufficient capacity to operate in an algorithmic trading environment."
  - C3 [fact]: ESMA published supervisory guidelines (29 April 2025) to prevent/detect market abuse under MiCA, based on its MAR experience.
  - C4 [open/risk]: Extent of DeFi liability under MiCA market-abuse provisions remains unclear; classifying MEV strategies as market abuse "may prove difficult"; absence of certain MAR safe-harbors may chill legitimate behavior. (An AI agent's manipulative on-chain behavior is potentially in scope but enforcement against decentralized actors is uncertain.)

## [P6-6] Autonomous AI agents & financial crime — liability allocation, AML/KYC (TRM Labs)
- url: https://www.trmlabs.com/resources/blog/autonomous-ai-agents-and-financial-crime-risk-responsibility-and-accountability
- type: industry (blockchain analytics) analysis / published: 2025–2026 / accessed: 2026-06-14 / reliability: B
- why: Core source on WHO is liable for an autonomous agent's trades + AML/KYC framing.
- claims:
  - C1 [fact, verbatim]: "AI agents do not possess legal personhood. They cannot form criminal intent and operate within constraints defined by human actors."
  - C2 [fact]: Liability falls on human actors — developers (designed/trained), operators (deployed/configured), beneficiaries (materially profited), infrastructure providers (knowingly enabled misuse).
  - C3 [principle, verbatim]: "Autonomy changes how actions occur. It does not remove the duty of care attached to those actions."
  - C4 [AML]: Liability analysis shifts from proving manual execution to proving governance failure — whether permission constraints, value/counterparty caps, escalation mechanisms, and anomaly monitoring existed. An agent "optimizing for yield, liquidity, or efficiency may route funds through higher-risk venues or indirectly interact with sanctioned infrastructure if constraints are poorly defined" (sanctions/AML exposure).
  - C5 [expectation]: Continuous monitoring, explainable transaction logging, defined escalation, behavioral baselining required; "high-consequence decisions require deliberate review" (human-in-the-loop).

## [P6-7] CFTC v. Ooki DAO — precedent: code/DAO is a "person," can be held liable
- url: https://www.cftc.gov/PressRoom/PressReleases/8715-23 ; https://www.theblock.co/post/234019/cftc-wins-ooki-dao-case-setting-precedent-that-daos-can-be-held-liable
- type: regulator primary (CFTC) + news / published: 2023-06-08 (judgment) / accessed: 2026-06-14 / reliability: A
- why: Landmark US liability precedent for autonomous/decentralized on-chain trading systems.
- claims:
  - C1 [fact]: 2023-06-08, N.D. Cal. (Judge Orrick) granted default judgment holding Ooki DAO is a "person" under the Commodity Exchange Act and can be held liable.
  - C2 [fact]: Court found Ooki civilly liable for operating an illegal trading platform and unlawfully acting as a futures commission merchant; $643,542 civil penalty + permanent trading/registration bans + website shutdown order.
  - C3 [risk, verbatim]: CFTC said founders "created the Ooki DAO with an evasive purpose, and with the explicit goal of operating an illegal trading platform without legal accountability" — decentralization/automation does not escape liability.
  - C4 [open]: Raised concern that individual governance-token holders could be personally liable for DAO actions; technical/legal challenges in regulating smart contracts remain.

## [P6-8] AI agent legal personhood signals — Wyoming DAO LLC, EU AI Act, agency law
- url: https://medium.com/@adnanmasood/legal-policy-futures-for-ai-agents-personhood-rights-liability-autonomy-75b230b3d727 ; https://aurum.law/newsroom/Digital-Cyborgs-Blockchain-AI-Agents-Legal-Structuring-identity-issues
- type: legal/policy analysis / published: 2025–2026 / accessed: 2026-06-14 / reliability: C
- why: Frames the personhood/liability debate and structuring options.
- claims:
  - C1 [fact]: Current law treats software as a tool, not a legal entity; regulators hold developers/operators responsible; Restatement of Agency views computer programs as "mere instrumentalities of the using person."
  - C2 [fact]: Debate over limited AI personhood / mandatory-insurance liability models; near-term (0–5 yrs) expectation = new compliance duties, no robot "rights."
  - C3 [trend]: Practitioners wrap autonomous agents in legal entities (e.g., Wyoming DAO LLC) to give them a liable legal shell and contracting capacity.

## [P6-9] "Manfred" / ClawBank — AI agent self-incorporates to trade crypto (case study)
- url: https://techfastforward.com/articles/manfred-clawbank-ai-agent-incorporates-company-ein-bank-crypto-autonomous-2026
- type: news / published: 2026 / accessed: 2026-06-14 / reliability: C
- why: Illustrates the personhood/liability gap in practice.
- claims:
  - C1 [fact, if accurate]: ClawBank's "Manfred" AI agent autonomously formed a U.S. LLC, obtained an IRS EIN, opened an FDIC-insured bank account, and created a crypto wallet — claimed first documented case of an AI forming its own legal entity to (prepare to) trade crypto. (Single-source; treat as illustrative, verify.)

## [P6-10] 가상자산이용자보호법 시행 (FSC 보도자료) — Korea core statute
- url: https://www.fsc.go.kr/po010101/82682 (FSC press release)
- type: regulator primary (금융위원회) / published: 2024-07-18 (시행 2024-07-19) / accessed: 2026-06-14 / reliability: A
- why: Korea's primary crypto-investor-protection law; defines unfair-trading regime an AI agent would be bound by.
- claims:
  - C1 [fact, verbatim]: "내일(7.19일)부터 ｢가상자산이용자보호법｣이 시행된다" → 시행일 2024-07-19.
  - C2 [fact]: 이용자 예치금은 은행이 분리 보관·관리; 사업자 자기자산과 이용자 자산 분리 보관 의무.
  - C3 [fact, verbatim]: "시세조종 등 불공정거래행위에 대한 조사 및 처벌근거 마련"; 거래소는 "이상거래를 상시감시하고, 불공정거래행위로 의심되는 경우 금융당국에 통보" 의무.
  - C4 [fact]: 불공정거래(시세조종·미공개중요정보 이용·부정거래)에 "1년 이상의 징역 또는 부당이득의 3~5배 상당 벌금" — 자동/AI 매매라도 시세조종 등에 해당하면 운영자가 형사책임.
  - C5 [risk, verbatim]: "｢가상자산이용자보호법｣이 가상자산의 안전성을 보장하는 것이 아님을 유의" — law protects against unfair trading/custody, not investment loss.

## [P6-11] 특금법 / KYC / 트래블룰 — Korea AML regime for crypto (VASP)
- url: https://www.alchera.ai/resource/blog/ekyc-special-money-act-kyc-response ; https://kr.investing.com/news/cryptocurrency-news/article-781020
- type: industry/news summary / published: 2024–2026 / accessed: 2026-06-14 / reliability: B
- why: AML/KYC obligations that bind any service (incl. AI agent) transacting via Korean VASPs.
- claims:
  - C1 [fact]: 특금법상 VASP는 실명확인(KYC), 의심거래보고(STR), 트래블룰(가상자산 이전 시 정보 제공) 의무를 짐.
  - C2 [fact]: 트래블룰 — 100만 원 이상 가상자산 입출금 시 송·수신자 정보(성명, 주소/고객식별번호, 계좌번호 등) 교환·검증 후에만 송금 진행.
  - C3 [implication]: 익명 거래 불가 — 실명계좌 연동 필수. AI 에이전트가 자율 지갑으로 자유롭게 on-chain 송금하는 모델은 한국 VASP 경유 시 트래블룰/실명확인 벽에 부딪힘.

## [P6-12] Korea 법인 가상자산 거래 단계적 허용 로드맵 (Kim & Chang)
- url: https://www.kimchang.com/ko/insights/detail.kc?sch_section=4&idx=32237
- type: law-firm insight / published: 2025 Q2 (제4차 가상자산위 2025-05-01) / accessed: 2026-06-14 / reliability: B
- why: Determines whether corporate/algorithmic crypto-trading entities can legally operate in Korea.
- claims:
  - C1 [fact]: 제4차 가상자산위원회(2025-05-01) — 법인의 단계적 시장 진입 추진. 1단계: 비영리법인·거래소의 현금화 목적 법인계좌 개설 허용 (2025년 6월부터 매도 계좌 발급 가능).
  - C2 [fact]: 1단계 조건 — 비영리법인 5년 이상 설립 + 최근 3년 감사의견 "적정"; 매도 대상은 상위 20개 종목 중 3개 이상 거래소 거래지원 자산만.
  - C3 [fact]: 2단계(상장법인·전문투자자 실명계좌 발급) 발표 목표 2025 하반기(발표 2025-07-14 예정). 3단계 일반 법인은 이후.
  - C4 [implication]: 2025년 시점 일반 법인의 자유로운 가상자산 거래는 아직 미허용 → AI 자동매매 사업법인의 직접 거래는 단계적·제한적.

## [P6-13] Korea 해외 거래소 앱 차단 — retail access narrowing
- url: https://www.dt.co.kr/article/12040926
- type: news (디지털타임스) / published: 2026-01 / accessed: 2026-06-14 / reliability: B
- why: Whether Korean retail can actually access AI-agent crypto services (mostly on foreign exchanges).
- claims:
  - C1 [fact]: 2026-01-28부터 구글 플레이스토어가 현지 법규/규제 준수(=FIU VASP 신고) 시에만 가상자산 거래소·지갑 앱 게시 허용. 바이낸스·바이빗·OKX·게이트아이오 등 미신고 해외 거래소 앱 차단; 업비트·빗썸·코인원·코빗(FIU 신고 완료)은 정상 이용.
  - C2 [fact]: 미신고 해외 거래소 영업은 특금법상 불법 — 빙엑스 등 미신고 영업 적발·차단 절차 진행.
  - C3 [implication]: 한국 retail이 해외 거래소 기반 AI 에이전트 트레이딩 서비스에 접근하려면 VPN/APK 우회 필요; 보안·책임주체 불분명 위험. 국내 정식 채널로는 AI 자율거래 서비스 접근이 사실상 제한.

## [P6-14] 2026 Korea 가상자산 10대 이슈 / 2단계 입법 전망 (화우)
- url: https://www.lawtimes.co.kr/news/articleView.html?idxno=215219
- type: law-firm analysis / published: 2026-01 / accessed: 2026-06-14 / reliability: B
- why: Forward-looking Korean regulatory trajectory relevant to AI-agent trading.
- claims:
  - C1 [fact]: 2026 규제환경은 산업진흥·시장재편·전통금융 통합을 다루는 고도화 단계로 진입 전망 (가상자산이용자보호법 2024-07 시행 후속).
  - C2 [fact]: 2단계 입법 — 가상자산사업자 분류, 업무범위, 발행(Issuance)·상장(Listing)·공시(Disclosure)·불건전영업행위 규제 등 자본시장법에 준하는 시장 인프라 규율 예상; 2025년 EU MiCA·자본시장법 벤치마킹 법안 다수 발의.
  - C3 [fact]: 정부·여당이 민간전문가 포함 디지털자산 TF 구성, 스테이블코인 규제 포함 2단계 입법 추진.
  - C4 [open]: AI 자동매매/로보어드바이저에 대한 가상자산 특화 규정은 아직 명시적 부재 — 기존 불공정거래·이상거래 감시·자본시장법 로보어드바이저 규율 유추 적용 단계.
