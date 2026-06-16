# P1 — 사업 구조 & 펀더멘털 — Evidence Ledger

## [P1-1] AAOI FY2025 Form 10-K (SEC EDGAR) — 사업 정의·수직계열화·공장·고객 집중도
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926005875/aaoi20251231_10k.htm
- type: docs
- published: 2026-02 (FY ended 2025-12-31)
- accessed: 2026-06-13
- reliability: A
- why-this-tier: SEC 1차 자료, 감사받은 연차보고서. 검증 가능.
- claims:
  - C1 [fact]: AAOI는 "leading, vertically integrated provider of fiber-optic networking products" — 4대 end-market: internet data center, CATV, telecom, FTTH. (verbatim: "primarily for four networking end-markets: internet data center, cable television ("CATV"), telecommunications, ("telecom"), and fiber-to-the-home ("FTTH")")
  - C2 [fact]: 자체 레이저 제조 — 아날로그/디지털 레이저를 독자 MBE(Molecular Beam Epitaxy) + MOCVD 공정으로 설계·제조·집적. (verbatim: "We design, manufacture and integrate our own analog and digital lasers using proprietary Molecular Beam Epitaxy ("MBE") and Metal Organic Chemical Vapor Deposition ("MOCVD")")
  - C3 [fact]: 두 공정 병용 know-how를 "unique in our industry"라 주장; 레이저칩·광부품 대부분을 자체 생산. (verbatim: "We believe the use of both processes ... is unique in our industry. We manufacture the majority of the laser chips and optical components that are used in our products.")
  - C4 [fact]: 제조 3거점 — Sugar Land(Texas), Ningbo(China), Taipei(Taiwan). R&D 추가 거점 Duluth, Georgia. (verbatim: "We have three manufacturing sites: Sugar Land, Texas, Ningbo, China and Taipei, Taiwan ... additional research and development facility in Duluth, Georgia.") ※ 미션의 "쑤저우(Suzhou)"는 오기 — 실제는 Ningbo. (Suzhou는 경쟁사 InnoLight 소재지로만 등장)
  - C5 [fact]: 레이저칩은 Sugar Land에서만 제조(레이저 설계팀 위치). Taiwan은 butterfly laser·트랜시버(data center/telecom/FTTH)·CATV 옥외장비(앰프) 조립. China는 저임금 활용한 노동집약 부품. (verbatim: "We manufacture our laser chips only within our Sugar Land facility")
  - C6 [fact]: MBE 레이저 공정은 Sugar Land 단일 거점에만 존재 → 단일 거점 리스크. (verbatim: "this process is currently conducted and located solely at our wafer fabrication facility in Sugar Land, Texas")
  - C7 [fact]: 고객 집중도 매우 높음 — 2025년 top10 고객이 매출 96.6% (2024: 95%, 2023: 92.7%). (verbatim: "our top ten customers represented 96.6%, 95% and 92.7% of our revenue")
  - C8 [fact]: 2025년 Digicomm(CATV 유통) 53.1%, Microsoft(data center) 28.8% — 두 고객이 매출 >10% 차지. 2024년엔 Microsoft 43.7%, Oracle 12.4%, Digicomm 34.1%. (verbatim: "In 2025, Digicomm represented 53.1% of our revenue and Microsoft represented 28.8%")
  - C9 [fact]: DOCSIS 4.0 대응 1.8 GHz 앰프 제품 개발 중 — R&D 비용에 "DOCSIS 4.0 capable CATV products, including 1.8 GHz-capable amplifier products" 포함. 2025년 800G·1.6T 데이터센터 고객 관심 증가로 R&D 급증.
  - C10 [fact]: 경쟁사 명시 — Broadcom류/Coherent/Lumentum/InnoLight(Suzhou)/Intel/Source Photonics/Sumitomo/Mitsubishi/Foxconn/Molex 등. 다수가 AAOI보다 큼. (verbatim: "Many of our competitors are larger than we are and have significantly greater financial ... resources")
  - C11 [fact]: Amazon.com NV Investment Holdings LLC에 2025-03-13 워런트 발행(주식 매수권). Customer Warrant.
- contradicts: 없음 (미션의 Suzhou 표기는 사실 오류로 정정)
- notes: 풀텍스트 curl로 확보(2.6MB). FY별 세그먼트 달러 표는 press release(P1-3)에서 보강.

