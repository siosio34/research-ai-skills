# Evidence Ledger — AAOI (Applied Optoelectronics) — consolidated

Run date 2026-06-13. Global IDs S1..Sn in citation-frequency/importance order.
Tiers: A=primary verifiable · B=authoritative/self-interested · C=community/aggregator/opinion · D=anecdote.
Sentiment grades S-strong/S-weak; forecast F-strong/F-weak.

## Conflict table
| question | claim A (src) | claim B (src) | resolution |
|---|---|---|---|
| FY2026 매출 ">$1B/$1.1B"가 실제 가이던스인가 | 공식 full-year 가이던스 (call, S6) | 8-K 서면엔 Q2만, 연간 수치 없음 (S2) | 둘 다 사실 — 연간 ">$1.1B"는 콜 구두 발언, 서면 8-K엔 Q2($180–198M)만. 콜을 출처로 인용. CONFIRMED |
| "~70% 하이퍼스케일러" | 회사/뉴스 directional (S6) | Q1'26 datacenter 실제 53.9% (S2) | 미확인 — 가이던스 명시 없음, 현재 ~54%. directional only |
| Amazon $4B = 매출? | "$4B 딜" 강세 서사 (S33) | "discretionary ceiling, contra-revenue" (S4,S5) | 약정 아님 — 재량적 구매 상한, 회계상 contra-revenue. CONFIRMED ceiling |
| 애널리스트 목표가 | 평균 $151–173, Rosenblatt $220 (S10,S11) | B.Riley SELL $15 (S12), Citron $85 (S13) | 극심한 분산. 평균조차 현재가 아래. 구조적 mispricing 가능성 |
| US 생산 비용 | 수직계열화=원가우위 (S35) | US 프리미엄 +10–15%, GM 하락 (S2,S25) | filing 데이터가 마진 압박 지지 — 차별화가 마진우위 미전환 |
| 마진 방향 | 강세론 "operating leverage" (S33) | GM 31.2%→29.1%, 적자 확대 (S2) | filing 우선 — +51% 성장에도 마진 하락·적자 확대 |

---

## [S1] AAOI FY2025 Form 10-K (SEC EDGAR)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926005875/aaoi20251231_10k.htm
- type: docs | published: 2026-02-26 | accessed: 2026-06-13 | reliability: A
- why: 감사받은 1차 연차보고서 (was: P1-1, P5-E1, P3-7, VERIFY-concentration)
- claims:
  - C1 [fact]: "vertically integrated provider of fiber-optic networking products" — 4대 end-market: internet data center, CATV, telecom, FTTH.
  - C2 [fact]: 자체 레이저 설계·제조 (proprietary MBE + MOCVD); 레이저칩·광부품 대부분 자체 생산, 두 공정 병용 "unique in our industry".
  - C3 [fact]: 제조 3거점 — Sugar Land(TX, 레이저 fab 단독), Ningbo(China), Taipei(Taiwan); R&D Duluth GA. MBE 공정은 Sugar Land에만 존재(단일거점 리스크).
  - C4 [fact]: 고객 집중 — top-10이 매출 96.6%(2024 95%, 2023 92.7%). top-5 95.2%.
  - C5 [fact]: 2025 Digicomm 53.1%, Microsoft 28.8% (합 81.9%); 그 외 10%+ 고객 없음. 2024엔 Microsoft 43.7%, Digicomm 35.1%, Oracle 12.4%.
  - C6 [fact]: Digicomm은 "key customer in the CATV market" (= stocking distributor; end-demand인 MSO는 한 단계 떨어짐).
  - C7 [fact]: 2025말 Digicomm이 총 AR의 71.6% 차지.
  - C8 [fact]: 경쟁사 명시 — Coherent, Lumentum, InnoLight, Intel, Source Photonics, Sumitomo 등; "Many of our competitors are larger than we are".

