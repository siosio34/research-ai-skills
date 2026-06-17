# P7 Evidence Ledger — 마이크론·글로벌 경쟁구도

관점: Vera Rubin SOCAMM 축소 국면에서 마이크론(MU)의 HBM4·SOCAMM2 포지션, 왜 가장 민감했나, 3사 점유율 경쟁, 실적·밸류에이션, 주가 급락의 정당성.
accessed: 2026-06-17 (전 항목 공통) · recency ON · 점유율/가격/실적=[fact], 전망=[forecast]

---

## [P7-1] Micron IR PR — "HBM4 high-volume production for NVIDIA Vera Rubin" (256GB SOCAMM2)
- https://investors.micron.com/news-releases/news-release-details/micron-high-volume-production-hbm4-designed-nvidia-vera-rubin · 기업 IR 1차 · published 2026-03-16 · accessed 2026-06-17 · reliability A · 발행사 직접 PR(1차 사실)
- claims:
  - C1 [fact]: Micron HBM4 — 대역폭 >2.8 TB/s, 핀속도 >11 Gb/s, HBM3E 대비 2.3배 대역폭, 전력효율 >20% 개선. 36GB 12H 양산, 48GB 16H 샘플(placement당 용량 +33%).
  - C2 [fact]: SOCAMM2 포트폴리오 48GB~256GB. Vera Rubin용 192GB SOCAMM2 양산 → CPU당 최대 2TB·1.2 TB/s.
  - C3 [fact]: PCIe Gen6 SSD(Micron 9650) — 순차읽기 28 GB/s, 랜덤읽기 550만 IOPS, "업계 최초 PCIe Gen6 SSD 양산."
- notes: 마이크론 SOCAMM2 기술력의 1차 근거. (256GB 최대용량 라인업 보유 — 글로벌 3사 중 최대.) 이 PR 자체에는 "5년 핵심 SOCAMM 파트너" 문구는 없음(2차 매체 표현).

## [P7-2] KuCoin — "SOCAMM Memory Cut Triggers Market Panic and MU Decline"
- https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-and-mu-drop · 뉴스 플래시 · published 2026-06 · accessed 2026-06-17 · reliability C+ · 거래소 뉴스(2차, 수치 교차검증 필요)
- claims:
  - C1 [fact]: MU 주가 6/4 직전 사상최고 $1,089 → $971로 10%+ 급락, 하루 만에 시총 $100B+ 증발.
  - C2 [fact]: Vera Rubin NVL72 랙 시스템 메모리 ~55TB → ~28TB, 192GB 대신 96GB SOCAMM 모듈로 대부분 출하.
  - C3 [fact]: 마이크론은 SOCAMM 포지션 "very strong" — 256GB SOCAMM2 최초 출시, NVIDIA "core SOCAMM partner" 5년.
  - C4 [fact]: 역설적으로 마이크론의 진짜 약점은 SOCAMM이 아니라 HBM4 — Rubin HBM4 주문 점유율 zero(초기), HBM4 전체 18% 예상.
- notes: 급락 규모($100B, $1,089→$971)의 핵심 출처. 단 거래소 뉴스라 신뢰도 보수적; P3 시장반응과 교차.

## [P7-3] KuCoin — "SOCAMM Cut Sparks Market Panic, But Is It Misinterpreted?"
- https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-but-is-it-misinterpreted · 뉴스 플래시 · published 2026-06 · accessed 2026-06-17 · reliability C+ · 거래소 뉴스(2차)
- claims:
  - C1 [fact]: SOCAMM은 removable·hot-swappable·upgradable 모듈 → 향후 용량 증설 가능, 수요파괴 아님.
  - C2 [fact]: "메모리 수요가 공급능력을 크게 초과(2026 내내)." 축소는 실용적 공급망 결정이지 수요 둔화 아님.
  - C3 [fact]: ~55TB→~28TB 축소는 동일 공급 제약 하 더 많은 랙 배치를 가능케 함 → 총 LPDDR5X 소비량 유지 가능.
  - C4 [fact]: 마이크론 FY2026 HBM 캐파 완판, DRAM 가격 YoY +110%.
  - C5 [forecast]: 10% 급락은 펀더멘털 악화가 아닌 차익실현 조정. 진짜 트리거는 Broadcom의 AI 가이던스 → 섹터 전반 약세, 마이크론은 "collateral damage."
- notes: 급락 정당성 판단의 핵심 양면 논거. P4(공급제약 가설)·P3(시장반응)과 정합.

