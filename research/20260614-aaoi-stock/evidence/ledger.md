# Consolidated Evidence Ledger — AAOI (global IDs S1..Sn)
Base date 2026-06-13 · accessed 2026-06-14 · deduped by URL, ordered by citation importance.
Tiers: A=primary SEC/filing · B=major outlet/IR/transcript/analyst firm · C=community/blog/aggregator · D=promo/AI-aggregator/undated · S-strong/S-weak=sentiment · F=forecast-market.

## Conflict table
| Question | Claim A (src) | Claim B (src) | Resolution |
|---|---|---|---|
| 최대 고객 비중 | Q1'26 10-Q: CATV 고객 ~44% (S1) | FY2025 10-K: Digicomm 53.1% (S4) | 기간 차이. FY2025 53.1% → Q1'26 44%. 둘 다 CATV 유통사 Digicomm로 추정(서류엔 AR에서만 명시). |
| 하이퍼스케일러 명시 | Q1'26 10-Q 두 DC고객 익명 26%/25% (S1) | FY2025 10-K: Microsoft 28.8% 명시 (S4) | FY2025엔 MS가 명시된 28.8% 고객. Q1'26은 익명화 — DC 고객 중 하나가 MS일 개연성 높음. |
| 컨센서스 목표가 | StockAnalysis 평균 $151.3 / 6인 "Buy" (S23) | MarketBeat 평균 $79.80 / 7인 "Hold" (S24) | MarketBeat은 2월 목표가 잔존(stale). Rosenblatt 5/8 $220 상향(S31) 반영한 StockAnalysis가 최신. |
| 시장점유 1위 | InnoLight 글로벌 #1 모듈 (S17) | Coherent >22.2% #1 (S21) | 범위 불일치(모듈 vs 부품). InnoLight=모듈 1위, Coherent=부품 강자. S21은 C-tier 불확실. |
| Nvidia 60% 범위 | InnoLight+Eoptolink 60% of Nvidia 800G "volume" (S18) | "incremental orders" 60% (S19) | 둘 다 C-tier. Nvidia 한정 수치이지 전체시장 아님. 불확실 태그. |
| 1.6T 고객 동일성 | $53M 800G+1.6T 같은 고객 (CFO, S8) | 1.6T는 "another" 고객 (콜, S3) | 상충 미해결. backlog 합산($324M) 시 이중계상 위험. |

---

## [S1] AAOI Q1 2026 Form 10-Q (period ended 2026-03-31) — PRIMARY
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926015620/aaoi20260331_10q.htm (mirror: stocktitan) · type: 10-Q · published: 2026-05-07 · reliability: A · was: P2-1/P3-5/P6-1/SK-3
- C1 [fact]: 매출 $151.144M, +51% YoY, +13% QoQ (4분기 연속 기록).
- C2 [fact]: 데이터센터 $81.404M = 53.9%, +154% YoY (첫 50% 초과). CATV $66.841M = 44.2%. Telecom $2.6M.
- C3 [fact]: GAAP 순손실 $(14.281)M, EPS $(0.19) — 전년 $(9.172)M/$(0.18)보다 손실 확대.
- C4 [fact]: GAAP 총마진 29.1% (전년 30.6%서 하락). non-GAAP 29.2% (전분기 31.4%).
- C5 [fact]: 영업현금흐름 $(85.353)M; capex $(58.225)M → 분기 FCF ≈ $(143.6)M.
- C6 [fact]: 현금성자산 $439.705M (+제한현금 = $449.377M); Dec'25 $216M서 급증(Q1 ~$382M 증자 반영).
- C7 [fact]: 전환사채 2030(2.75%) $129.5M; 비전환 차입 ~$41.2M → 총차입 ~$166–170M (콜에선 "$77M excl convertible"이라 했으나 10-Q 대차대조표 기준 차입금은 더 낮음).
- C8 [fact]: 상위 10고객 = 매출 98% (전년 97%). 3고객 >10%: CATV 1곳 ~44%, DC 2곳 ~26%/~25%.
- C9 [fact]: 매출채권 $298.996M 중 $222.7M(~74%)이 Digicomm International.
- C10 [fact]: 발행주식 78.971M (3/31); Q1 공모로 3.754M주·순 $382.449M 조달.
- notes: 검증자 정정 — capex $58.2M(투자총유출 $68.1M과 구분), 총차입 ~$166M(stocktitan의 $77M+$130M=$207M은 과대). Digicomm은 AR 주석에만 명시, ~44% 매출 고객=Digicomm은 추정.