## [S2] AAOI Q1 2026 실적 8-K (EX-99.1, SEC)
- url: https://www.sec.gov/Archives/edgar/data/1158114/000168316826003562/aaoi_ex9901.htm
- type: docs | published: 2026-05-07 | accessed: 2026-06-13 | reliability: A
- why: 1차 SEC 8-K (was: P1-2, P2-2, P4-1, SK-1, VERIFY-guidance V-1)
- claims:
  - C1 [fact]: Q1'26 매출 $151.144M (Q1'25 $99.9M +51.3%, Q4'25 $134.3M). 4개분기 연속 기록.
  - C2 [fact]: 세그먼트 — Datacenter $81.404M(+154% YoY, 매출 53.9%), CATV $66.841M, Telecom $2.559M. 분기 기준 데이터센터가 CATV 첫 추월.
  - C3 [fact]: GAAP GM 29.1%로 하락 (Q1'25 30.6%, Q4'25 31.2%); 영업손실 $(12.99)M; GAAP 순손실 $(14.281)M / $(0.19); non-GAAP 순손실 $(4.941)M / $(0.07). 순손실 확대.
  - C4 [fact]: Q2'26 가이던스 매출 $180–198M, non-GAAP GM 29–30%, non-GAAP EPS $(0.03)~$0.03 (손익분기 최선). 서면엔 연간 수치 없음.
  - C5 [fact]: 3/31/2026 현금+제한현금 $449.4M, 재고 $206.2M, AR $299.0M, 전환사채 $129.5M, 기타부채 $41.2M.
  - C6 [fact]: 800G capacity Q1말 ~100,000 units/월; "Q3부터 추가 capacity로 큰 성장" — H2 ramp는 future-tense.
- contradicts: 강세론 operating-leverage (S33) — +51% 성장에도 GM 하락·적자 확대.

## [S3] AAOI Q4/FY2025 실적 발표 (GlobeNewswire / 8-K)
- url: https://www.globenewswire.com/news-release/2026/02/26/3246121/0/en/applied-optoelectronics-reports-fourth-quarter-and-full-year-2025-results.html
- type: news(IR) | published: 2026-02-26 | accessed: 2026-06-13 | reliability: A/B
- why: 공식 IR + 8-K (was: P1-3, P2-1, P4-2)
- claims:
  - C1 [fact]: FY2025 매출 $455.7M (FY2024 $249.4M, +82.8%). GAAP GM 30.0%(2024 24.8%), non-GAAP 30.9%.
  - C2 [fact]: FY2025 세그먼트 — CATV $245.1M, Datacenter $195.7M, Telecom $13.7M. 연간 기준 CATV가 최대(54%), datacenter 43%.
  - C3 [fact]: FY2025 GAAP 영업손실 $(54.6)M; 순손실 $(38.2)M / $(0.64); non-GAAP 순손실 $(15.7)M / $(0.26). FY2024 순손실 $(186.7)M(대규모 비현금 포함).
  - C4 [fact]: Q4'25 매출 $134.3M, GAAP GM 31.2%, non-GAAP 순손실 $(0.6)M / $(0.01) (거의 손익분기). 12/31/25 현금 $216.0M.
  - C5 [fact]: 분기 매출 추이 Q1'25 $99.9M→Q2 $103.0M→Q3 $118.6M→Q4 $134.3M→Q1'26 $151.1M.

## [S4] Amazon Customer Warrant 8-K (SEC, Item 3.02)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000168316825001580/appliedopto_8k.htm
- type: docs | published: 2025-03-13 | accessed: 2026-06-13 | reliability: A
- why: 1차 SEC (was: P1-5, P3-7, P5-E3, SK-5, VERIFY-warrant V1)
- claims:
  - C1 [fact]: 2025-03-13 Amazon.com NV Investment Holdings LLC에 최대 7,945,399주 워런트 발행, 행사가 $23.6954, 만기 2035-03-13.
  - C2 [fact]: 1,324,233주 즉시 vest; 잔여는 Amazon의 재량적 구매(discretionary purchases)에 연동, 누적 $4B까지 vest. (verbatim: "the balance vesting over time based on discretionary purchases by or on behalf of Amazon … up to a total of $4 billion")
  - C3 [fact]: $4B은 최소구매 약정 아님 — 상한("up to"). 매출 보장 아님.

