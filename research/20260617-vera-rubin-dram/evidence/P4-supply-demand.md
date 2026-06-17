# P4 Evidence Ledger — 메모리 수급·공급부족 해석

관점: Vera Rubin DRAM 축소가 "수요 감소"가 아니라 "공급부족(품귀)·원가제약" 탓이라는 가설 검증.
accessed: 2026-06-17 (전 항목 공통) · recency ON · 가격/가동률=[fact], 전망=[forecast]

---

## [P4-1] Morgan Stanley — "엔비디아 메모리 반토막은 진짜 공급난, 수요 약화 아님"
- https://news.futunn.com/en/post/74271603/ · 뉴스(IB코멘트 인용) · published 2026-06 · accessed 2026-06-17 · reliability B · 글로벌 IB 코멘트 2차 보도
- claims:
  - C1 [fact]: MS는 NVIDIA의 Vera Rubin 랙 메모리 구성 축소가 "공급 측 제약(supply-side constraints)에 의한 것이지 수요 약화가 아니다"라고 확인. 조정의 유일한 목적은 "DRAM 부족이 GPU 랙 판매에 미치는 영향을 최소화"하는 것.
  - C2 [fact]: "공급 제약이 AI 발전의 가장 큰 장애물(biggest obstacle)이 됐다." NVIDIA·CSP는 "확보 가능한 모든 GB의 SOCAMM 메모리를 사겠다"는 의향, 공급 회복 시 즉시 고용량 구성으로 복귀.
  - C3 [fact]: MS, 2026 글로벌 반도체 매출 전망 $910B → $1.607T로 상향. DRAM 전망 $150.3B → $581.9B로 대폭 상향.
  - C4 [forecast]: DRAM·NAND 공급부족은 2026 하반기부터 더 확대, 업계는 2027년 부족 심도가 2026년을 능가할 것으로 예상.
- notes: 이 항목이 P4 핵심 가설을 가장 직접적으로 입증. "재주문 사이클 중첩(double-order)"이 아닌 "진짜 부족"이라고 명시.

## [P4-2] Morgan Stanley — 스펙컷 진실 / Jensen "메모리 수요 붐 수년 지속"
- https://www.tradingkey.com/analysis/stocks/us-stocks/261953248-... · 뉴스 · published 2026-06-08 · accessed 2026-06-17 · reliability B · 시장정보 매체
- claims:
  - C1 [fact]: 축소 조정은 "전적으로 공급 측 제약에 의한 것이며 약한 수요 때문이 아니다(driven entirely by supply-side constraints rather than weak demand)."
  - C2 [fact]: 차세대 랙 5.3만~7.0만 대를 55TB 구성으로 가정 시, 이들 랙의 SOCAMM 수요만으로 글로벌 DRAM 총수요의 약 5%에 근접.
  - C3 [forecast]: Jensen Huang — "메모리 부족 사이클의 끝이 보이지 않으며(no end in sight)" 수요 붐이 "수년간 지속될 수 있다."
  - C4 [forecast]: JPMorgan — 글로벌 메모리 시장 2028년 $1.7T 도달 가능 (DRAM $1.237T + NAND $454.5B).
- notes: 55TB 구성 = 시스템당 용량. 랙 5%만으로 글로벌 DRAM 5% 흡수 → 모듈당 축소가 총수요를 줄이지 않는다는 정량 근거.

## [P4-3] EBN — "반도체 급락 부른 엔비디아 용량 축소…알고보니 메모리 품귀 탓"
- https://www.ebn.co.kr/news/articleView.html?idxno=1711434 · 경제지 · published 2026-06-06 · accessed 2026-06-17 · reliability B+ · 국내 증권가 리포트 직접 인용
- claims:
  - C1 [fact]: LPDDR5X SOCAMM2 주력 용량 192GB → 96GB 하향. 192GB 물량은 반절로 줄어든 대신 96GB 모듈 주문량은 약 6배 폭증해 주력으로 변경, 64GB 모듈도 50% 증가.
  - C2 [fact]: 메리츠증권(김선우) — 원인은 메모리 공급 부족이지 수요 약화 아님. "현재 D램 업사이클은 아직 허리(mid-cycle)에도 못 미친 '허벅지' 수준", 현 조정은 "훌륭한 매수 기회."
  - C3 [fact]: 대신증권(류형근) — 대당 탑재량 축소에도 전체 TAM 불변 → 시장 예상보다 많은 GPU 출하 시사. "역대 최대 사이클에 더 많은 가치를 부여해야 할 때."
  - C4 [forecast]: 전체 SOCAMM2 LPDDR 수요량은 기존 전망 대비 10~20% 증가 추정(메리츠).
- notes: P4 가설의 국내 증권가 버전. "노이즈/매수기회" 해석의 1차 근거.