## [P1-2] AAOI Q1 2026 실적 8-K (분기 ended 2026-03) — 세그먼트 매출·가이던스
- url: https://www.stocktitan.net/sec-filings/AAOI/8-k-applied-optoelectronics-inc-reports-material-event-248b6c9a6862.html (8-K exhibit 99.1 요약)
- type: news (1차 8-K 보도 요약)
- published: 2026-05 (Q1 2026 분기 보고)
- accessed: 2026-06-13
- reliability: B
- why-this-tier: 1차 8-K 수치 전달이나 SEC 원문 아닌 3자 집계. 수치는 IR 발표와 교차검증됨.
- claims:
  - C1 [fact]: Q1 2026 총매출 $151.144M, YoY +51.3% (Q1'25 $99.859M), QoQ +12.5% (Q4'25 $134.3M). 기록적 분기.
  - C2 [fact]: 세그먼트별 Q1 2026 — Datacenter $81.404M (+154.0% YoY), CATV $66.841M (+3.6% YoY), Telecom $2.559M (-12.9%), Other $0.340M. → 데이터센터가 처음으로 CATV 추월, 총매출의 ~54%.
  - C3 [fact]: GAAP 총이익률 29.1% (Q1'25 30.6%, Q4'25 31.2% 대비 하락). 영업손실 $(12.991)M, GAAP 순손실 $(14.281)M / $(0.19) EPS; non-GAAP 순손실 $(4.941)M / $(0.07).
  - C4 [fact]: Q2 2026 가이던스 매출 $180~198M, non-GAAP GM 29~30%.
  - C5 [fact]: Q1 2026에 대형 하이퍼스케일러 1곳에 800G 첫 볼륨 출하; Q2부터 강한 800G 볼륨 램프 예상.
- contradicts: 없음
- notes: 여전히 영업적자 — 외형 급성장하나 수익성 미달성. 세그먼트 수치는 IR press release와 일치 추정.

## [P1-3] AAOI FY2025 4분기·연간 실적 발표 (GlobeNewswire) — 연간 세그먼트 매출
- url: https://www.globenewswire.com/news-release/2026/02/26/3246121/0/en/applied-optoelectronics-reports-fourth-quarter-and-full-year-2025-results.html
- type: news (IR 공식 배포)
- published: 2026-02-26
- accessed: 2026-06-13
- reliability: B
- why-this-tier: 회사 공식 IR 배포(자기이해 당사자)이나 GAAP 수치, 8-K 동반. 사실관계 신뢰 높음.
- claims:
  - C1 [fact]: FY2025 총매출 $455.7M (FY2024 $249.4M 대비 +82.8%).
  - C2 [fact]: FY2025 세그먼트 — CATV $245.124M, Datacenter $195.651M, Telecom $13.729M, Other $1.211M. → 연간 기준 CATV가 여전히 최대(54%), Datacenter 43%, Telecom 3%.
  - C3 [fact]: Q4 2025 세그먼트 — Datacenter $74.876M, CATV $54.002M, Telecom $5.111M, Other $0.285M. → Q4부터 분기 기준 데이터센터가 CATV 추월 시작.
  - C4 [fact]: FY2025 GAAP GM 30.0% (2024 24.8%), non-GAAP 30.9% (2024 25.1%).
  - C5 [fact]: CATV는 북미 케이블 사업자의 1.8 GHz 앰프 수요로 사상 최대 분기 기록.