## [S5] AAOI Q1'26 10-Q (SEC, period end 2026-03-31)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926015620/aaoi20260331_10q.htm
- type: docs | published: 2026-05-07 | accessed: 2026-06-13 | reliability: A
- why: 1차 SEC (was: VERIFY-warrant V2, VERIFY-concentration)
- claims:
  - C1 [fact]: 워런트 회계 — "reduction of revenue from Amazon as the related goods or services are transferred" (contra-revenue, 고객 인센티브).
  - C2 [fact]: 2026-03-31 기준 여전히 1,324,233주만 vest, 6,621,166주 미vest. 가중평균 주식수 75,980K (Q1'25 50,041K). 순손실로 워런트는 antidilutive 처리.
  - C3 [fact]: 2026-03-31 Digicomm이 총 AR의 ~74.5%($222.7M of $299.0M); "extended longer than typical payment terms to Digicomm" (운전자본/채권 리스크).
  - C4 [fact]: Q1'26 top-10 고객 = 매출 98% (Q1'25 97%). **Digicomm Q1'26 매출 비중 44.1%($66.7M)** (council 검증으로 확인; Microsoft Q1'26 % 미공시). → AR 비중 74.5% > 매출 비중 44.1% 괴리 = 채널 재고 선적재/회수 리스크 시그널.
  - C5 [fact]: **Q1'26 영업현금흐름(OCF) = -$85.4M (전년 -$50.9M 대비 +67.6% 악화), 투자활동 -$68.1M, 재무활동 +$389.3M(보통주 발행 순유입 $382.4M).** (council 검증, 10-Q 현금흐름표) → 현금 급증($216M→$449M)은 영업이 아니라 증자가 만든 것이 수치로 확정. Q1만 $85M 현금 소진.

## [S6] AAOI Q1'26 어닝콜 트랜스크립트 (Motley Fool)
- url: https://www.fool.com/earnings/call-transcripts/2026/05/07/aaoi-q1-2026-earnings-call-transcript/
- type: news(transcript) | published: 2026-05-07 | accessed: 2026-06-13 | reliability: B
- why: 1차 콜의 3자 전사, BigGo와 교차일치 (was: P1-4, VERIFY-guidance V-2)
- claims:
  - C1 [fact, guidance]: CFO Murry — "we now expect to generate over $1.1 billion in revenue this year, with a non-GAAP operating profit of over $140 million." (FY2026 full-year, 기존 $1B서 상향)
  - C2 [fact, guidance]: CEO Lin — "The actual demand is not $1.1 billion. The actual demand is $1.4 to $1.5 billion"; 내부 목표 $1.2B; "Q3 and Q4 … 60%, 70%, or even 80% growth in each quarter".
  - C3 [fact]: 800G/1.6T capacity — Q1말 10만/월 → 분기목표 15만 → 연말 65만+ → 2027말 93만+ pieces. US(TX) 비중 Q1 ~30% → 2027 절반 이상.
  - C4 [fact]: 1.6T — 또 다른 장기 대형 하이퍼스케일러로부터 첫 볼륨 오더 수주; Q3 조기 시작 가능, 2027 본격 ramp. 고객명 비공개.
  - C5 [fact]: 텍사스 ~90만 sq ft 포트폴리오; 21만 sq ft 800G/1.6T 전용 신시설 Q3'26 초기 가동. "매출은 수요가 아니라 capacity·공급망에 의해 제한".
- notes: forward guidance = [COI-CO], 경영진 자기홍보. 과거 miss 이력(S20,S21) 상기.

## [S7] ATM 증자 프로그램 (424B5 + 보도)
- url: https://www.stocktitan.net/sec-filings/AAOI/424b5-applied-optoelectronics-inc-prospectus-supplement-debt-securiti-0447d1e400a8.html ; https://www.sahmcapital.com/news/content/applied-optoelectronics-aaoi-is-up-278-after-600m-atm-...2026-05-16
- type: docs(424B5)+news | published: 2026-02~2026-06-01 | accessed: 2026-06-13 | reliability: A/B
- why: 1차 prospectus + 보도 (was: P2-4, SK-4)
- claims:
  - C1 [fact]: ATM $250M(2026-02) → $500M로 확대(2026-03-12); 그 시점 ~$250M / 2,476,307주 매각 완료.
  - C2 [fact]: 2026-06-01 신규 $600M ATM 추가 설정 (AI/DOCSIS capacity 자금). 누적 승인 발행한도 >$1.1B.
  - C3 [fact]: 현금이 Q1에 $216M→$449M 급증 — 영업현금흐름 아닌 희석(ATM)으로 조달.

## [S8] 발행주식수 희석 추이 (macrotrends/sharesoutstandinghistory + 10-K 표지)
- url: https://www.macrotrends.net/stocks/charts/AAOI/applied-optoelectronics/shares-outstanding ; https://www.sharesoutstandinghistory.com/aaoi/
- type: data(aggregator)+docs | published: 각 연도 | accessed: 2026-06-13 | reliability: A(10-K)/C(aggregator)
- why: (was: P2-5, P5-E2)
- claims:
  - C1 [fact]: 연말 발행주식 2016 17.2M → 2020 ~23–25M → 2023 ~35.5M → 2024 ~45M → 2025 ~68M → 2026-05 80.24M. 2016→2026 약 4.7배(+367%).
  - C2 [fact]: 희석 가속 — Q1'26 주식수 +51.8% YoY, 2025 +44.9% YoY.