## [S2] AAOI Q4 & FY2025 실적 (8-K EX-99.1 / GlobeNewswire) — PRIMARY
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000168316826001315/aaoi_ex9901.htm · type: 8-K/PR · published: 2026-02-26 · reliability: A · was: P1-5/P2-2
- C1 [fact]: Q4'25 매출 $134.3M (+33.9% YoY); GAAP GM 31.2%; GAAP 순손실 $2.0M ($0.03).
- C2 [fact]: FY2025 매출 $455.7M (+82.7% YoY); GAAP GM 30.0%; GAAP 순손실 $38.2M ($0.64); non-GAAP 순손실 $15.7M ($0.26).
- C3 [fact]: FY2025 세그먼트 — 데이터센터 $195.65M(42.9%); **CATV $245.12M(53.8%)** — CATV가 데이터센터보다 큼.
- C4 [fact]: Q1'26 가이던스 매출 $150–165M; non-GAAP GM 29–31%.

## [S3] AAOI Q1 2026 어닝콜 트랜스크립트
- url: https://www.fool.com/earnings/call-transcripts/ (+investing.com, theglobeandmail) · type: 트랜스크립트 · published: 2026-05-07 · reliability: B(발언)/C(전망) · was: P2-5/P3-7/P6-2
- C1 [fact]: Q2'26 가이던스 매출 $180–198M; non-GAAP GM 29–30%; non-GAAP EPS $(0.03)~+$0.03(손익분기 걸침).
- C2 [fact]: FY2026 매출 >$1.1B(기존 $1.0B서 상향); non-GAAP 영업이익 >$140M. "수요가 아니라 생산능력이 제약."
- C3 [mgmt]: CEO "non-GAAP 기준 이번 분기(Q2)부터 흑자에 근접"; GM 2026말 35%, 2026 Q4 >40% 목표. GAAP 흑자는 미가이드.
- C4 [fact]: Q1 800G 매출 $4.6M(=DC매출 5.6%) — AI 램프 초기 소액.
- C5 [mgmt-forecast]: 2027 중반 DC 런레이트 ~$471M/월; 2027 1.6T TAM >$2B. (공격적 포부, C-tier.)
- C6 [fact]: 고객집중 — 상위10 98%, CATV 1곳 44%, DC 2곳 26%/25%.
- C7 [mgmt]: $124M 주문(1.6T+800G) 장기고객; 용량 Q1말 ~100k→Q2 150k→2026말 >650k→2027말 >930k/월.

## [S4] AAOI FY2025 Form 10-K — PRIMARY (고객집중 명시)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926005875/aaoi20251231_10k.htm · type: 10-K · published: 2026-02 · reliability: A · was: SK-4
- C1 [fact]: FY2025 Digicomm = 매출 53.1%; **Microsoft = 28.8%**; 상위10 = 96.6%. (두 고객 ≈82%.)
- notes: 하이퍼스케일러(MS) 매출은 실재·명시. Q1'26 10-Q는 DC 고객 익명화(26%/25%) — 그 중 하나가 MS일 개연성.

## [S5] $600M ATM 증자 프로그램 (424B5/8-K) — PRIMARY
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000110465926061146/tm2614157-1_424b5.htm · type: 424B5 · published: 2026-05-14 · reliability: A · was: P2-3/P6-5/SK-10
- C1 [fact]: 2026-05-14 최대 $600M ATM(Raymond James, Needham).
- C2 [fact]: 발행주식 80,242,767주(5/13); 직전가 $223.10.
- C3 [fact/calc]: $223.10 기준 ~2.69M주(~3.3% 희석); 주가 $90 하락 시 ~6.67M주(~8.3%) — 희석은 주가에 반비례.
- C4 [fact]: 용도 — 일반기업목적(부채상환·운전자본·capex·인수). Q1 $382M 공모에 이은 추가 희석.
- notes: 발표일 주가 +27.8% (시장은 성장자금으로 해석).