## [P4-4] Edaily — "SOCAMM 축소는 수요 둔화 아냐…삼전·하이닉스 조정은 매수 기회"
- https://marketin.edaily.co.kr/News/ReadE?newsId=03857286645478768 · 경제지 · published 2026-06-05 · accessed 2026-06-17 · reliability B+ · 증권사 목표가 직접 인용
- claims:
  - C1 [fact]: 미래에셋(김영건) — "SOCAMM 저용량 버전은 일부 준비되고 있던 것"으로 확인, 공급 제약 내 Vera CPU 채택 확대 조치. 목표가 삼성전자 55만원/SK하이닉스 380만원. 현 조정은 저가 매수 기회.
  - C2 [fact]: 대신(류형근) — SOCAMM 용량 8×192GB → 8×96GB로 추정. 한국 메모리 3사 LPDDR5X+SOCAMM 합산 공급량 2026년 180억 Gb → 2027년 290억 Gb 전망. 목표가 삼성 56만원/SK하이닉스 340만원.
  - C3 [fact]: 양사 모두 매수 의견 유지, 축소를 "공급 부족 하 최적화"로 해석(수요 악화 아님).
- notes: 정량(180억→290억 Gb)으로 절대 비트 수요는 오히려 증가. P10/P6에 교차.

## [P4-5] TrendForce — 2Q26 메모리 계약가 추가 상승 (AI 서버·LTA)
- https://www.trendforce.com/presscenter/news/20260331-12995.html · 시장조사기관 · published 2026-03-31 · accessed 2026-06-17 · reliability A · 1차 가격 데이터
- claims:
  - C1 [fact]: 2Q26 conventional DRAM 계약가 +58~63% QoQ, NAND +70~75% QoQ.
  - C2 [fact]: 공급사는 수익성 우월한 서버 DRAM 우선 배정, 핵심 고객과 LTA 협상으로 캐파 확보. 근시일 공급 여전히 타이트.
  - C3 [fact]: CSP는 안정 공급 확보 위해 고가 수용·LTA 체결 → 공급사 가격 결정력 강화.
- notes: 가격 폭등 = 품귀의 가격 신호. P4 핵심 정량.

## [P4-6] TrendForce — 1Q26 메모리 가격 사상 최대폭 상향 (DRAMpocalypse)
- https://www.trendforce.com/presscenter/news/20260202-12911.html · 시장조사기관 · published 2026-02-02 · accessed 2026-06-17 · reliability A · 1차 가격 데이터
- claims:
  - C1 [fact]: 1Q26 conventional DRAM +90~95% QoQ(기존 55~60%에서 상향), PC DRAM +100%↑(2배↑), 서버 DRAM ~+90%, LPDDR4X·LPDDR5X ~+90%, eSSD +53~58%, NAND +55~60%. 전 카테고리 사상 최대 QoQ.
  - C2 [fact]: 1Q26 주문량이 가용 생산능력을 크게 초과, 공급사는 수익성 높은 DRAM 우선 → NAND 캐파 일부를 DRAM으로 전환.
- notes: LPDDR5X(=SOCAMM 원자재) 자체가 90% 폭등 → NVIDIA 모듈 축소는 원가·공급 압박의 직접 결과.

## [P4-7] TrendForce/Counterpoint — 서버 DDR5 마진이 HBM 추월(가격 역전)
- https://www.trendforce.com/news/2026/03/23/news-while-ddr5-margins-reportedly-surpass-hbm-... · 시장조사기관 · published 2026-03-23 · accessed 2026-06-17 · reliability A · 업계 1차
- claims:
  - C1 [fact]: 마이크론 CEO Sanjay Mehrotra — "비(非)HBM 마진이 현재 HBM보다 높다." 마이크론 비HBM 마진 3QFY26 81%(이전 75%), HBM 마진 약 60%, 범용 DRAM 약 80%.
  - C2 [fact]: SK 최태원 회장 — HBM 마진 약 60% vs 범용 메모리 약 80% 시사.
  - C3 [fact]: (Counterpoint, 별도) DDR4 현물가 $2.10/Gb로 HBM3e $1.70/Gb 추월 — 레거시가 첨단보다 비싼 가격 역전. 시장 왜곡 정도를 방증.
- notes: 마진 역전 = 공급사가 범용/서버 DRAM에 캐파 우선배정 유인 → DRAM 전반 타이트니스 심화.

## [P4-8] SK하이닉스 1Q26 컨콜 — "향후 3년 수요가 캐파 상회"
- https://v.daum.net/v/20260423094604907 · 경제지(컨콜 인용) · published 2026-04-23 · accessed 2026-06-17 · reliability B+ · 실적발표 직접 인용
- claims:
  - C1 [fact]: "향후 3년 동안 고객들이 요청하는 수요는 이미 당사 공급 캐파를 훨씬 상회하는 수준."
  - C2 [fact]: HBM4는 고객별 양산 시점에 맞춰 램프업해 적시 공급 준비.
- notes: 공급사 1차 코멘트로 품귀 확인. (구체 가동률 수치는 미공개.)