- contradicts: 없음
- notes: 연간(CATV 우위) vs 분기(Q1'26 데이터센터 우위) 구도 전환을 명확히 보여줌.

## [P1-4] AAOI Q1 2026 어닝콜 트랜스크립트 (AOL/Motley Fool) — capacity·1.6T·텍사스
- url: https://www.aol.com/articles/aaoi-q1-2026-earnings-call-224537689.html
- type: news (transcript)
- published: 2026-05 (Q1 2026 콜)
- accessed: 2026-06-13
- reliability: B
- why-this-tier: 경영진 발언 1차 인용이나 capacity 수치는 회사 자기주장(D about truth). 다수 미검증.
- claims:
  - C1 [fact]: 800G/1.6T capacity — Q1 말 10만 units/month exit, 이번 분기 목표 15만; 연말 65만+ pieces; 2027 말 93만+ pieces 목표. (verbatim: "Exited Q1 with 100,000 units per month of 800G/1.6T capacity; target is 150,000 this quarter")
  - C2 [fact]: 미국(Texas) 생산 비중 — Q1 2026 약 30%, 2027까지 절반 이상 목표. (verbatim: "about 30% of that output coming from Texas" → "over half of that output coming from Texas")
  - C3 [fact]: 1.6T — 또 다른 장기 대형 하이퍼스케일러로부터 첫 볼륨 오더 수주. 1.6T 오더 Q3 조기 가능, 연내 전량 인도 목표; 1.6T는 연내 기여 시작·2027 본격 램프. (verbatim: "received our first volume order for our 1.6T transceiver from another long-term major hyperscale customer")
  - C4 [fact]: 고객명 비공개 — 직접 질문에 "we have not said who they are".
  - C5 [fact]: 텍사스 제조 면적 ~90만 sq ft로 확장 — HQ 13.5만 + Pearland 신축 2동 38.8만 + 개발중 21만 + Houston 15.4만. 21만 sq ft 신시설은 800G·1.6T 전용, Q3 초기 생산 개시.
  - C6 [fact]: FY2026 가이던스 — 매출 $1.1B 초과 기대, non-GAAP 영업이익 $140M 초과. "이 매출 수준은 시장 수요가 아니라 생산능력·공급망에 의해 제한"된다 주장.
- contradicts: P1-3 C5(미션 가정한 "$150M 단일 투자, 50만 sq ft")와 부분 상충 — 실제는 다건물 90만 sq ft 포트폴리오.
- notes: capacity·미국비중·1.6T 시점은 경영진 전망(B/D). 미달 리스크 존재. $1.1B 가이던스는 기존 $1B 목표서 상향.

## [P1-5] Amazon $4B 워런트/구매계약 (복수 출처 종합) — 핵심 고객 딜 구조
- url: https://www.fierce-network.com/broadband/aoi-signs-4b-deal-aws-probably ; https://www.streetinsider.com/Corporate+News/...24498158.html
- type: news
- published: 2025-03 (계약), 보도 2025
- accessed: 2026-06-13
- reliability: B
- why-this-tier: 8-K 기반 보도(다수 매체 일치)이나 "$4B"는 잠재 상한이지 확정 주문 아님 — 해석 주의.
- claims:
  - C1 [fact]: 2025-03-13 Amazon.com NV Investment Holdings LLC와 거래계약; 800Gbps 트랜시버 대상, 10년간 최대 $4B 규모.
  - C2 [fact]: 워런트로 Amazon에 최대 7.945M주 매수권(행사가 $23.70). 1,324,233주는 발행 즉시 vesting, 나머지는 Amazon의 재량적 구매액에 따라 단계 vesting(누적 $4B까지).
  - C3 [fact]: $4B은 확정 약정이 아니라 재량적 구매 상한 — "discretionary purchases up to $4 billion, not a confirmed order".
- contradicts: 일부 언론의 "$4B 확정 주문" 표현은 과장 — 사실은 조건부 상한.
- notes: AWS 추정이나 공식 미확인("probably"). Microsoft(28.8%)·Digicomm(53.1%)과 함께 Amazon이 800G 핵심 잠재고객.

## [P1-6] AOI Quantum18 / DOCSIS 4.0 CATV 제품 (검색 종합) — CATV 로드맵
- url: https://investors.ao-inc.com/news-releases/news-release-details/aoi-announces-quantum18tm-product-series-simplify-technology
- type: vendor
- published: 2025 (undated 정확일 미확보, IR 타임아웃)
- accessed: 2026-06-13
- reliability: C
- why-this-tier: IR 원문 직접 확보 실패(타임아웃), 검색 스니펫 종합. 사실 존재는 B, 세부는 C.
- claims:
  - C1 [fact]: Quantum18 1.8GHz Node — DOCSIS 4.0 및 이후 업그레이드 대비; 기존 GS7000 하우징 내 1.8GHz 업그레이드 가능, DOCSIS 3.1/4.0 Remote PHY Device 상호운용.
  - C2 [fact]: Quantum18 1.8GHz System Amplifier·Broadband Line Extender(Motorola 하우징용) 추가; AOI 1.8GHz 앰프 + QuantumLink 원격관리SW가 Charter Communications DOCSIS 업그레이드용으로 qualified.
  - C3 [fact]: Mediacom DOCSIS 4.0 딜 언급(Simply Wall St) — CATV 벤더 내러티브 강화.
- contradicts: 어닝콜(P1-4)에서 DOCSIS 4.0 직접 언급 적고 CATV는 "1.8 GHz 앰프 수요" 중심.
- notes: CATV 성장은 DOCSIS 4.0 전환 + 1.8GHz 앰프 수요. Digicomm(유통사) 경유 판매 구조라 최종 MSO(Charter/Mediacom) 식별 간접적.