## [S6] 800G $71M 추가(upsized) 주문 PR
- url: https://investors.ao-inc.com/news-releases/... (mirror stocktitan) · type: 회사 PR · published: 2026-04-02 · reliability: C(발행사 자체) · was: P3-1/SK-5
- C1 [PR-fact]: "$71M 800G 단일모드 주문" 미명시 하이퍼스케일러.
- C2 [PR-fact]: "3월 중순 이후 이 고객으로부터 $124M 주문"(= $53M+$71M 동일고객).
- C3 [verbatim]: "제품 인증 후 납품 시작 예정" — 아직 미인증·조건부.
- C4 [verbatim]: FLS 위험 "고객 주문의 규모·수량 축소" 명시. 별도 고객에 800G 1만대 첫 출하.
- notes: 전량 미감사 파이프라인, 취소 가능.

## [S7] 1.6T 첫 대량주문 >$200M PR
- url: https://www.lightreading.com/.../aoi-receives-first-volume-order-of-1-6t... · type: 트레이드프레스(PR 전달) · published: 2026-03-09 · reliability: B/C · was: P1-8/P3-2/SK-6
- C1 [PR-fact]: 1.6T 첫 대량주문 ">$200M" 장기 하이퍼스케일러. 최대 단일 발표.
- C2 [fact]: 출하 2026 Q3 시작~Q4 완료, 인증 조건부.
- C3 [verbatim]: 주문으로 "이 고객이 이전의 10%+ 고객 지위로 복귀" — 즉 한 번 이탈했던 고객.
- C4 [PR]: 용량 2026말 >500k 통합 800G+1.6T/월 목표(콜에선 650k로 상향).

## [S8] $53M 800G 주문 PR + 고객 연결
- url: https://www.investing.com/news/company-news/applied-optoelectronics-secures-53m-order... · type: B/D · published: 2026-03-24 · reliability: B(금액) · was: P1-10/P3-3
- C1 [PR-fact]: 800G 초기 대량주문 ">$53M"; 출하 Q2'26~mid-Q3.
- C2 [attributed]: CFO Murry — "1.6T 주문과 동일 고객." → S3 C(콜 "another")와 상충, 이중계상 위험.

## [S9] 2025-12 첫 800G 대량주문 PR
- url: https://www.globenewswire.com/news-release/2025/12/10/... · type: 회사 PR · published: 2025-12-10 · reliability: B · was: P3-4
- C1 [PR-fact]: 첫 800G 대량주문, Q4'25 매출기여 "$4–8M". (소액 시작.)

## [S10] Amazon 워런트 계약 (8-K) — "$4B"의 실체
- url: https://www.sec.gov/Archives/edgar/data/0001158114/.../tm2614157d2_8k.htm · type: A(8-K)+B(보도) · published: 2025-03-13 · reliability: A(조건) · was: P3-8/P4-9/SK-7
- C1 [fact]: Amazon 대상 워런트 최대 7,945,399주; 1,324,233주 즉시 베스팅, 나머지는 Amazon 재량 구매 누적 최대 $4B(10년)에 연동.
- C2 [fact]: 행사가 $23.70, 2035-03-13까지.
- notes: **"$4B Nvidia 베팅"은 오류** — 실제는 Amazon 워런트 상한(조건부·희석성). Amazon은 확정 상대방이나 베스팅은 미보장.

## [S11] fpx.world 네트워킹 공급망 분석 (Nvidia 반증)
- url: https://research.fpx.world/p/part-2-beyond-power-the-networking · type: 독립 애널 · published: 2026 · reliability: D · was: P3-6
- C1 [analysis]: AAOI는 광범위 광부품 벤더로 1회 일반 언급될 뿐, **Nvidia 직접 공급(NVLink/Spectrum-X 인증) 미확인**. Nvidia $4B 광학 지출은 Lumentum·Coherent에 각 $2B(별도 보도).