## [P7-4] TechTimes / Yahoo — "NVIDIA certifies Samsung, SK Hynix, Micron for Vera Rubin HBM4"
- https://www.techtimes.com/articles/317539/20260602/nvidia-vera-rubin-enters-full-production-samsung-sk-hynix-micron-named-hbm4-suppliers.htm · 뉴스 · published 2026-06-02 · accessed 2026-06-17 · reliability B · 다수 매체 교차 보도
- claims:
  - C1 [fact]: Jensen Huang 6/5 확인 — 삼성·SK하이닉스·마이크론 3사 모두 Vera Rubin HBM4 인증 통과(3사 멀티소싱 공식화).
  - C2 [fact]: 공급망 분석가 추정 — Vera Rubin HBM4 물량 SK하이닉스 ~60~70%, 삼성 ~25~30%, 마이크론 잔여.
- notes: NVIDIA 멀티소싱 전략의 공식 근거. 3사 인증 = 마이크론에 HBM4 진입로 확보(zero→참여)지만 후순위.

## [P7-5] TrendForce / Counterpoint — HBM4·HBM 2026 점유율
- https://www.trendforce.com/news/2026/02/09/news-samsung-hbm4-reportedly-to-ship-first-after-lunar-new-year-initial-share-projected-at-mid-20/ · 시장조사기관 · published 2026-02-09(+Counterpoint) · accessed 2026-06-17 · reliability A · 1차 점유율 데이터
- claims:
  - C1 [forecast]: Counterpoint 2026 글로벌 HBM4 점유율 — SK하이닉스 54%, 삼성 28%, 마이크론 18%.
  - C2 [fact]: TrendForce(2026-03) — SK하이닉스 글로벌 HBM 비트 점유율 50%(2025 59%에서 하락), 삼성 20%→28% 상승.
  - C3 [fact]: 삼성, 음력설 이후 HBM4 세계 최초 양산·출하 예상. 삼성 2026-02 HBM4 양산 개시.
- notes: 마이크론 HBM4 18% = 3사 중 최하위. P7 핵심 점유율 정량.

## [P7-6] Wccftech — "Memory industry turning point: HBM4 tilts toward Samsung/SK Hynix, away from Micron"
- https://wccftech.com/the-memory-industry-is-at-a-turning-point-with-hbm4/ · 전문 매체 · published 2026 · accessed 2026-06-17 · reliability B · 업계 분석(403로 직접본문 미수신, 제목·검색요약 기반)
- claims:
  - C1 [forecast]: HBM4 세대는 삼성·SK하이닉스로 무게중심 이동, 마이크론은 구조적 후퇴 가능성.
- notes: 직접 본문 미확보(403). 제목·검색요약만 — 보조 근거로만 사용. P7-7과 교차.

## [P7-7] Digitimes / Astute / 검색요약 — HBM4 base-die·파운드리 경쟁구도
- https://www.digitimes.com/news/a20260317VL219/2026-gtc-samsung-hbm-micron.html · 전문 매체 · published 2026-03-17 · accessed 2026-06-17 · reliability B · 업계 분석
- claims:
  - C1 [fact]: SK하이닉스는 HBM4 base die에 TSMC 파운드리 활용. 마이크론은 DRAM·base die 모두 자체 생산(in-house).
  - C2 [fact]: 삼성은 파운드리 내재화로 커스텀 HBM(big-tech 자체 가속기용)에서 우위 가능 → 시장구도 변동 변수.
  - C3 [fact]: 2025 2Q HBM 점유율 — SK하이닉스 62%, 마이크론 21%(삼성 추월), 삼성 17%.
- notes: 마이크론의 HBM4 약점 구조 설명(자체 base die vs TSMC 협업). 단 마이크론은 HBM3E 세대에선 21%로 삼성 추월 — 약점은 HBM4 한정.

## [P7-8] Micron Q2 FY2026 실적 (Bitget/Futurum/blocksandfiles 종합)
- https://www.bitget.com/news/detail/12560605279069 · 뉴스(실적 보도) · published 2026-03 · accessed 2026-06-17 · reliability B · 실적발표 2차 보도(IR 콜과 교차)
- claims:
  - C1 [fact]: Q2 FY2026(2/26 종료) 매출 $23.68B, YoY +194%(전년 $8.05B). Non-GAAP EPS $12.20(컨센 ~$8.5~9.0 대폭 상회). Non-GAAP 총마진 사상최고 74.9~75%.
  - C2 [fact]: 데이터센터 매출 YoY +150%(사상 최고 증가율). DRAM 매출 $18.8B(YoY +207%, 총매출의 79%).
  - C3 [fact]: HBM 2026 대부분 완판. HBM4 36GB 12H 양산(1Q CY2026), 16H(48GB) 샘플링.
  - C4 [forecast]: Q3 가이던스 매출 중간값 $33.5B(±$0.75B), Non-GAAP EPS ~$19.15(±$0.40). FY2026 매출 가이던스 상향.