## [S9] 밸류에이션 스냅샷 (stockanalysis.com)
- url: https://stockanalysis.com/stocks/aaoi/
- type: data | published: 2026-06-12 | accessed: 2026-06-13 | reliability: B/C
- why: 실시간 시장데이터 (was: P2-6, P6-E1)
- claims:
  - C1 [fact, snapshot]: 2026-06-12 종가 $169.05, 시총 $13.57B, 발행주식 80.24M, TTM 매출 $507.0M(+64.3%), beta 3.67. 차기 실적 2026-08-06.
  - C2 [calc]: P/S(TTM) ≈ 26.8x; 순현금 ~$279M; EV/Sales ≈ 26x. 동종(Coherent/Lumentum 통상 P/S 3–6x) 대비 극단 프리미엄.

## [S10] 셀사이드 컨센서스 (MarketBeat/StockAnalysis/WallStreetZen)
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/forecast/ ; https://stockanalysis.com/stocks/aaoi/forecast/
- type: data(aggregator) | published: 2026 | accessed: 2026-06-13 | reliability: C
- why: (was: P2-7, P6-E6)
- claims:
  - C1 [fact, snapshot]: 컨센서스 Buy (Strong Buy 40%/Buy 40%/Hold 20%/Sell 0). 평균 목표가 출처별 $151.3~$172.75, range $57.5~$260.
  - C2 [fact]: 평균 목표가가 현재가($169) 아래 → 컨센서스 기준 ~10% 다운사이드(가격이 목표가 추월).
  - C3 [fact]: FY2026 EPS 컨센서스 ~$0.94 (range $0.60~$1.35), FY2027 ~$4.29 — Q1 GAAP $(0.19)·H1 적자와 괴리(하반기 급반전 가정).

## [S11] Rosenblatt 목표가 상향 (TipRanks/the Fly)
- url: https://www.tipranks.com/news/the-fly/applied-optoelectronics-price-target-raised...
- type: news(analyst) | published: 2026-06 | accessed: 2026-06-13 | reliability: C
- claims:
  - C1 [fact]: Rosenblatt PT $140 → $220, Buy 유지 (Amazon 800G, Oracle 퀄, 가이던스 상향 근거). 최고 목표가 진영.

## [S12] B. Riley 레이팅 — Neutral $54 (Investing.com/TipRanks) ※council 검증으로 정정
- url: https://www.investing.com/news/analyst-ratings/briley-upgrades-applied-optoelectronics-stock-rating-on-400g-strength-93CH-4530607
- type: news(analyst) | published: 2026-02-27(상향) | accessed: 2026-06-13 | reliability: B [COI-BANK: 과거 인수주관, 街 최저권 보수]
- claims:
  - C1 [fact]: **현재(2026-06 기준) B.Riley = Neutral, 목표가 $54.** 2026-02-27 직전 Sell/$15에서 상향(400G 강세·Q2 800G ramp·Amazon 근거). 街 최저권 보수 하우스(현재가 $169 대비 약 -68%).
  - C1b [fact]: 街 최저 목표가는 $57.5, 컨센 평균 약 $151 — 모두 현재가 아래. "목표가 < 주가"를 구조적 프리미엄/mispricing 가능성으로 재구성.
  - C1c [정정 메모]: 초안의 "SELL/$15" 는 2026-02-27 이전의 stale 레이팅 — council(grok) 지적 + 검증 subagent로 확인해 정정함.

## [S13] Citron Research 공매도 공개 (Benzinga/TradingView/StockTwits)
- url: https://www.benzinga.com/trading-ideas/short-ideas/26/04/... ; https://stocktwits.com/news-articles/.../citron-shorts-applied-optoelectronics
- type: news(short-seller) | published: 2026-04-10 | accessed: 2026-06-13 | reliability: C [COI-SS: Citron 숏 포지션, 하락 시 이익]
- claims:
  - C1 [fact, checkable]: AAOI ~112x forward earnings ≈ NVIDIA 최고 멀티플의 ~3x; GM ~31% vs NVIDIA peak ~75%.
  - C2 [sentiment]: "commodity hardware margins, heavy capex, one customer, zero pricing power"; 목표 $85 (공개 시 $147.5). $71M 주문을 "random press release"로 일축.
  - C3 [fact]: 공개일 주가 +2%(악재 무시). 단 멀티플 산술은 S2(29% GM)·S12와 정합.