## [S12] AAOI Q3 2025 실적 (8-K EX-99.1) — PRIMARY
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000168316825008029/aaoi_ex9901.htm · type: 8-K · published: 2025-11-06 · reliability: A · was: P1-4
- C1 [fact]: Q3'25 매출 $118.6M; GAAP GM 28.0%; GAAP 순손실 $17.9M. CATV 사상 최대(1.8GHz 증폭기). DC는 출하시점 탓 기대 소폭 하회.
- C2 [fact]: 위험요인에 중국 관세·미중관계·국제무역과세 명시.

## [S13] AAOI Q4 2025 어닝콜 (Motley Fool)
- url: https://www.fool.com/earnings/call-transcripts/2026/02/26/... · type: 트랜스크립트 · published: 2026-02-26 · reliability: B · was: P1-6
- C1 [fact]: 800G/1.6T 설계의 중국산 부품 "10% 미만", "거의 0으로 축소 경로".
- C2 [fact]: FY2025 DC ~$196M(+32%), CATV $245M(거의 3배).
- C3 [mgmt]: 자체 레이저칩이 전략 우위; 텍사스 레이저 생산능력 2027 중반까지 3배.

## [S14] Sugar Land 확장 PR
- url: https://www.globenewswire.com/news-release/2025/10/28/... · type: 회사 PR · published: 2025-10-28 · reliability: B · was: P1-3
- C1 [fact]: 신규 210,000 sq ft AI DC 트랜시버 공장, 2026 여름 가동; 투자 >$150M.
- C2 [claim]: "완공 시 미국 내 AI DC 트랜시버 최대 생산능력" (벤더 수퍼러티브).

## [S15] Houston 권역 90만 sq ft 확장 PR
- url: https://investors.ao-inc.com/news-releases/news-release-details/aoi-expands-its-houston-area-footprint-900000-square-feet · type: 회사 PR(검색요약) · published: 2026 · reliability: B · was: P1-7
- C1 [fact]: Houston 권역 ~900,000 sq ft로 확대(6.5배+). 글로벌 인력 ~4,800(Ningbo 2,927 최대=CATV/레거시, Houston 508).

## [S16] 텍사스 제조·수직계열화 (Yahoo/검색)
- url: https://finance.yahoo.com/news/applied-optoelectronics-expands-texas-manufacturing-223607785.html · type: 뉴스 종합 · published: 2025–2026 · reliability: B · was: P4-5
- C1 [fact]: 400G/800G 트랜시버에 100% 자체 레이저(InP) 사용 — 광원 자체통제하는 소수 벤더.
- C2 [fact]: 800G 양산 결함 <50ppm; 노동시간 -90%, 사이클타임 -35%.
- C3 [fact]: 2026-04-29 텍사스 반도체혁신기금(TSIF) $20.9M 보조금.

## [S17] LightCounting 시장 개관
- url: https://www.lightcounting.com/newsletter/en/june-2025-quarterly-market-update-332 · type: 애널펌(검색 전달) · published: 2025 · reliability: B · was: P4-1
- C1 [fact]: 광트랜시버 시장 2025 >$23B(+50%); 800G 출하량 +60%, 2026 2배+ 전망; 1.6T 칩셋 매출 2026 >$2B.
- C2 [fact]: InnoLight 2024 글로벌 #1.

