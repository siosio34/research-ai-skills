# 00-brief — AAOI (Applied Optoelectronics) 주식 분석

## Locked inputs
- **topic**: AAOI (Applied Optoelectronics, Inc.) 주식 투자 분석
- **language**: 한국어 (고정)
- **depth**: deep (고정) — 6+ 관점, skeptic 라운드 + claim-verification 라운드
- **audience**: 투자 실무자/전문가 (개별주 리서치를 읽는 숙련 투자자)
- **recency**: ON (시장/주식 토픽) — 최근 12~18개월(2025~2026) 자료 우선, 모든 수치 date-stamp
- **length**: long-form (본문 3,000~6,000 단어)
- **run date**: 2026-06-13

## Topic expansion / keywords
- 기업: Applied Optoelectronics, AAOI, NASDAQ:AAOI, 텍사스 슈가랜드 본사, Thompson Lin(CEO)
- 사업: 광 트랜시버(optical transceiver), datacenter transceiver, 800G / 1.6T / 400G, CATV(케이블 TV) 네트워킹, DOCSIS 4.0, FTTH, telecom, laser/PIC 수직계열화
- 고객/파트너: Microsoft, Amazon(AWS) — 워런트 계약, Cisco/Ciena 등 (hyperscaler concentration)
- 경쟁사: Coherent(COHR), Lumentum(LITE), InnoLight(중지신/Innolight), Eoptolink, Marvell, Broadcom(CPO), Source Photonics, Fabrinet(EMS)
- 재무: revenue, gross margin, net loss, dilution/희석, convertible notes, ATM offering, cash burn, EV/Sales, short interest
- 테마: AI 데이터센터 capex, hyperscaler optics 수요, co-packaged optics(CPO), linear pluggable optics(LPO), 800G ramp, 중국 관세/공급망
- 변형: 어플라이드옵토일렉트로닉스, AAOI 주가, AAOI 실적

## Key questions (보고서가 답해야 할 것)
1. AAOI의 사업 구조와 매출 구성(데이터센터 vs CATV vs telecom)은 현재 어떻게 되어 있고, 어디서 성장하는가?
2. 재무 상태(매출 성장, 마진, 수익성/적자, 현금, 부채, 희석)는 투자 가능한 수준인가?
3. Amazon/Microsoft 등 하이퍼스케일러 계약(워런트 포함)의 실질적 규모와 지속성은?
4. 800G/1.6T 데이터센터 전환에서 AAOI의 경쟁 포지션은 (vs Coherent/Lumentum/InnoLight/Eoptolink)?
5. 밸류에이션은 현재 주가 수준에서 정당화되는가 — 강세론의 핵심 가정은?
6. 가장 큰 리스크(고객 집중, 희석 역사, 수익성, 중국/관세, 경쟁)는 무엇이며 얼마나 치명적인가?
7. 주가 흐름·애널리스트 의견·공매도·투자심리는 어디에 있고 무엇을 반영하는가?
8. 향후 12~24개월 트래젝토리 — 무엇이 강세/약세 시나리오를 결정하는가?

## Perspectives (6 + skeptic) — 각 1줄 미션
- **P1 — 사업 구조 & 펀더멘털**: AAOI가 무엇을 만들고 누구에게 파는가; 세그먼트별 매출·수직계열화(자체 레이저/PIC)·생산능력(중국 쑤저우/대만/미국)·제품 로드맵(800G/1.6T) 실체 규명.
- **P2 — 재무 & 밸류에이션**: 최근 분기/연간 매출·총마진·영업손익·순손익·EPS, 현금/부채/전환사채, 주식수 희석 추이, EV/Sales 등 멀티플, 셀사이드 추정치. 수익성 전환 시점 검증.
- **P3 — 산업/시장 & 경쟁 구도**: 광 트랜시버 시장 규모·성장(AI capex 견인), 800G/1.6T/CPO/LPO 전환, 경쟁사 점유율(InnoLight/Eoptolink/Coherent/Lumentum) 대비 AAOI의 위치·차별화·한계.
- **P4 — 성장 촉매 & 강세 논거**: Amazon 워런트·Microsoft 재진입·800G 양산 ramp·데이터센터 수주·신규 capacity·CATV(DOCSIS4.0) 회복 등 bull case의 구체적 근거와 수치.
- **P5 — 리스크 & 약세 논거**: 고객 집중, 만성 적자·현금 소진, 반복적 증자/희석, 경쟁 심화·가격 하락, 중국 노출·관세, 실행 리스크, 과거 가이던스 miss 이력. (downside 전담)
- **P6 — 주가·기술적 & 투자심리/센티먼트**: 주가 흐름(52주 범위, 변동성), 애널리스트 레이팅·목표가, 공매도 비율, 옵션/IV, 리테일 센티먼트(Reddit/StockTwits/X) — 무엇을 반영하나. (sentiment 1급 객체)
- **SKEPTIC**: 위 강세 서사 전면 공격 — 워런트의 실질 의미 과장, 마진 회복 지속성, 희석 은폐, 경쟁사 대비 열위, 공매도가 옳을 가능성.

## Contract notes
- 모든 사용 가능한 소스는 `evidence/P<n>-<slug>.md`에 ledger 형식으로 기록(local ID P<n>-1…), reliability tier 부여.
- 재무 수치는 1차 자료(10-K/10-Q/8-K, IR, earnings call) tier A/B 우선. 주가/센티먼트는 [sentiment]/[forecast] 태그로 분리, fact로 세탁 금지.
- recency ON: 18개월 초과 자료는 stale 표기 + date-stamp.
- 본 보고서는 정보 제공용 분석이며 투자 권유가 아님(면책) — 결론 섹션에 명시.