## [S14] LightCounting 트랜시버 시장 전망
- url: https://www.lightcounting.com/newsletter/en/april-2026-market-forecast-379
- type: news(analyst firm) | published: 2026-04 | accessed: 2026-06-13 | reliability: B
- why: optics 시장 1차 리서치펌 (was: P3-1)
- claims:
  - C1 [fact]: Ethernet 트랜시버 시장 2024 +93%, 2025e +82%, 2026e +65% 성장. AI 데이터센터 capex 견인.
  - C2 [fact]: 수요가 공급을 30% 초과; 2026말까지 shortage 해소 전망.
  - C3 [fact, secondary]: 총 트랜시버 시장 2025 $23B+(+50%); 800G 출하 2026 2배+, 1.6T 본격화 = 2026 변곡점.

## [S15] 광모듈 시장 점유율 (deepfundamental substack + JPMorgan 인용)
- url: https://deepfundamental.substack.com/p/deep-dive-optical-module-market
- type: blog(analyst)+sell-side 인용 | published: 2024-09~2026 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P3-3)
- claims:
  - C1 [fact]: Zhongji Innolight 1.6T 모듈 2025 50–60% 점유 전망, NVIDIA wallet share >50%; 800G 글로벌 리더(2026 ~35%).
  - C2 [fact]: Coherent NVIDIA wallet ~20%; JPM — Coherent·Innolight 각 ~20%, Broadcom ~10%. 2025 top-5(Coherent/Lumentum/Broadcom/Accelink/Innolight)가 시장 매출 ~50%.
  - C3 [fact]: **AAOI는 top-5/top-3 어디에도 없음 = 한 자릿수 점유 소형 도전자.**

## [S16] 경쟁사 재무 스케일 (247wallst/tradingkey)
- url: https://247wallst.com/ (AAOI vs peers, 2026-05~06) ; https://www.tradingkey.com/
- type: news | published: 2026-05~06 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P3-4)
- claims:
  - C1 [fact]: Innolight 2024 매출 $3.3B(+123%), 순마진 20–22%; Eoptolink 2024 $1.2B(+179%), 순마진 33%(섹터 최고).
  - C2 [fact]: Coherent FQ3'26 매출 $1.805B(+21%); Lumentum FQ2'26 $665.5M(+66%), P/E ~159x.
  - C3 [fact]: AAOI 분기 매출 $151M ≈ Innolight 연매출 $3.3B의 ~1/22. 스케일·마진 모두 열위(GM ~30% vs Eoptolink 순마진 33%).

## [S17] CPO/LPO 구조적 전환 (SemiAnalysis/IEEE/NetworkWorld)
- url: https://semianalysis.com/ (CPO) ; IEEE EPS LPO overview ; networkworld
- type: technical/trade | published: 2025–2026 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P3-6)
- claims:
  - C1 [fact]: "the practical path is pluggable, then LPO, then selective CPO"; pluggable 모듈 2027까지 지배, CPO 대량출하 2027 이전 없음.
  - C2 [fact]: CPO는 "additive rather than a wholesale replacement"; pluggable이 enterprise/telecom/저대역 클라우드에서 구조적 지배 유지.
  - C3 [fact]: LPO는 pluggable form factor 유지(DSP 제거, 저전력); NVIDIA Spectrum-X, Meta AI망에서 출하 시작 — AAOI 수직계열화에 오히려 기회.

## [S18] CPO 장기 시장 규모 (IDTechEx via semiconductor-today)
- url: https://www.semiconductor-today.com/ (IDTechEx, 2025-12)
- type: news(리서치펌 인용) | published: 2025-12 | accessed: 2026-06-13 | reliability: B
- why: (was: P3-8)
- claims:
  - C1 [fact]: CPO 시장 37% CAGR로 2036 $20B 도달 전망; ELSFP(외부 레이저) 2027 $400M+ — CPO 시대에도 레이저 수요는 존재(AAOI 일부 hedge 가능). 장기 꼬리 위협.