## [S18] PhotonCap "중국이 톱10 중 7"
- url: https://photoncap.net/p/chinese-optical-modules-own-7-of · type: Substack · published: 2026-04-18 · reliability: C · was: P4-2
- C1 [fact,C]: 2024 글로벌 톱10 모듈 중 7곳이 중국. InnoLight ~$3.3B(#1), Eoptolink #3 ~$1.2B(+175%).
- C2 [fact,C]: InnoLight+Eoptolink가 Nvidia 800G 물량 ~60%. 모듈 net마진 20–33%; 칩(DSP/EML)이 고마진(Broadcom ~68% GM). 이익풀은 칩에.

## [S19] ip-fiber "InnoLight+Eoptolink 800G 60%"
- url: https://ip-fiber.com/blogs/news/nvidia-orders-surge-innolight-and-eoptolink-dominate-60-of-800g-sfp-optical-modules-supply · type: 벤더 블로그 · published: 2025-11-11 · reliability: C/D · was: P4-3
- C1 [fact,C]: Nvidia "추가" 800G 주문의 60%를 InnoLight+Eoptolink, 나머지 40% Coherent/Lumentum/Broadcom. AAOI 미언급.

## [S20] Cignal AI 800GbE 전망
- url: https://cignal.ai/2025/05/800gbe-optics-shipments-to-grow-60-in-2025/ · type: 광학 전문 애널펌 · published: 2025-05-07 · reliability: B+ · was: P4-4
- C1 [fact]: 800GbE 출하 +60%(2025). 2024 데이터콤 모듈 리더 InnoLight·Coherent·Eoptolink. AAOI 리더에 미포함.

## [S21] 트랜시버 마진/가격압박 동학
- url: https://www.intelmarketresearch.com/optical-transceivers-market-13887 · type: 시장조사 애그리게이터 · published: 2025–2026 · reliability: C · was: P4-6
- C1 [fact,directional]: 트랜시버 GM 통상 25–35%(타 반도체 45–60% 대비 낮음). "신속도등급 선점 프리미엄 후 성숙하며 압축되는 트레드밀."
- C2 [fact]: Marvell·Broadcom이 코히런트 DSP를 하이퍼스케일러에 직납 → 통합벤더 마진 잠식.

## [S22] 100gmodules 톱 트랜시버 제조사 2026
- url: https://www.100gmodules.com/info/2026-top-optical-transceiver-manufacturers-103418406.html · type: 벤더 블로그 · published: 2026-03-09 · reliability: C/D · was: P4-7
- C1 [fact]: InnoLight 2024 ~$3.3B(+122.6%). Eoptolink net마진 33%. AAOI는 "Amazon $4B 800G OSFP 계약"으로만 언급, 종합 순위 미부여.
- C2 [verbatim]: "정확한 점유율은 방법론마다 달라 특정 어렵다."

## [S23] StockAnalysis.com 예측 (밸류에이션 핵심)
- url: https://stockanalysis.com/stocks/aaoi/forecast/ · type: 애그리게이터(브로커 컨센서스) · data-date: 2026-06-12 · reliability: A- · was: P5-1
- C1 [fact]: 2026-06-12 종가 $169.05. 컨센서스 "Buy", 6인.
- C2 [fact]: 평균 목표가 $151.3 (현재가 대비 -10.5%); 중앙값 $160; 범위 $57.5–$220.
- C3 [forecast]: 매출 FY26 $1.03B(+126%), FY27 $2.57B. EPS FY25 -$0.26 → FY26 +$0.89 → FY27 +$4.77.
- notes: **현재가가 평균 목표가를 상회.**

## [S24] MarketBeat 예측
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/forecast/ · type: 애그리게이터 · data-date: 2026-06-12 · reliability: B+ · was: P5-2
- C1 [fact]: 컨센서스 "Hold", 7인(Buy3/Hold3/Sell1). 평균 목표가 $79.80, 범위 $50–$160.
- notes: 2월 목표가 잔존으로 stale; S31(Rosenblatt $220) 미반영.

## [S25] Yahoo Finance 시세
- url: https://finance.yahoo.com/quote/AAOI/ · type: 애그리게이터 · data-date: 2026-06-12 · reliability: A- · was: P5-3
- C1 [fact]: $169.05; 시총 $13.565B; 52주 $15.90–$233.67; P/S(TTM) 22.23; EV $13.41B; 발행주 ~80.2M.

## [S26] Simply Wall St 밸류에이션
- url: https://simplywall.st/stocks/us/tech/nasdaq-aaoi/applied-optoelectronics · type: 모델 기반 · data-date: 2026-06-12 · reliability: B(단일모델) · was: P5-4
- C1 [model]: "공정가치" $151.3(실은 컨센서스 목표가 재사용, 독립 DCF 아님) → 11.7% 고평가. P/S 26.8x; P/E 음수.

## [S27] 수익률 (financecharts/검색)
- url: https://www.financecharts.com/stocks/AAOI/summary/price · type: 애그리게이터 · data-date: 2026-06 · reliability: B+ · was: P5-6
- C1 [fact]: 1년 총수익 +1,065.62%; YTD +367~464%(소스 불일치). 52주 고 $233.67(2026-05-13), 저 $15.29(2025-06-13).

## [S28] Zacks 추정·랭크
- url: https://www.zacks.com/stock/quote/AAOI/detailed-earning-estimates · type: 애그리게이터/오피니언 · data-date: 2026-06 · reliability: A-(추정)/B · was: P5-7
- C1 [fact]: Zacks Rank #3(Hold). 2026 EPS 컨센서스 $0.84(60일간 +52.7%); 매출 YoY 2026 +107.6%.
- C2 [opinion]: 2026-04-06 "P/S 6.68x 고평가" — 당시 6.68x가 지금 ~26.8x. 멀티플 폭발.

## [S29] Coherent(COHR) 개요 — PEER
- url: https://stockanalysis.com/stocks/cohr/ · data-date: 2026-06-12 · reliability: A- · was: P5-8
- C1 [fact]: $385.03; 시총 $75.33B; 매출TTM $6.60B; Fwd P/E 51.7; P/S ~11.4x.

## [S30] Lumentum(LITE) 개요 — PEER
- url: https://stockanalysis.com/stocks/lite/ · data-date: 2026-06-12 · reliability: A- · was: P5-9
- C1 [fact]: $921.56; 시총 $71.70B; 매출TTM $2.49B; Fwd P/E 58.2; P/S ~28.8x; 컨센서스 "Buy" 목표 $1,113(+20.8%).

## [S31] Rosenblatt 목표가 $220 상향
- url: https://www.gurufocus.com/news/8846039/ · type: 애널 액션 뉴스 · published: 2026-05-08 · reliability: B+ · was: P5-11
- C1 [fact]: 2026-05-08 Rosenblatt 목표가 $140→$220, Buy 유지. 근거: 800G/1.6T 수요, Amazon 초기 800G 매출, Oracle 인증 가능성.

## [S32] SemiAnalysis CPO 지연 리포트 급락
- url: https://www.gurufocus.com/news/8908427/ (+seekingalpha) · type: 뉴스 · published: 2026-06-09 · reliability: B · was: P6-3/SK-11
- C1 [fact]: 2026-06-09 AAOI -14%(일부 -17%), COHR -11%, LITE -8%. 리포트가 대규모 CPO/800VDC를 2028–29로 지연 시사.
- C2 [nuance]: Nvidia SVP는 CPO 지연 부인. CPO 지연은 플러그형 트랜시버(AAOI)엔 기계적으로 +지만, 급락은 수요시점 우려·모멘텀 되돌림.

## [S33] 2017 Amazon 붕괴 선례 — PRIMARY+분석
- url: SEC 8-K https://www.sec.gov/Archives/edgar/data/0001158114/000168316817002645/applied_8k-ex9901.htm (+investorplace) · published: 2017 · reliability: A/B · was: P6-4/SK-1
- C1 [fact]: 2016 Amazon=매출 54.6%, MS=18.3%. 2017 Q3 Amazon이 47%→10%로 급감(40G→100G 전환). 주가 -34%, 이후 ~$2까지.
- notes: 단일 하이퍼스케일러 수요가 아키텍처 사이클에 매우 취소가능함을 입증한 직접 선례. 동일 CEO/CFO가 현재도 경영.

## [S34] 2018 폭락/경영진 연속성 (숏 논거 블로그)
- url: https://bmfreports.medium.com/applied-optoelectronics-aaoi-an-optical-illusion... · type: 베어 블로그 · reliability: C · was: SK-2
- C1 [fact]: 100G 과열 후 제조이슈·고객이탈로 >90% 폭락, 증권소송. 동일 CEO(Thompson Lin)·CFO(Stefan Murry).

## [S35] 전환사채 교환 (2024-12)
- url: https://investors.ao-inc.com/news-releases/news-release-details/applied-optoelectronics-closes-exchange-2026-notes-and · type: 회사 PR · published: 2024-12 · reliability: B · was: P6-6
- C1 [fact]: 5.25% 2026 노트 ~$76.7M을 2.75% 2030 노트 $125M + 1.49M주 + 현금으로 교환.

## [S36] 숏·내부자매도 (MarketBeat/StocksToTrade)
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/short-interest · type: 애그리게이터 · published: 2026-06 · reliability: C · was: P6-7
- C1 [fact,range]: 숏 ~14–20% of float(소스 불일치). 내부자 매도 3개월간 다수, 매수 0($62.8M 매도 인용). 주가 2/28 이후 +110%.

## [S37] fintel 숏인터레스트 (거래소 피드)
- url: https://fintel.io/ss/us/aaoi · type: 숏데이터 · data-date: 2026-06-12 · reliability: B · was: P7-2
- C1 [fact]: 숏 10,036,132주 = float 13.19% (1월 ~18%서 하락). Days-to-cover 0.62 — 스퀴즈 연료 거의 소진.

## [S38] StockTwits 리테일 심리
- url: https://stocktwits.com/symbol/AAOI · type: 소셜 심리 · accessed: 2026-06-14 · reliability: S-strong · was: P7-1/P7-5
- C1 [sentiment]: 6월 69% Bullish(~21.8k 메시지) — 5/14 "extremely bullish"(메시지 +116%/24h, $233 기록 부근)서 냉각. 단일 플랫폼·대N.

## [S39] MarketBeat 기관보유
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/institutional-ownership/ · type: 13F 애그리게이터 · data-date: 2026-06-12 · reliability: B · was: P7-3
- C1 [fact]: 기관보유 61.70%. 매수기관 164 vs 매도 47; 순유입 $483M(TTM). Invesco·BlackRock 대량 추가. (13F는 후행.)

## [S40] Citron 숏 리포트
- url: https://stocktwits.com/news-articles/markets/equity/citron-shorts-applied-optoelectronics... · type: 뉴스 · published: 2026-04-10 · reliability: B/S-strong · was: P7-6
- C1 [fact]: 2026-04-10 Citron 숏, "밸류에이션이 펀더멘털과 괴리", 고객집중·저마진 지적.
- C2 [sentiment]: 리포트 당일 주가 +11% — 모멘텀이 베어 압도(후기 과열 신호이기도).

## [S41] 모멘텀·내부자매도·레버리지 ETF (Timothy Sykes)
- url: https://www.timothysykes.com/news/applied-optoelectronics-inc-aaoi-news-2026_06_10/ · type: 트레이딩 뉴스 · published: 2026-06-10 · reliability: C · was: P7-7
- C1 [fact,C]: 임원 3인 매도(예: 5/15 ~$5.83M). 신규 2X 일일 레버리지 단일종목 ETF 출시 → 변동성 증폭.

## [S42] 변동성·드로다운 이력 (Trefis)
- url: https://www.trefis.com/stock/aaoi/articles/602239/ · type: 분석 · published: 2026-06-10 · reliability: B/C · was: P6-8/SK-12
- C1 [fact]: AAOI는 스트레스기 S&P의 ~3배 낙폭. 2022 -72%(회복 ~18개월), 2018 -44%(회복 ~73개월). 단일일 -17% 발생.
- C2 [claim]: 모델상 ~$163~166로 "대체로 적정" — 상방 쿠션 적음.

## [S43] 247wallst $108 목표 (과열 캠프)
- url: https://247wallst.com/investing/2026/04/11/...108-18-target... · type: 오피니언 · published: 2026-04-11 · reliability: C · was: P7-8
- C1 [analyst]: $108.18 목표 "제한적 상방" — 과열 캠프 대표(이후 주가가 상회해 방향은 빗나감).

## [S44] Reddit/WSB 심리 (검색 종합)
- url: 복합(r/wallstreetbets, r/stocks) · published: 2026 Mar–May · reliability: S-weak · was: P7-9
- C1 [sentiment]: 3월 65–70(bullish) → 5월 초 셀오프 때 18(very bearish). 가격에 반사적 추종(선행 아님).

## [S45] 옵션/내재변동성 (검색 종합)
- url: 복합(Market Chameleon 등) · published: 2026-05 · reliability: C · was: P7-11
- C1 [fact,C]: IV ~158.85, IV Rank 95.24%(2026-05-05) — 양방향 거대 변동성 가격화(확신 아닌 불확실).

## [S46] B. Riley Neutral 하향
- url: https://finance.yahoo.com/markets/stocks/articles/applied-optoelectronics-aaoi-story-shifting-150817310.html · type: 애널 뉴스 · reliability: C · was: P6-10
- C1 [fact]: B. Riley Neutral, 실행리스크·고객집중·미정상화 수익성 지적.