- notes: 마이크론 실적 폭발의 1차 근거. SOCAMM 축소에도 메모리 슈퍼사이클 수혜 명확.

## [P7-9] TradingKey — MU 밸류에이션·주가(5월 말 $914 → 6/3 $1,089 맥락)
- https://www.tradingkey.com/analysis/stocks/us-stocks/261930650-micron-mu-hbm-ai-datacenter-... · 시장정보 매체 · published 2026-05~06 · accessed 2026-06-17 · reliability C+ · 차트·밸류 분석(수치 일부 구버전 혼재)
- claims:
  - C1 [fact]: MU ~$914(5월) → Fib 확장 $983/$919 타깃. 데이터센터 +150% YoY, HBM 2026 대부분 완판, 상업 HBM 가능 공급사 단 3곳 → 가격결정력.
  - C2 [forecast]: FY2026 매출 가이던스 $31.5~33.5B로 상향.
- notes: 이 기사의 일부 분기수치(매출 $8.71B·EPS $1.85·마진 45.8%)는 구(舊)분기/타분기로 P7-8과 불일치 → P7-8(IR 기반)을 우선. 주가 궤적($914→$1,089→$971)만 채택.

## [P7-10] Motley Fool — "Why Micron Stock Is Sinking Today" (6/5 매크로 요인)
- https://www.fool.com/investing/2026/06/05/why-micron-stock-is-sinking-today/ · 뉴스 · published 2026-06-05 · accessed 2026-06-17 · reliability B · 주식 매체
- claims:
  - C1 [fact]: 6/5 MU -5.3%(오전), S&P -1%·Nasdaq -2%. 5월 비농업고용 +172K(예상 +80K 크게 상회) → Fed 금리 우려가 테크 전반 압박.
  - C2 [fact]: NVIDIA의 마이크론 HBM 인증은 이미 주가에 반영된 것으로 평가.
- notes: 6/4 급락(SOCAMM)과 6/5 추가하락(매크로/고용)은 별개 동인. 급락의 단일 원인이 SOCAMM이 아님을 시사 — "정당성" 판단 시 분리 필요.

## [P7-11] TradingKey — Rubin 메모리 축소 루머·스토리지 동반 급락
- https://www.tradingkey.com/analysis/stocks/us-stocks/261950131-nvidia-nvda-sndk-sandisk-mu-micron-socamm-rubin-nvl72-hbm4-tradingkey · 시장정보 매체 · published 2026-06-04 · accessed 2026-06-17 · reliability C+ · 2차
- claims:
  - C1 [fact]: Rubin 메모리 축소 루머에 스토리지/메모리주 일제 급락 — SanDisk -11%+, MU 동반 급락.
- notes: 급락이 마이크론 단독이 아닌 섹터 전반(SanDisk·메모리주)이었음 → SOCAMM 민감도가 마이크론만의 것이 아님. P3 교차.

## [P7-12] TechFlow — "55TB→28TB? Rumors and Panic Behind Rubin's Memory Reduction"
- https://www.techflowpost.com/en-US/article/31919 · 블록체인/테크 분석 매체 · published 2026-06 · accessed 2026-06-17 · reliability C · 분석 블로그(2차)
- claims:
  - C1 [fact]: 랙당 55TB→28TB 축소 루머가 패닉의 진원. 모듈 192GB→96GB 전환 해석.
  - C2 [forecast]: 축소는 캐파 제약 하 랙당 원가 절감·양산 가속 목적, HBM4 수요엔 영향 없음.
- notes: P4·P1과 정합. 보조 근거.

---

## 교차/충돌 정리
- 급락 규모: $1,089→$971(-10%+), 시총 $100B+ (P7-2). 단 6/4 SOCAMM + 6/5 매크로(고용)·Broadcom 가이던스(P7-3,10,11)가 중첩 → 순수 SOCAMM 기여분은 과대평가 위험.
- 마이크론 약점은 SOCAMM이 아니라 HBM4 후순위(18%, P7-5; zero→참여, P7-2,4). SOCAMM2는 오히려 256GB 최대용량·5년 파트너로 강점(P7-1,2).
- 실적 수치 불일치: P7-8(IR, $23.68B/EPS $12.20/마진 75%) vs P7-9(구분기 $8.71B/EPS $1.85/마진 45.8%) → IR 기반 P7-8 채택.
- HBM 세대별 역전: HBM3E는 마이크론 21%로 삼성(17%) 추월(P7-7), HBM4는 18%로 최하위(P7-5) — 세대 전환에서 상대적 후퇴.