## [S19] 2026-06-09 CPO-지연 셀오프 (Trefis/GuruFocus + SemiAnalysis)
- url: https://www.gurufocus.com/news/8908427/ ; https://www.trefis.com/stock/aaoi/articles/602239/
- type: news | published: 2026-06-09 | accessed: 2026-06-13 | reliability: B
- why: (was: P5-E9, SK-6)
- claims:
  - C1 [fact]: 2026-06-09 AAOI -17.2%; 섹터 동반 LITE -8%, COHR -11%, CIEN -7%, MRVL -9%. 트리거: SemiAnalysis가 CPO 대량생산을 2028–2029로 연기.
  - C2 [analysis]: CPO 지연은 논리적으로 AAOI pluggable에 호재인데도 급락 → AAOI는 고베타 AI-옵틱스 센티먼트 vehicle로 거래(펀더멘털 디커플). 2026-06-08엔 별도 -13%.

## [S20] 2017 가이던스 miss 폭락 (Nasdaq/InvestorPlace)
- url: https://www.nasdaq.com/articles/applied-optoelectronics-aaoi-stock-falls-29-after-disappointing-q3-guidance-2017-08-04
- type: news | published: 2017-08-04 | accessed: 2026-06-13 | reliability: B [stale — 역사적 맥락]
- claims:
  - C1 [fact]: 2017-08-04 Q3 가이던스 실망으로 주가 -29%; Amazon 데이터센터 아키텍처 변경. 2016–17 100G 붐 +800% 급등 후 이어진 90%+ 폭락의 시작.

## [S21] 2018 2차 폭락 + 증권 집단소송 (Wikipedia/Rosen Law)
- url: https://en.wikipedia.org/wiki/Applied_Optoelectronics
- type: reference/news | published: 2018~2020 | accessed: 2026-06-13 | reliability: B [stale]
- claims:
  - C1 [fact]: 2018-02-21 40G→100G 전환 지연 발표 → 익일 -53%($27.51). 2018-09 Loop Capital — 레이저 조기 고장/품질 문제. 증권 집단소송 다수(2020-01-29 with prejudice 기각). 현 경영진(CEO Lin, CFO Murry) 동일.

## [S22] FY2017 10-K (SEC) — 역사적 Amazon 비중
- url: SEC EDGAR accession 0001558370-18-001271
- type: docs | published: 2018 | accessed: 2026-06-13 | reliability: A [stale]
- why: (was: VERIFY-concentration LEDGER 6)
- claims:
  - C1 [fact]: Amazon 매출 비중 2015 52.5% → 2016 54.6% → 2017 35.4% → 2018 12.1%. 최대고객 점유율 붕괴 전례 = 고객집중 변동성 실증 (강세론 "47%→10%" 표현은 부정확하나 방향 확인).

## [S23] 전환사채 발행 이력 (8-K/GlobeNewswire)
- url: https://www.globenewswire.com/news-release/2019/03/01/1744972/...
- type: docs/news | published: 2019~2024 | accessed: 2026-06-13 | reliability: A
- why: (was: P5-E4)
- claims:
  - C1 [fact]: 2019-03 $70M 5.00% 전환사채 due 2024 (전환가 ~$17.55); 2024-12 ~$80M 5.25% 전환사채를 신규 2030 전환사채+보통주+현금으로 교환(주식 발행 동반). 반복적 전환사채가 희석 가속 일조. 현 전환사채 $129.5M(due 2030).

## [S24] 중국 노출 / 관세 (Q4'25 어닝콜, Motley Fool)
- url: https://www.fool.com/earnings/call-transcripts/2026/02/26/applied-optoelectronics-aaoi-earnings-call/
- type: news(transcript) | published: 2026-02-26 | accessed: 2026-06-13 | reliability: B
- why: (was: P5-E6)
- claims:
  - C1 [fact]: 주력 중국 공장 Ningbo; 800G/1.6T 부품 가치의 China 비중 <10%로 축소 중, "near-zero China content" 목표. 경영진 — "tariff rates and equipment import mix may cause future results to vary materially"(관세 불확실성 인정). 대중 첨단 광학 수출통제가 중국 hyperscale 수요 제약 가능.