## [P4-9] SK하이닉스/마이크론 — 2026 캐파 완판(Sold Out), 부족 2027~2028 지속
- https://www.techspot.com/news/110058-... + https://itdaily.com/... + https://www.cryptopolitan.com/... · 뉴스 · published 2026 상반기 · accessed 2026-06-17 · reliability B · 다수 매체 교차
- claims:
  - C1 [fact]: SK하이닉스 CFO — "2026년 HBM 물량 전량 완판." DRAM·NAND·HBM 캐파 2026년치 매진.
  - C2 [fact]: 마이크론 — HBM 캐파 2025·2026년분 완판, 신규 캐파는 2027년에야 의미있게 가용.
  - C3 [forecast]: GPU 도입 조직은 메모리 제약형 일정(2027년까지 연장)에 직면.
- notes: "완판+증설 리드타임"이 구조적 타이트니스의 기반. NVIDIA 축소의 배경.

## [P4-10] Tom's Hardware — DRAM +63%/NAND +75% (2Q26), AI서버가 공급 타이트 유지
- https://www.tomshardware.com/pc-components/dram/dram-and-nand-contract-prices-to-climb-again-in-q2 · 기술매체 · published 2026-03 · accessed 2026-06-17 · reliability B+ · TrendForce 인용
- claims:
  - C1 [fact]: 2Q26 DRAM +63%, NAND +75% (1Q26 +95% 점프에 이은 추가 상승). AI 서버 수요가 공급을 계속 타이트하게 유지.
- notes: P4-5 교차검증(독립 매체).

## [P4-11] TrendForce — 1Q26 LPDDR4X/LPDDR5X ~+90% QoQ (사상 최대)
- https://www.trendforce.com/presscenter/news/20260105-12860.html · 시장조사기관 · published 2026-01-05 · accessed 2026-06-17 · reliability A · 1차
- claims:
  - C1 [fact]: LPDDR4X·LPDDR5X 1Q26 ~+90% QoQ, 해당 카테고리 사상 최대폭. 메모리 제조사 서버 우선 배정.
- notes: SOCAMM 핵심 원자재 LPDDR5X 폭등 → 모듈 용량 축소의 원가 동인 직접 근거.

## [P4-12] Goldman Sachs — "피크 메모리" 우려 정면 반박, "Higher for Longer"
- https://www.theguru.co.kr/news/article.html?no=102903 + 블로터/인포스탁 · 뉴스 · published 2026 상반기 · accessed 2026-06-17 · reliability B · IB 코멘트 인용
- claims:
  - C1 [forecast]: GS — HBM·범용 DRAM·NAND가 동시에 "Higher for Longer" 국면 진입. 메모리 쇼티지 2028년까지 지속 전망.
  - C2 [forecast]: 현 사이클은 경기형이 아닌 "구조적 성장" 배경 → 2028년까지 초과수요 유지 가능성.
  - C3 [fact]: 본격 증설은 2027년에야 가능 → 그 전까지 수요>공급.
- contradicts: P4-13(공급과잉 쇼크론)과 충돌.
- notes: P4 강세 가설의 거시 보강.

## [P4-13] 反대 시각 — 2028 공급과잉 쇼크론 / 피크메모리 (counter-evidence)
- http://m.g-enews.com/view.php?ud=202603300627596303... + 골드만 2028 영업익 전망(newsspace) · 뉴스 · published 2026-03 · accessed 2026-06-17 · reliability C+ · 전망성 보도
- claims:
  - C1 [forecast]: AI 반도체 투자 8000억 달러 누적 → 2028년 '공급 과잉 쇼크' 가능성 제기.
  - C2 [forecast]: 일부는 메모리 경기 2026 하반기~2027 초 정점 후 꺾일 것이라는 '피크 메모리' 우려.
- contradicts: P4-1~12 강세 합의. 단, 2026~2027 단기 타이트니스 자체는 부정하지 않음(쇼크는 2028년 증설 도래 시점 리스크).
- notes: P4 가설의 한계. "지금은 공급부족"이라는 단기 결론은 유효하나 "사이클 영속" 주장은 과대. P8 약세론에 이관.

---

## 교차검증 요약
- 핵심 가설(축소=품귀 탓, 수요 약화 아님): MS(P4-1,2)·국내 3사 증권(P4-3,4)·공급사 코멘트(P4-8,9)·가격데이터(P4-5,6,7,10,11)가 다각 일치 → **강하게 입증**.
- 정량 핵심: 모듈 96GB 주문 6배·64GB +50%(P4-3), 한국 LPDDR+SOCAMM 공급 180→290억 Gb(P4-4), 랙 5%로 글로벌 DRAM 5% 흡수(P4-2) → 모듈당 축소가 총비트 수요를 줄이지 않음.
- 가격: 1Q26 DRAM +90~95%, LPDDR5X +90%, 2Q26 DRAM +58~63% — 품귀의 명확한 가격 신호.
- 한계/반론: 2028 공급과잉·피크메모리(P4-13)는 단기 타이트니스를 부정하지 않음 → 증권가 "노이즈·매수기회" 해석의 단기 타당성은 높음, 장기 영속 전제는 과대.