## [S25] 마진/ASP 경쟁 압박 (AInvest/MLQ + Culper 교차)
- url: https://www.ainvest.com/news/applied-optoelectronics-800g-inflection-point-critical-crossroads-profitability-2511/
- type: news/analysis | published: 2025–2026 | accessed: 2026-06-13 | reliability: B(마진 사실)/C(Culper claim, COI-SS)
- why: (was: P3-5, P5-E10, SK-8)
- claims:
  - C1 [fact]: InnoLight+Eoptolink가 800G 모듈 60%+ 생산, 가격 20–25% 저렴. 신규 등급마다 Western 선도→중국 12–18개월 후 저가 추격→마진 압축 패턴.
  - C2 [fact]: AAOI non-GAAP GM 궤적 31.4%→30.7%→29.2% (확장 아닌 하락). US 제조 비용 프리미엄 +10–15%(관세 포함).
  - C3 [claim, C, COI-SS]: Culper — 의미있는 US 생산은 "non-starter, labor rate 과다", 2022 중국 라인 매각 시도 무산, 해당 라인 "cannot produce 800G meaningfully" 주장(미검증, 단 마진 데이터와 정합).

## [S26] 공매도 데이터 (MarketBeat/Fintel/Nasdaq)
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/short-interest/
- type: data | published: 2026-05-29 settlement | accessed: 2026-06-13 | reliability: B/C
- why: (was: P6-E8, P6-E9)
- claims:
  - C1 [fact, snapshot]: short interest 10.04M주 = float의 13.0%, days-to-cover 1.0 (2026-05-29). 직전 대비 +7.5%. $ short ~$1.59B.
  - C2 [fact]: 변형 보고 14~20% of float(출처차). 추세 Jan ~18% → 하락. DTC 낮음+거대 float → 클래식 숏스퀴즈 연료 약함. 급등은 스퀴즈 아닌 모멘텀/펀더멘털 주도.

## [S27] 리테일/소셜 센티먼트 (ChartExchange/StockTwits)
- url: https://chartexchange.com/symbol/nasdaq-aaoi/trends/reddit ; https://stocktwits.com/symbol/AAOI/sentiment
- type: forum | published: 2026-04~06 | accessed: 2026-06-13 | reliability: [sentiment]
- why: (was: P6-E14/E15/E16)
- claims:
  - C1 [sentiment, S-weak]: Reddit(WSB) — ~7 mentions/2일(소표본, 2026-06-11~13), moderately bullish("$200 targeting", dip 매수).
  - C2 [sentiment, S-weak~moderate]: StockTwits — May'26 "extremely bullish", 24h 메시지볼륨 +116%; Citron 보고일에도 강세 유지.
  - C3 [sentiment]: 다플랫폼 방향 일관(bullish)하나 표본 작음 → S-weak. 리테일 bull vs 기관 skeptic(Citron/B.Riley) 대립. ※심리 강세 ≠ 가격 상승. Polymarket 등 forecast 시장 미발견.

## [S28] 2x 레버리지 단일종목 ETF (PRNewswire/LeverageShares)
- url: https://www.prnewswire.com/news-releases/tradr-launches-leveraged-etfs-on-amzn-aaoi-hl-and-ibm-302723376.html ; https://leverageshares.com/us/etfs/leverage-shares-2x-long-aaoi-daily-etf/
- type: news(PR) | published: 2026-03 | accessed: 2026-06-13 | reliability: B
- why: (was: SK-9, P6-E13)
- claims:
  - C1 [fact]: 2026-03 AAOI 추종 2x 단일종목 레버리지 ETF 복수 출시(Tradr AAOX, LeverageShares AAOG). 일일 리밸런싱이 intraday 변동 증폭(-17% 일중 변동 설명 일조).
  - C2 [sentiment]: 레버리지 단일종목 상품 출시는 역사적으로 센티먼트 정점 부근 군집 — contrarian top 신호(시사적, 결정적 아님).

## [S29] 텍사스 capacity 확장 (Yahoo/Zacks, 회사 발표)
- url: https://finance.yahoo.com/news/applied-optoelectronics-expands-texas-manufacturing-223607785.html
- type: news | published: 2026-03-19 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P4-7, P4-12)
- claims:
  - C1 [fact]: 신규 210,000 sq ft 시설($150M), 생산 Q3'26 개시. 800G+1.6T capacity 2026중반 ~15만 → 2026말 ~65만 → 2027말 ~100만/년 target.
  - C2 [fact]: 레이저 100% in-house(InP 수직계열화); capacity 10만/월 추가당 capex ~$50–80M. Texas Semiconductor Innovation Fund $20.9M 그랜트 수령.

## [S30] CATV / DOCSIS 4.0 Mediacom (Simply Wall St + AOI PR)
- url: https://simplywall.st/stocks/us/tech/nasdaq-aaoi/applied-optoelectronics/news/will-mediacoms-docsis-40-deal... ; https://investors.ao-inc.com/news-releases/...quantum18
- type: news/vendor | published: 2026 Q1~Q2 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P4-8, P1-6)
- claims:
  - C1 [fact]: AOI = Mediacom DOCSIS 4.0 업그레이드 primary vendor, ~100만 가구 by 2026말, multi-year. 제품: 1.8GHz 앰프 + QuantumLink SW(이전 Charter 인증). direct-to-operator 고마진.
  - C2 [fact]: Q1'26 CATV 가이던스 $61–67M → 실제 $66.8M 달성. FY2026 CATV ~$300M 근접 가능(회사 발언).
  - C3 [analysis]: Simply Wall St 자체 모델 일부 시나리오는 FV $151(현재가 대비 하락) — 무조건 강세 아님.

## [S31] Microsoft 관계 (Cignal AI)
- url: https://cignal.ai/2023/07/applied-optoelectronics-vendor-summary-report/
- type: news/vendor | published: 2023, 후속 업데이트 | accessed: 2026-06-13 | reliability: B/C
- why: (was: P4-4)
- claims:
  - C1 [fact]: Microsoft는 AOI 10년+ 고객; VCSEL 레이저 → 400G/800G AOC 완제품으로 확대. 2024말 LPO 800G 공급계약 언급. "이탈 후 재진입" 서사는 1차 미확인 — 관계는 지속(FY2025 28.8%).

## [S32] 공매도 리포트 "Optical Illusion" (BMF Reports/Culper)
- url: https://bmfreports.medium.com/applied-optoelectronics-aaoi-an-optical-illusion-ready-to-shatter-ce6c2e53d447 ; https://culperresearch.com/applied-optoelectronics-aaoi-another-optical-illusion/
- type: blog(short-seller) | published: 2025-02-09(BMF), 2026(Culper) | accessed: 2026-06-13 | reliability: C [COI-SS: 숏 포지션]
- why: (was: P5-E11/E12)
- claims:
  - C1 [claim, 미검증]: 800G 양산 일정 반복 연기, Amazon이 2024-09 테스트 후 Jabil로 선회, Q4'23 Digicomm에 $16.9M 채널 스터핑, 중국産 대만 경유 관세 회피, 발행 전 내부자 $6.1M 매도. 복수 숏 행위자가 동일 "Optical Illusion" 모티프로 표적. ※구체 주장은 미검증·COI, 단 일부(마진·희석·집중·miss 이력)는 filing과 정합.

## [S33] 강세 thesis 블로그 (Seeking Alpha)
- url: https://seekingalpha.com/article/4894603-... ; https://seekingalpha.com/article/4905187-...
- type: blog(opinion) | published: 2026-03~04 | accessed: 2026-06-13 | reliability: C [COI-BULL]
- claims:
  - C1 [projection]: 2026 매출 +120%→~$1B+, non-GAAP 영업이익 -$15M(2025)→+$120M(2026) 스윙. 가장 공격적 bull은 mid-2027 $6B annualized run-rate / Q4'26 $400M+. ※projection, fact 아님; 105x 영업익·희석·실행 리스크 자인.

## [S34] 내부자 거래 (secform4/GuruFocus)
- url: https://secform4.com/insider-trading/1158114.htm ; https://www.gurufocus.com/stock/AAOI/insider
- type: data | published: 2026-05~06 | accessed: 2026-06-13 | reliability: C
- claims:
  - C1 [fact]: 최근 구간 insider buys 5 / sells 35 (차익실현 우세); SVP들 합계 ~$14M+ 매도(2026-05), 단 대량 잔여 보유. CFO 소량 매도.

## [S35] 수직계열화 기술 (financialcontent/tradingkey)
- url: https://markets.financialcontent.com/ (2026-03-25) ; https://www.tradingkey.com/
- type: news | published: 2025–2026 | accessed: 2026-06-13 | reliability: C
- why: (was: P3-5, P4-7)
- claims:
  - C1 [fact]: 2025말 400mW 레이저 플랫폼 발표 — 800G/1.6T 부품 수 감소, BOM 15–20% 절감 가능. 자체 InP 레이저 fab은 희귀(대부분 경쟁사 외부조달). US 생산=지정학 hedge이나 규모의 경제 부족.
