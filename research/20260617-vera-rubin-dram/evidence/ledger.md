# Consolidated Evidence Ledger — Vera Rubin DRAM 축소

총 파싱 엔트리: 155 · 고유 URL 소스: 109 · URL 없는 엔트리: 13

글로벌 ID는 S1..Sn. `was:` = 관점별 로컬 ID. 상세 claim/인용은 evidence/<관점>.md 원본 참조.

---
## [S1] TechPowerUp — NVIDIA Lowers HBM4 Specs for "Vera Rubin" VR200 as Memory Suppliers Miss 22 TB/s Target
- url: https://www.techpowerup.com/346983/nvidia-lowers-hbm4-specs-for-vera-rubin-vr200-as-memory-suppliers-miss-22-tb-s-target
- reliability B · news · published 2026-06 · was P1-1,P2-9 · src P1-tech-architecture.md
- C1: NVIDIA가 Rubin용 HBM4 성능 요구를 하향. 당초 플랫폼 총 대역폭 목표 22 TB/s. "memory suppliers seem to be having difficulty meeting these requirements."

## [S2] NVIDIA Developer Blog — Vera CPU Delivers High Performance... (공식)
- url: https://developer.nvidia.com/blog/nvidia-vera-cpu-delivers-high-performance-bandwidth-and-efficiency-for-ai-factories/
- reliability A · blog · published 2026-03-16 · was P1-2 · src P1-tech-architecture.md
- C1: Vera CPU 메모리 = LPDDR5X + SOCAMM 모듈, "detachable, upgradable", 솔더드 메모리 대체.

## [S3] SemiAnalysis — Vera Rubin: Extreme Co-Design (1차 분석, 본문 403)
- url: https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution
- reliability B · blog · published 2026-02-25 · was P1-3,P2-1 · src P1-tech-architecture.md
- C1: Vera CPU당 SOCAMM 슬롯 8개 ("좌우 배치").

## [S4] KuCoin News — NVIDIA Rubin SOCAMM Memory Cut Sparks Market Panic, But Is It Misinterpreted?
- url: https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-but-is-it-misinterpreted
- reliability C · news · published 2026-06-05 · was P1-4,P2-6,P3-1,P7-3,SK-12 · src P1-tech-architecture.md
- C1: 표준 구성이 모듈당 192GB → 96GB로 하향.

## [S5] Substack(damnang2) — Vera Rubin's DRAM Cut in Half: Is the Memory Cycle Really Over?
- url: https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the
- reliability C · blog · published 2026-06-08 · was P1-5,P10-5,P2-3,P3-8,P6-3,P8-8 · src P1-tech-architecture.md
- C1: "expected to center on 192GB modules, shifts to 96GB ... per rack drops from roughly 54TB to 28TB, cut in half."

## [S6] Micron / Barchart 미러 — High-Volume Production of HBM4 for Vera Rubin, SOCAMM2
- url: https://www.barchart.com/story/news/780922/micron-in-high-volume-production-of-hbm4-designed-for-nvidia-vera-rubin-pcie-gen6-ssd-and-socamm2
- reliability B · news · published 2026-03-16 · was P1-6 · src P1-tech-architecture.md
- C1: HBM4 36GB 12H 고용량 양산, "greater than 2.8 TB/s" per stack, "over 11 Gb/s pin".

## [S7] Tom's Hardware — NVIDIA's Vera Rubin Platform In Depth
- url: https://www.tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date
- reliability B · news · published 2025-11-17 · was P1-7 · src P1-tech-architecture.md
- C1: Rubin GPU 288GB HBM4, 8 stacks, "6.4 GT/s", 당시 "roughly 13 TB/s aggregate".

## [S8] TechRadar — Micron 256GB SOCAMM2 using 64x 32GB LPDDR5X chips
- url: https://www.techradar.com/pro/micron-launched-a-256gb-socamm2-memory-module-using-64-32gb-lpddr5x-chips...
- reliability B · news · published 2026-03-09 · was P1-8 · src P1-tech-architecture.md
- C1: 256GB SOCAMM2 = "64 monolithic 32GB LPDDR5x chips" 구성.

## [S9] SK hynix Newsroom — Mass Production of 192GB SOCAMM2 (공식)
- url: https://news.skhynix.com/mass-production-socamm2-192gb/
- reliability A · news · published 2026-04-19 · was P1-9 · src P1-tech-architecture.md
- C1: 192GB SOCAMM2, 1cnm(6세대 10nm) LPDDR5X 기반.

## [S10] Barrack AI Blog — NVIDIA Rubin at GTC 2026: Technical Breakdown
- url: https://blog.barrack.ai/nvidia-rubin-specs-architecture-2026/
- reliability C · blog · published 2026-03-14 · was P1-10 · src P1-tech-architecture.md
- C1: Rubin GPU 288GB HBM4, 8 stacks, "22 TB/s" 목표 (Blackwell 8TB/s 대비 2.8x, H100 3.35TB/s 대비 6.6x).

## [S11] SK hynix(Korea Herald) — readies SOCAMM2 for Nvidia's Vera Rubin
- url: https://www.koreaherald.com/article/10721149
- reliability B · news · published 2026-04 · was P1-11 · src P1-tech-architecture.md
- C1: 192GB SOCAMM2, LPDDR 칩 수직 적층으로 에너지효율 개선(일반 DDR5 모듈과 다름).

## [S12] TrendForce — SK hynix Starts Mass Production of 192GB SOCAMM2, 1c DRAM
- url: https://www.trendforce.com/news/2026/04/20/news-sk-hynix-starts-mass-production-of-192gb-socamm2-tapping-1c-dram-and-nvidia-rubin-optimization/
- reliability B · news · published 2026-04-20 · was P1-12,P6-5 · src P1-tech-architecture.md
- C1: 192GB SOCAMM2, 1c DRAM 적용, Rubin 최적화, 양산 개시.

## [S13] TechFlow — Rubin 메모리 축소 풀스펙 (산수 1차 입력)
- url: https://www.techflowpost.com/en-US/article/31919
- reliability C · published 2026-06 · was P10-1,P2-2,P7-12 · src P10-quant-data.md
- C1: SOCAMM/랙 55TB → 28TB(≈50% 감). CPU당 모듈 8×192GB → 8×96GB. CPU당 1.5TB → 768GB. 랙당 Vera CPU 36대. CPU당 SOCAMM 슬롯 8.

## [S14] Morgan Stanley(2차 보도) — 랙 5.3만~7.0만 대 × 55TB ≈ 글로벌 DRAM 5%
- url: https://www.tradingkey.com/analysis/stocks/us-stocks/261953248-...
- reliability B · published 2026-06-08 · was P10-2,P4-2 · src P10-quant-data.md
- C1: 차세대 랙 53,000~70,000대를 55TB 구성으로 가정 시, 이들 랙의 SOCAMM 수요만으로 글로벌 DRAM 총수요의 **약 5%**에 근접.

## [S15] TrendForce — NVIDIA, 2027 공급계획상 필요 LPDRAM의 ~60%만 확보
- url: https://infotechlead.com/.../nvidia-cuts-vera-rubin-socamm-...-96467
- reliability B · published 2026-06 · was P10-3 · src P10-quant-data.md
- C1: 삼성·SK하이닉스·마이크론의 **2027년 예비 배정계획상 NVIDIA는 필요 LPDRAM의 약 60%만 확보** 가능.

## [S16] SemiAnalysis(2차 인용) — 순 비트 = 용량×시스템당모듈×시스템수
- url: https://news.futunn.com/en/post/74252402/...
- reliability C · news · published 2026-06 · was P10-4,SK-3 · src P10-quant-data.md
- C1: SOCAMM 비트수요 = (모듈용량) × (시스템당 모듈수) × (출하 시스템수). 96GB는 시스템당 용량을 반감하나, **제약이 풀려 더 많은 시스템이 설치되면 시스템수 증가가 시스템당 감소분을 메운다.**

## [S17] GB200 NVL72(Blackwell) 랙 메모리 — 비교 베이스라인
- url: https://www.nextpcb.com/blog/nvidia-gb200-nvl72-architecture
- reliability C · blog · was P10-6 · src P10-quant-data.md
- C1: GB200 NVL72 랙 합산 메모리 ≈30TB = **HBM3e 13.5TB + LPDDR5X 17.3TB**(Grace CPU 480GB×36).

## [S18] TrendForce — 1Q26 DRAM 계약가 +90~95% QoQ (사상 최대)
- url: https://www.trendforce.com/presscenter/news/20260202-12911.html
- reliability A · news · published 2026-02-02 · was P10-7,P4-6,SK-8 · src P10-quant-data.md
- C1: 1Q26 conventional DRAM **+90~95% QoQ**, PC DRAM +100%↑, 서버 DRAM ~+90%, LPDDR4X·LPDDR5X ~+90%, NAND +55~60%. 전 카테고리 사상 최대 QoQ.

## [S19] SK하이닉스 1Q26 실적 — 매출 52.6조원, 영업이익률 72% (매출 민감도 실측)
- url: https://www.trendforce.com/news/2026/04/23/news-sk-hynix-reports-5x-1q26-profit-...
- reliability A · news · published 2026-04-23 · was P10-8 · src P10-quant-data.md
- C1: SK하이닉스 1Q26 매출 **52.6조원(+198% YoY, 분기 첫 50조 돌파)**, 영업이익 약 37.6조원(추정)·**영업이익률 72%**, TSMC·마이크론 상회.

## [S20] Bank of America — 2026 글로벌 DRAM 매출 +51% YoY, ASP +33%
- url: https://www.astutegroup.com/.../sk-hynix-holds-62-of-hbm-...
- reliability B · was P10-9 · src P10-quant-data.md
- C1: BofA — 2026 글로벌 DRAM 매출 **+51% YoY**, NAND +45%; ASP DRAM +33%·NAND +26%.

## [S21] TrendForce — AI 서버 시장 $298B(2025), 2027 HBM 계약가 배수 상승
- url: https://www.trendforce.com/presscenter/news/20260602-13074.html
- reliability A · news · published 2026-06-02 · was P10-10 · src P10-quant-data.md
- C1: AI 서버 하위시장 가치 2025년 **$298B**로 상승.

## [S22] 메리츠/대신(국내 증권, P4 교차) — 96GB 주문 6배·64GB +50%, 한국 공급 180→290억Gb
- url: https://www.ebn.co.kr/news/articleView.html?idxno=1711434
- reliability B · news · published 2026-06-05 · was P10-11,P2-7,P4-3,SK-2,VD-1 · src P10-quant-data.md
- C1: 192GB 물량 반감 ↔ **96GB 모듈 주문 약 6배**, 64GB 모듈 **+50%**(메리츠 김선우). 전체 SOCAMM2 LPDDR 수요 기존전망 대비 **+10~20%**(메리츠 추정).

## [S23] Stocktwits 메모리주 심리: 리테일 "매수 전환", DRAM 단기 bearish — Stocktwits
- url: https://stocktwits.com/news-articles/markets/equity/mu-sndk-wdc-memory-stocks-dip-as-broadcom-s-forecast-dampens-ai-sentiment-retail-turns-buyer/cZ0F5FMRezK
- news · was P11-1 · src P11-sentiment.md

## [S24] Stocktwits DRAM "bearish", 한국 메모리주 2일째 적신호 — Stocktwits
- url: https://stocktwits.com/news-articles/markets/equity/broadcom-linked-ai-selloff-hits-samsung-sk-hynix-stocks-in-korea-dram-eyes-second-day-in-red/cZ0FaP6RezA
- news · was P11-2,P3-2 · src P11-sentiment.md

## [S25] 애널리스트 톤: "TurboQuant 셀오프는 과잉반응" 우세 — Intellectia(리바운드)
- url: https://intellectia.ai/blog/semiconductor-stocks-rebound-june-2026
- blog · was P11-3 · src P11-sentiment.md

## [S26] 애널리스트 컨센서스 Buy 우위, "차익실현이지 수요붕괴 아님" — 검색종합(TIKR/TheStreet/Yahoo)
- url: https://www.tikr.com/blog/micron-stock-has-fallen-over-20-from-its-peak-heres-where-it-may-go-in-2026
- blog · was P11-4 · src P11-sentiment.md

## [S27] Seeking Alpha: "Vera Rubin HBM4 공포가 강세 셋업을 가린다" — 제목/검색
- url: https://seekingalpha.com/article/4880108-micron-vera-rubin-hbm4-fears-mask-a-bullish-earnings-setup
- was P11-5 · src P11-sentiment.md

## [S28] 한국 리테일 FOMO·추격매수, 전문가 "쏠림→패닉셀 경고" — MBC뉴스데스크
- url: https://imnews.imbc.com/replay/2026/nwdesk/article/6820769_37004.html
- was P11-6 · src P11-sentiment.md

## [S29] 극단적 쏠림 심화 = 쏠림/허딩 신호 — 알파비즈(분석)
- url: https://alphabiz.co.kr/news/view/1065589851381481
- news · was P11-7 · src P11-sentiment.md

## [S30] 한국 리테일 커뮤니티 직접 반응: 좌절+역발상 매집 공존 — 도미노 커뮤니티
- url: https://domino.is/community/gain-loss-community/131354450
- was P11-8,P11-12 · src P11-sentiment.md

## [S31] 공포→탐욕 전환: 6/8 V자 반등 = 노이즈/차익실현 판정 — MBC/FN(P3-7 재인용)
- url: https://imnews.imbc.com/replay/2026/nwdesk/article/6828934_37004.html
- news · was P11-9,P3-7 · src P11-sentiment.md
- C1: 6/8 코스피 +612p(역대 최대 상승폭) 급반전, 삼성 ~+9%·하이닉스 ~+16%; 6/12 외국인 코스피 **2조 순매수, 25거래일만 순매수 전환** (인용)

## [S32] Invezz: "투자자 차익실현 중" 프레이밍 — 제목/검색
- url: https://invezz.com/news/2026/06/11/micron-stock-plunges-12-in-a-week-why-investors-are-booking-profits/
- news · was P11-10 · src P11-sentiment.md

## [S33] UncoverAlpha — "모든 메모리 사이클은 똑같이 끝난다. 그렇지 않을 때까지는" (역사 정점→하락 패턴)
- url: https://www.uncoveralpha.com/p/every-memory-cycle-ends-the-same
- reliability B · published 2026-03-12 · was P12-1,P8-1 · src P12-cycle-analog.md
- C1: **2018 사이클** — Micron 주가 정점 ~$64(2018-05) → 저점 ~$28(2018-12), **-56%**, 지속 6~7분기. 펀더멘털 정점은 주가 정점보다 ~2분기 후행. 2018년엔 매출·마진이 계속 오르는 와중에 주가가 먼저 꺾임(전형적 사이클 패턴).

## [S34] Chiplog — DRAM 6대 boom-bust 사이클 (역사 카탈로그)
- url: https://www.chiplog.io/p/dram-was-the-worst-business-in-chips
- reliability B · published 2026-05-31 · was P12-2 · src P12-cycle-analog.md
- C1: ①닷컴(2001): 매출 $7.3B→$4.0B→$2.6B, Toshiba DRAM 철수. ②금융위기(2008~09): DRAM 가격 2007 -85%·2008 -58%, Qimonda 파산(2009-01), ~12,000명 감원. ③Elpida 파산(2012-02): Micron이 인수→3사 체제(삼성·SK·Micron) 확립. ④모바일 글럿(2015~16): Micron 매출 $16.2B→$12.4B(1년), 서버 DRAM 수요로 회복. ⑤하이퍼스케일러 과잉주문(2018~19): DRAM 가격 ~-60%(4분기), 매출 $30.4B→$23.4B→$21.4B, 6~9개월 재고. ⑥팬데믹 반전(2023): 매출 $30.8B→$15.5B(반토막), FY2023 전분기 적자.

## [S35] InvestWithBjorn — "메모리 사이클에는 시계가 있다" (현재 위치 진단)
- url: https://investwithbjorn.substack.com/p/the-memory-cycle-has-a-clock-heres
- reliability B · published 2026-05-07 · was P12-3 · src P12-cycle-analog.md
- C1: 현 위치 = **사이클 중반(50~60% 경과)**, 사업 호황 12~18개월 남음. 단 주가 사이클은 선행성 때문에 잔여 런웨이가 더 짧을 수 있음.

## [S36] CNBC — "메모리 주식 boom-bust 경계" + SK하이닉스 랠리 절반 논쟁 (강세/약세 양론)
- url: https://www.cnbc.com/2026/05/25/memory-stocks-cyclical-boom-bust-samsung-sk-hynix.html
- reliability B · published 2026-05-25 · was P12-4,P8-17 · src P12-cycle-analog.md
- C1: ChatGPT(2022-12) 이후 지속 호황. 삼성·SK하이닉스 YTD +114%·+186%(2026 기준). SK하이닉스 $1조 시총 도달(2026-05-27), 올해 +250%.

## [S37] SK Hynix/Samsung 가이던스 — 타이트 2028까지 BUT HBM/SOCAMM만, 신규 fab 2027~28 (공급측 변곡)
- url: https://www.techpowerup.com/344063/sk-hynix-forecasts-tight-memory-supply-lasting-through-2028
- reliability B · was P12-5 · src P12-cycle-analog.md
- C1: SK하이닉스 — 커머디티 DRAM(DDR5/4·GDDR·LPDDR5x/6) 타이트 2028까지. HBM·SOCAMM은 추가 증설로 예외.

## [S38] DeepSeek 쇼크(2025-01) — "AI가 저스펙 메모리로 충분" 공포→회복 (직접 아날로그 #1)
- url: https://www.koreaherald.com/article/10409988
- reliability B · news · published 2025-01 · was P12-6 · src P12-cycle-analog.md
- C1: 2025-01 DeepSeek가 ChatGPT급 성능을 OpenAI 비용의 5.6%로 달성 보도 → **SK하이닉스 주가 -9.86%, 삼성 -2.42%**(하루). 공포: "저스펙 HBM으로 AI 가능하면 메모리 수요↓."

## [S39] HBM3→HBM3e 스펙·퀄 실패 스케어(2024) — 삼성 사례 (직접 아날로그 #2)
- url: https://www.trendforce.com/news/2024/07/04/news-samsungs-hbm3e-reportedly-passed-nvidias-certification...
- reliability B · news · published 2024-07 · was P12-7 · src P12-cycle-analog.md
- C1: 2024-04 삼성 8/12단 HBM3e가 NVIDIA 퀄 테스트 실패(발열 등). "삼성이 HBM3e 못 넘었다"가 시장에서 약세 재료. HBM3만(HBM3e 아님) 퀄 발표 시 삼성 주가 -2.3%.

## [S40] 2차 효과 — NVIDIA LPDDR 전환의 승자/패자 + RDIMM/서버DRAM 잠식
- url: https://www.tomshardware.com/tech-industry/memory-will-consume-30-percent-of-hyperscaler-spending-this-year
- reliability B · was P12-8 · src P12-cycle-analog.md
- C1: NVIDIA는 서버 DDR5 대신 **LPDDR(폰/태블릿용 저전력)로 전환**해 AI서버 전력·원가 절감. Rubin의 LPDDR 수요가 내년 Apple+Samsung 합산을 능가 전망.

## [S41] SOCAMM/LPDDR5X 밸류체인 수혜 (2차 효과 — 신규 표준 승자)
- url: https://www.trendforce.com/news/2025/10/01/news-nvidias-socamm2-orders-likely-evenly-split-among-memory-makers-in-2026
- reliability B · news · published 2025-10 · was P12-9 · src P12-cycle-analog.md
- C1: SOCAMM2 주문 2026 3사 균등 분할 전망(다변화 → 단일사 독점 약화). 삼성이 NVIDIA SOCAMM2 DRAM 절반 공급 합의 보도, NVIDIA 요청 최대 200억GB.

## [S42] The Elec — "Nvidia, LPDDR 부족으로 SOCAMM2 용량 절반 축소" (기술 디테일 확정)
- url: https://www.thelec.net/news/articleView.html?idxno=11173
- reliability B · news · published 2026-06-10 · was P2-4,P6-1,P8-7 · src P2-factcheck-timeline.md
- C1: "NVIDIA가 차세대 AI 서버 메모리 모듈 SOCAMM2를 LPDDR 부족으로 192GB→96GB로 축소." 다이 스택 4-high(12GB×4)→2-high로 변경. (load-bearing 기술 근거)

## [S43] futunn — SemiAnalysis 창립자 Dylan Patel 해명 (루머·패닉의 반박)
- url: https://news.futunn.com/en/post/74161270/nvidia-slashes-memory-configuration-for-next-generation-racks-triggering-a
- reliability B · news · published 2026-06 · was P2-5 · src P2-factcheck-timeline.md
- C1: Dylan Patel 해명 — "이것은 재앙이 아니다(this is not a disaster)", "내 분석에는 어떤 bearish 함의도 전혀 없었다." (load-bearing 반박)

## [S44] edaily 마켓인 — "SOCAMM 축소는 수요 둔화 아냐…삼전·하이닉스 조정은 매수 기회" (증권가 반박 보강)
- url: https://marketin.edaily.co.kr/News/ReadE?newsId=03857286645478768
- reliability B · news · published 2026-06 · was P2-8,P4-4 · src P2-factcheck-timeline.md
- C1: "SOCAMM 축소는 수요 둔화가 아니며, 삼성전자·SK하이닉스 주가 조정은 매수 기회." (load-bearing 증권가 반박)

## [S45] Tom's Hardware / DCD — CES 2026 공식 스펙 (베이스라인 확정 사실)
- url: https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-ceo-confirms-vera-rubin-nvl72-is-now-in-production-jensen-huang-uses-ces-keynote-to-announce-the-milestone
- reliability A · news · published 2026-01 · was P2-10 · src P2-factcheck-timeline.md
- C1: CES 2026 공식 스펙 — Vera CPU 시스템 메모리 최대 1.5TB(Grace의 3배), SOCAMM LPDDR5X 대역폭 1.2TB/s. Rubin GPU HBM4 대역폭 22TB/s(전세대 2.8배), NVFP4 50PFLOPS. (load-bearing — 공식 베이스라인)

## [S46] SiliconANGLE / TechTimes — GTC Taipei 2026 (6/1) HBM4 풀프로덕션 확정
- url: https://siliconangle.com/2026/06/01/five-thoughts-nvidia-ceo-jensen-huangs-gtc-taipei-2026-keynote/
- reliability A · news · published 2026-06-01 · was P2-11 · src P2-factcheck-timeline.md
- C1: 2026-06-01 GTC Taipei(Computex) 키노트 — Jensen Huang이 Vera Rubin '풀 프로덕션' 및 HBM4 공급사로 삼성·SK하이닉스·Micron 3사 확정 발표. 올여름 AWS·GCP·Azure·Oracle 출하 시작. (load-bearing 공식 사실)

## [S47] 반도체 셀오프 6월 2026: 단일 세션 $1.3조 증발 — Intellectia
- url: https://intellectia.ai/blog/semiconductor-stocks-selloff-june-2026
- blog · was P3-3 · src P3-market-reaction.md
- C1: 6/5 단일 세션 종목별 하락 — **Nvidia -6%(시총 ~$740B 증발, 일시 $5조 왕좌 상실), AMD -10.86%($466.38), Intel -11.28%($99.17), Broadcom >-14%(애프터 -13.78%), Micron -7%($1,004)** (인용)

## [S48] Micron 7% 하락, Broadcom 실망 AI 전망이 반도체 셀오프 촉발 — 24/7 Wall St
- url: https://247wallst.com/investing/2026/06/04/micron-drops-7-as-broadcoms-disappointing-ai-outlook-triggers-a-semiconductor-selloff/
- news · was P3-4 · src P3-market-reaction.md
- C1: Micron ~7% 하락, 촉매는 Broadcom 실망스러운 AI 전망 (제목/스니펫)

## [S49] 마이크론, 금요일 13% 급락 — Yahoo Finance
- url: https://finance.yahoo.com/markets/stocks/articles/why-did-micron-stock-fall-113631895.html
- news · was P3-5 · src P3-market-reaction.md
- C1: Micron 금요일(6/5) **13%+ 급락**, 2거래일 연속 하락 연장(brutal two-session decline) (스니펫)

## [S50] 코스피 검은 월요일 우려 (6/7) — YTN
- url: https://www.ytn.co.kr/_ln/0102_202606071829074919
- was P3-6 · src P3-market-reaction.md
- C1: 6/5(금) 코스피 5.54% 하락 8,160선 마감, 삼성전자 ~6%·SK하이닉스 ~9% 하락. 월요일(6/8) 장전 거래 삼성 11%·SK하이닉스 9%+ 추가 약세 우려 (인용)

## [S51] 한미반도체 소부장 급락(이슈 무관 자체악재) — 다음/EBC/wealthmoa
- url: https://v.daum.net/v/20260519150702583
- was P3-9 · src P3-market-reaction.md
- C1: 한미반도체(042700) 1Q26 매출 509억(YoY -65.5%)·영업익 84.6억(YoY -87.9%) 어닝쇼크. 주가 326,000→295,500(5월 -10%)→275,500원(6/2 -5.97%), 이틀새 22.5% 급락 구간 존재 (인용)

## [S52] Morgan Stanley — "엔비디아 메모리 반토막은 진짜 공급난, 수요 약화 아님"
- url: https://news.futunn.com/en/post/74271603/
- reliability B · news · published 2026-06 · was P4-1 · src P4-supply-demand.md
- C1: MS는 NVIDIA의 Vera Rubin 랙 메모리 구성 축소가 "공급 측 제약(supply-side constraints)에 의한 것이지 수요 약화가 아니다"라고 확인. 조정의 유일한 목적은 "DRAM 부족이 GPU 랙 판매에 미치는 영향을 최소화"하는 것.

## [S53] TrendForce — 2Q26 메모리 계약가 추가 상승 (AI 서버·LTA)
- url: https://www.trendforce.com/presscenter/news/20260331-12995.html
- reliability A · news · published 2026-03-31 · was P4-5 · src P4-supply-demand.md
- C1: 2Q26 conventional DRAM 계약가 +58~63% QoQ, NAND +70~75% QoQ.

## [S54] TrendForce/Counterpoint — 서버 DDR5 마진이 HBM 추월(가격 역전)
- url: https://www.trendforce.com/news/2026/03/23/news-while-ddr5-margins-reportedly-surpass-hbm-...
- reliability A · news · published 2026-03-23 · was P4-7,P8-14 · src P4-supply-demand.md
- C1: 마이크론 CEO Sanjay Mehrotra — "비(非)HBM 마진이 현재 HBM보다 높다." 마이크론 비HBM 마진 3QFY26 81%(이전 75%), HBM 마진 약 60%, 범용 DRAM 약 80%.

## [S55] SK하이닉스 1Q26 컨콜 — "향후 3년 수요가 캐파 상회"
- url: https://v.daum.net/v/20260423094604907
- reliability B · published 2026-04-23 · was P4-8 · src P4-supply-demand.md
- C1: "향후 3년 동안 고객들이 요청하는 수요는 이미 당사 공급 캐파를 훨씬 상회하는 수준."

## [S56] SK하이닉스/마이크론 — 2026 캐파 완판(Sold Out), 부족 2027~2028 지속
- url: https://www.techspot.com/news/110058-...
- reliability B · news · was P4-9 · src P4-supply-demand.md
- C1: SK하이닉스 CFO — "2026년 HBM 물량 전량 완판." DRAM·NAND·HBM 캐파 2026년치 매진.

## [S57] Tom's Hardware — DRAM +63%/NAND +75% (2Q26), AI서버가 공급 타이트 유지
- url: https://www.tomshardware.com/pc-components/dram/dram-and-nand-contract-prices-to-climb-again-in-q2
- reliability B · published 2026-03 · was P4-10 · src P4-supply-demand.md
- C1: 2Q26 DRAM +63%, NAND +75% (1Q26 +95% 점프에 이은 추가 상승). AI 서버 수요가 공급을 계속 타이트하게 유지.

## [S58] TrendForce — 1Q26 LPDDR4X/LPDDR5X ~+90% QoQ (사상 최대)
- url: https://www.trendforce.com/presscenter/news/20260105-12860.html
- reliability A · news · published 2026-01-05 · was P4-11 · src P4-supply-demand.md
- C1: LPDDR4X·LPDDR5X 1Q26 ~+90% QoQ, 해당 카테고리 사상 최대폭. 메모리 제조사 서버 우선 배정.

## [S59] Goldman Sachs — "피크 메모리" 우려 정면 반박, "Higher for Longer"
- url: https://www.theguru.co.kr/news/article.html?no=102903
- reliability B · news · was P4-12 · src P4-supply-demand.md
- C1: GS — HBM·범용 DRAM·NAND가 동시에 "Higher for Longer" 국면 진입. 메모리 쇼티지 2028년까지 지속 전망.

## [S60] 反대 시각 — 2028 공급과잉 쇼크론 / 피크메모리 (counter-evidence)
- url: http://m.g-enews.com/view.php?ud=202603300627596303...
- reliability C · published 2026-03 · was P4-13 · src P4-supply-demand.md
- C1: AI 반도체 투자 8000억 달러 누적 → 2028년 '공급 과잉 쇼크' 가능성 제기.

## [S61] HBM4/HBM4E 로드맵 — 3사 양산 일정 가속, HBM4E가 2027 주력
- url: https://www.trendforce.com/news/2025/11/13/news-hbm4e-seen-hitting-40-of-2027-market-samsung-sk-hynix-reportedly-aim-for-1h26-completion/
- news · was P5-1 · src P5-demand-roadmap.md
- C1: 삼성·SK하이닉스 HBM4E 개발 완료 목표 2026 상반기(1H26), 품질검증 2H26 → 2027 AI가속기 탑재.

## [S62] HBM4 양산 일정 추가 가속 — 2026 초로 당김
- url: https://www.digitimes.com/news/a20251226PD223/samsung-sk-hynix-production-hbm4-2026.html
- news · was P5-2 · src P5-demand-roadmap.md
- C1: 삼성·SK하이닉스 6세대 HBM(HBM4) 양산 일정을 2026년 2월로 전진. SK하이닉스 HBM4 양산 3Q26 계획(가이던스).

## [S63] NVIDIA Rubin HBM 탑재량 — GPU당 288GB 유지(불변)
- url: https://www.servethehome.com/nvidia-launches-next-generation-rubin-ai-compute-platform-at-ces-2026/
- news · was P5-3 · src P5-demand-roadmap.md
- C1: Rubin GPU당 HBM4 288GB, 대역폭 22TB/s (Blackwell 대비 대역폭 2.8x↑, 용량은 동일 288GB).

## [S64] Blackwell이 2026 출하 70%+ 주도, Rubin 지연 — GPU 출하 성장 지속
- url: https://www.trendforce.com/presscenter/news/20260408-13003.html
- news · was P5-4 · src P5-demand-roadmap.md
- C1: Blackwell이 NVIDIA 하이엔드 GPU 출하의 61%→71%로 확대, Rubin 지연으로 2026 비중 주도.

## [S65] Vera Rubin SOCAMM/DRAM 축소 — 55TB→28TB, 192GB→96GB
- url: https://infotechlead.com/artificial-intelligence/nvidia-cuts-vera-rubin-socamm-memory-capacity-as-lpddr5x-supply-shortage-intensifies-96467
- news · was P5-5 · src P5-demand-roadmap.md
- C1: Vera Rubin NVL72 랙당 SOCAMM(CPU측 LPDDR) 용량 ~55TB(54TB)→~28TB 축소, 표준 모듈 192GB→96GB. 고용량 빌드는 커스텀 옵션 잔존.

## [S66] SOCAMM2 표준 경쟁 — 3사 샘플/양산 진입, 2026 초 ramp
- url: https://www.trendforce.com/news/2025/12/18/news-socamm2-war-heats-up-samsung-reportedly-delivers-samples-to-nvidia-ramping-early-2026/
- news · was P5-6 · src P5-demand-roadmap.md
- C1: SOCAMM2 = 적층 LPDDR5X 기반 AI서버 모듈, 고대역폭·저전력. 삼성 NVIDIA에 샘플 공급, 2026 초 ramp.

## [S67] Rubin LPDDR 수요 — 2027 Apple+삼성 합산 초과
- url: https://www.digitimes.com/news/a20260518PD236/nvidia-rubin-lpddr-2027.html
- news · was P5-7 · src P5-demand-roadmap.md
- C1: (Citrini Research) NVIDIA Rubin 플랫폼 2027 LPDDR 수요 60억 GB 초과 → Apple+삼성 합산 57.2억 GB 상회. 스마트폰 공급 잠식 우려.

## [S68] HBM TAM — 2026 $54.6B(+58% YoY), 2028 DRAM 전체 추월 전망
- url: https://news.skhynix.com/2026-market-outlook-focus-on-the-hbm-led-memory-supercycle/
- news · was P5-8 · src P5-demand-roadmap.md
- C1: (BofA 추정) 2026 HBM 시장 $54.6B, 전년比 +58%.

## [S69] 메모리 슈퍼사이클 — 2027 정점, but 구조적 지속 성격
- url: https://www.trendforce.com/news/2025/09/30/news-record-low-memory-stock-could-signal-supercycle-ahead-likely-peaking-by-2027/
- news · was P5-9 · src P5-demand-roadmap.md
- C1: (Morgan Stanley) 사이클 정점 2027 도래, 급등세 1년+ 지속. 메모리/스토리지는 2027까지 구조적 병목.

## [S70] AI가 2026 글로벌 DRAM 웨어퍼 ~20% 잠식 — 구축효과
- url: https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/
- news · was P5-10 · src P5-demand-roadmap.md
- C1: 2026년 AI가 글로벌 DRAM 공급의 ~20% 소비(고속메모리 등가환산). HBM은 GB당 4x, GDDR7은 1.7x 생산능력 요구.

## [S71] AI 서버 출하 2026 +20%+ — 수요 베이스 확장
- url: https://www.trendforce.com/presscenter/news/20251030-12762.html
- news · was P5-12 · src P5-demand-roadmap.md
- C1: CSP·소버린 클라우드 수요로 2026 AI 서버 출하 +20% 이상.

## [S72] EBN/Investing — 반도체 급락 부른 '엔비디아 용량 축소'…알고보니 메모리 품귀 탓
- url: https://kr.investing.com/news/stock-market-news/article-1974421
- reliability B · news · published 2026-06-06 · was P6-2 · src P6-korea-semi.md
- C1: 용량 축소 뉴스로 당일(전일) 삼성전자 -6.40%, SK하이닉스 -9.92% 급락

## [S73] Investing/UBS 노트 — UBS "삼성, 2027년까지 HBM 점유율 SK하이닉스와 동등 도달"
- url: https://kr.investing.com/news/stock-market-news/article-1943201
- reliability A · news · published 2026-05-13 · was P6-4 · src P6-korea-semi.md
- C1: 2027년 HBM 비트 점유율 — 삼성 ~40%, SK하이닉스 ~40%, 마이크론 ~20% (삼성 동등 도달)

## [S74] TrendForce — 삼성 SOCAMM2 워피지 해결, 양산 타이밍 우위 가능
- url: https://www.trendforce.com/news/2026/04/08/news-samsung-reportedly-solves-socamm2-warpage-issues-potentially-gains-edge-over-micron-sk-hynix-in-mass-production-timeline/
- reliability A · news · published 2026-04-08 · was P6-6 · src P6-korea-semi.md
- C1: 삼성, 저온솔더(LTS)로 솔더 공정온도 260°C↑→150°C↓ 낮춰 워피지(열팽창 미스매치) 해결. 듀얼타워→싱글타워 구조 변경 + EMC 최적화

## [S75] 글로벌이코노믹/UBS — Rubin용 HBM4 SK하이닉스 ~70% 점유 전망
- url: https://www.g-enews.com/article/Global-Biz/2026/05/202605051248019123fbbec65dfb_1
- reliability B · news · published 2026-05-05 · was P6-7 · src P6-korea-semi.md
- C1: UBS — NVIDIA Rubin용 HBM4 시장에서 SK하이닉스 약 70% 점유 전망(시장 컨센서스 50~54% 상회)

## [S76] SK증권 — 삼성 50만원·SK하이닉스 300만원 목표가 / 실적 상향
- url: https://news.bizwatch.co.kr/article/market/2026/05/07/0003
- reliability B · news · published 2026-05-07 · was P6-8 · src P6-korea-semi.md
- C1: SK증권 목표가 — 삼성전자 50만원, SK하이닉스 300만원(국내 최고치 경신). 같은 날 미래에셋 SK하이닉스 270만원 상향

## [S77] TrendForce — 마이크론 256GB SOCAMM2 샘플, 업계 최대 용량
- url: https://www.trendforce.com/news/2026/03/04/news-socamm-war-heats-up-micron-ships-256gb-socamm2-samples-topping-industry-capacity/
- reliability A · news · published 2026-03-04 · was P6-9 · src P6-korea-semi.md
- C1: 마이크론 256GB SOCAMM2 샘플 출하 — 삼성·SK 192GB 대비 약 33% 고용량

## [S78] 시사저널e — 격화된 HBM4 경쟁, '속공'으로 SK하이닉스 추격하는 삼성
- url: https://www.sisajournal-e.com/news/articleView.html?idxno=418878
- reliability B · news · was P6-10 · src P6-korea-semi.md
- C1: 삼성전자 세계 최초 HBM4 양산 출하(JEDEC 초과 성능 목표, 11.7Gbps 최상위 포함)

## [S79] SK하이닉스 Newsroom — 2026 시장전망 "HBM 슈퍼사이클"
- url: https://news.skhynix.co.kr/2026-market-outlook/
- reliability B · news · published 2026-01 · was P6-12 · src P6-korea-semi.md
- C1: SK하이닉스 — 2026년 HBM 주도 메모리 슈퍼사이클 지속, HBM 시장 리더십 유지 전망

## [S80] Micron IR PR — "HBM4 high-volume production for NVIDIA Vera Rubin" (256GB SOCAMM2)
- url: https://investors.micron.com/news-releases/news-release-details/micron-high-volume-production-hbm4-designed-nvidia-vera-rubin
- reliability A · news · published 2026-03-16 · was P7-1 · src P7-micron-global.md
- C1: Micron HBM4 — 대역폭 >2.8 TB/s, 핀속도 >11 Gb/s, HBM3E 대비 2.3배 대역폭, 전력효율 >20% 개선. 36GB 12H 양산, 48GB 16H 샘플(placement당 용량 +33%).

## [S81] KuCoin — "SOCAMM Memory Cut Triggers Market Panic and MU Decline"
- url: https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-and-mu-drop
- reliability C · news · published 2026-06 · was P7-2,P8-9 · src P7-micron-global.md
- C1: MU 주가 6/4 직전 사상최고 $1,089 → $971로 10%+ 급락, 하루 만에 시총 $100B+ 증발.

## [S82] TechTimes / Yahoo — "NVIDIA certifies Samsung, SK Hynix, Micron for Vera Rubin HBM4"
- url: https://www.techtimes.com/articles/317539/20260602/nvidia-vera-rubin-enters-full-production-samsung-sk-hynix-micron-named-hbm4-suppliers.htm
- reliability B · published 2026-06-02 · was P7-4 · src P7-micron-global.md
- C1: Jensen Huang 6/5 확인 — 삼성·SK하이닉스·마이크론 3사 모두 Vera Rubin HBM4 인증 통과(3사 멀티소싱 공식화).

## [S83] TrendForce / Counterpoint — HBM4·HBM 2026 점유율
- url: https://www.trendforce.com/news/2026/02/09/news-samsung-hbm4-reportedly-to-ship-first-after-lunar-new-year-initial-share-projected-at-mid-20/
- reliability A · news · published 2026-02-09 · was P7-5 · src P7-micron-global.md
- C1: Counterpoint 2026 글로벌 HBM4 점유율 — SK하이닉스 54%, 삼성 28%, 마이크론 18%.

## [S84] Wccftech — "Memory industry turning point: HBM4 tilts toward Samsung/SK Hynix, away from Micron"
- url: https://wccftech.com/the-memory-industry-is-at-a-turning-point-with-hbm4/
- reliability B · was P7-6 · src P7-micron-global.md
- C1: HBM4 세대는 삼성·SK하이닉스로 무게중심 이동, 마이크론은 구조적 후퇴 가능성.

## [S85] Digitimes / Astute / 검색요약 — HBM4 base-die·파운드리 경쟁구도
- url: https://www.digitimes.com/news/a20260317VL219/2026-gtc-samsung-hbm-micron.html
- reliability B · news · published 2026-03-17 · was P7-7 · src P7-micron-global.md
- C1: SK하이닉스는 HBM4 base die에 TSMC 파운드리 활용. 마이크론은 DRAM·base die 모두 자체 생산(in-house).

## [S86] Micron Q2 FY2026 실적 (Bitget/Futurum/blocksandfiles 종합)
- url: https://www.bitget.com/news/detail/12560605279069
- reliability B · news · published 2026-03 · was P7-8 · src P7-micron-global.md
- C1: Q2 FY2026(2/26 종료) 매출 $23.68B, YoY +194%(전년 $8.05B). Non-GAAP EPS $12.20(컨센 ~$8.5~9.0 대폭 상회). Non-GAAP 총마진 사상최고 74.9~75%.

## [S87] TradingKey — MU 밸류에이션·주가(5월 말 $914 → 6/3 $1,089 맥락)
- url: https://www.tradingkey.com/analysis/stocks/us-stocks/261930650-micron-mu-hbm-ai-datacenter-...
- reliability C · published 2026-05 · was P7-9 · src P7-micron-global.md
- C1: MU ~$914(5월) → Fib 확장 $983/$919 타깃. 데이터센터 +150% YoY, HBM 2026 대부분 완판, 상업 HBM 가능 공급사 단 3곳 → 가격결정력.

## [S88] Motley Fool — "Why Micron Stock Is Sinking Today" (6/5 매크로 요인)
- url: https://www.fool.com/investing/2026/06/05/why-micron-stock-is-sinking-today/
- reliability B · published 2026-06-05 · was P7-10 · src P7-micron-global.md
- C1: 6/5 MU -5.3%(오전), S&P -1%·Nasdaq -2%. 5월 비농업고용 +172K(예상 +80K 크게 상회) → Fed 금리 우려가 테크 전반 압박.

## [S89] TradingKey — Rubin 메모리 축소 루머·스토리지 동반 급락
- url: https://www.tradingkey.com/analysis/stocks/us-stocks/261950131-nvidia-nvda-sndk-sandisk-mu-micron-socamm-rubin-nvl72-hbm4-tradingkey
- reliability C · published 2026-06-04 · was P7-11 · src P7-micron-global.md
- C1: Rubin 메모리 축소 루머에 스토리지/메모리주 일제 급락 — SanDisk -11%+, MU 동반 급락.

## [S90] 모건스탠리 "Winter is Coming" — 과거 사이클 정점 콜 (역사적 선례)
- url: https://www.streetinsider.com/Analyst+Comments/...
- reliability B · news · published 2021-08 · was P8-2 · src P8-bear-case.md
- C1: MS 사이클 지표가 2019년 이후 처음으로 mid-cycle → late-cycle 전환. "가격은 여전히 상승하나 변화율(rate of change)이 정점에 근접, 공급이 수요를 따라잡는 중." 마이크론 OW→EW, 목표가 $105→$75 하향.

## [S91] 글로벌이코노믹 — "2028년 수요 절벽"이 두렵다 / 슈퍼사이클 2028 정점론
- url: https://www.g-enews.com/article/Global-Biz/2026/03/202603170648419153fbbec65dfb_1
- reliability B · published 2026-03-17 · was P8-3 · src P8-bear-case.md
- C1: 삼성·SK하이닉스 자체가 "현 메모리 슈퍼사이클이 2028년 정점 후 하강 전환"으로 보고 일반 DRAM 증설을 재검토('정밀 집행형' 투자). → **공급사 스스로 끝을 의식.**

## [S92] 다음/한국 증권가 — 삼성 피크아웃 2029? (정점 논쟁 자체의 존재)
- url: https://v.daum.net/v/20260527065137535
- reliability C · news · published 2026-02 · was P8-4 · src P8-bear-case.md
- C1: 메모리 정점 시점에 대해 "2026년 말~2027년 초" vs "2028" vs "2029"로 전망이 크게 엇갈림 → **컨센서스 자체가 불안정**. 낙관론(영속)은 다수 전망 중 하나일 뿐.

## [S93] TrendForce — SK하이닉스 DRAM 캐파 2030년 100만장/월로 더블 (용인 가속)
- url: https://www.trendforce.com/news/2026/06/05/news-sk-hynix-reportedly-to-double-dram-capacity-to-1m-monthly-wafers-by-2030-speeds-yongin-expansion/
- reliability A · news · published 2026-06-05 · was P8-5 · src P8-bear-case.md
- C1: SK하이닉스 DRAM 월 캐파 ~55만장 → 2030년 ~100만장(2배). 최태원 회장 Computex 2026 "5년 내 웨이퍼 캐파 2배" 공언.

## [S94] 테크월드 / SemiWiki — 2028 공급격차·증설 가속 vs 공급과잉 논쟁
- url: https://www.epnc.co.kr/news/articleView.html?idxno=401451
- reliability C · news · was P8-6 · src P8-bear-case.md
- C1: SK하이닉스 — 공급과잉 이슈는 2027 하반기까지 해소 안 됨(=역으로 2027 하반기부터 캐파 출회 본격화 시점).

## [S95] CNBC — Michael Burry: 하이퍼스케일러 감가상각 조작·순수요 왜곡
- url: https://www.cnbc.com/2025/11/11/big-short-investor-michael-burry-accuses-ai-hyperscalers-of-artificially-boosting-earnings.html
- reliability B · published 2025-11-11 · was P8-10 · src P8-bear-case.md
- C1: 마이크론 매수자 Burry — 메타·아마존·MS·구글·오라클이 NVIDIA GPU를 실제 경제수명 2~3년인데 5~6년으로 감가 → 2026~2028 감가 ~$1,760억 과소계상, 이익 부풀림(오라클 +27%, 메타 +21% 과대).

## [S96] Accuris / Sourceability — 팬데믹식 더블오더·패닉바잉 재현
- url: https://accuristech.com/blog/ai-data-center-electronic-component-supply/
- reliability C · blog · was P8-11 · src P8-bear-case.md
- C1: 팬데믹 칩 대란 때 보였던 패닉바잉·더블오더가 재등장, 특히 가전·자동차 OEM이 가용성 헤지로 투기성 선주문.

## [S97] Futuriom / Jefferies / longyield·anomaly Substack — 하이퍼스케일러 캐펙스 지속가능성·ROI 의심
- url: https://www.futuriom.com/articles/news/ctp-is-hyperscaler-ai-spending-sustainable/2026/04
- reliability C · news · was P8-12 · src P8-bear-case.md
- C1: 美 하이퍼스케일러 AI 인프라 지출이 2026년 영업현금흐름의 92%에 도달(2023년 41%). 4사+오라클 2026 capex $635~690B(+67~74% YoY).

## [S98] Astute / FinancialContent / Presenc — HBM4 3사전(三社戰)·마이크론·삼성 추격
- url: https://www.astutegroup.com/news/general/sk-hynix-holds-62-of-hbm-micron-overtakes-samsung-2026-battle-pivots-to-hbm4/
- reliability B · news · published 2026-01 · was P8-13 · src P8-bear-case.md
- C1: SK하이닉스 HBM 62%(3Q25), 마이크론이 삼성 추월. NVIDIA HBM4 배분 SK 50%대 중반/삼성 20%대 중반/마이크론 ~20%. 마이크론 사상 최대 증설(2026말 HBM4 월 1.5만장 목표).

## [S99] 한국 증권가 — 2018 슈퍼사이클 트라우마 / "이번엔 다르다"의 붕괴
- url: https://www.sedaily.com/NewsView/22STRT67DS
- reliability C · was P8-15 · src P8-bear-case.md
- C1: 2016 중반~2018말 슈퍼사이클 후 다운사이클 진입. SK하이닉스 NAND가 **2018 4Q~2021 2Q 11개분기 연속 적자**.

## [S100] tradingkey / techflow — "매수기회인가 사이클 종료인가" 미결 논쟁 + Livermore 경구
- url: https://www.tradingkey.com/analysis/stocks/us-stocks/261731973-...
- reliability C · published 2026-06 · was P8-16 · src P8-bear-case.md
- C1: 이번 급락이 "강세장 종료냐 매수기회냐" 미결. "시장은 항상 옳고 의견은 대개 틀린다(Livermore)" — 패닉바잉이 멈추고 매물이 누적되면 노련한 자금이 빠르게 이탈.

## [S101] 더에지싱가포르 — "Boom or bust: 애널리스트 전망 극단 분열"
- url: https://www.theedgesingapore.com/capital/semiconductor/boom-or-bust-analysts-have-wildly-different-views-south-korean-chip-players-sk
- reliability B · was P8-18 · src P8-bear-case.md
- C1: SK하이닉스·삼성에 대해 애널리스트 견해가 "극단적으로(wildly) 분열" — 강한 강세부터 강한 약세까지. 컨센서스 합의 부재.

## [S102] 클리앙(원문 인용) — 메리츠 양승수: "6배·+10~20%"의 진짜 출처
- url: https://www.clien.net/service/board/cm_stock/19203277
- reliability C · published 2026-06 · was SK-1,VD-2 · src SKEPTIC.md
- C1: "6배·총 LPDDR +10~20%" 수치의 **원출처는 EBN(2차)이 아니라 메리츠증권 양승수 애널리스트 리포트.** 192GB -50%, 96GB ~6배(주류화), 64GB +50%, 총 LPDDR 수요 "이전 예측 대비 +10~20%."

## [S103] Motley Fool / StartupHub / Intellectia — Broadcom "modest miss"가 $1.3조 증발
- url: https://www.fool.com/coverage/stock-market-today/2026/06/04/...
- reliability B · news · published 2026-06-03 · was SK-4 · src SKEPTIC.md
- C1: Broadcom 2Q26(6/3) 매출·EPS는 비트, 그러나 3Q AI 가이던스 $16B<컨센 $17.2B, FY26 AI 전망 미상향. 이틀간 -20%+, SOXX -10.4%.

## [S104] 헤럴드경제/파이낸셜뉴스/리포테라 — 6/8 반등 뒤 사상최대 빚투·신용
- url: https://biz.heraldcorp.com/article/10735991
- reliability B · news · published 2026-06-10 · was SK-5 · src SKEPTIC.md
- C1: 코스피 6/5 -5.54%, 6/8 -8.29% 급락(오전 변동폭 577.96, "롤러코스피"). 6/8 위탁매매 미수금 1조6,245억원.

## [S105] TechPowerUp / financialcontent — HBM4 22→20TB/s 하향, 공급사 양산난
- url: https://www.techpowerup.com/346983/nvidia-lowers-hbm4-specs-for-vera-rubin-vr200-...
- reliability B · published 2026-01 · was SK-6 · src SKEPTIC.md
- C1: NVIDIA가 VR200용 HBM4 시스템 대역폭 목표 **22TB/s→약 20TB/s 하향**(핀당 ~10Gbps). 원인: SK하이닉스·삼성이 22TB/s(고속) 양산 목표를 못 맞춤.

## [S106] 36kr / 더일렉(P8-7 교차) — SOCAMM 커모디티화·NVIDIA TCO절감 동기
- url: https://eu.36kr.com/en/p/3495776917642113
- reliability B · published 2026-06 · was SK-7 · src SKEPTIC.md
- C1: SOCAMM은 HBM과 달리 제조사간 성능 격차 작음 → 경쟁축이 "원가효율"로 이동(커모디티화). NVIDIA가 SOCAMM 도입한 이유 자체가 "HBM 원가 압박 완화."

## [S107] Accuris/Sourceability(P8-11 교차) + 위키 — 더블오더·풀인 의심
- url: https://sourceability.com/post/dram-prices-surge-amid-ai-driven-shortage
- reliability C · was SK-9 · src SKEPTIC.md
- C1: 가전·자동차 OEM이 가용성 헤지로 투기성 선주문(더블오더). 유통 재고 소진 시 "지불의사 무관하게 할당 곤란."

## [S108] 다음/아시아경제 — 국내·글로벌 IB 일제히 매수·목표가 상향
- url: https://v.daum.net/v/20260424110149402
- reliability B · published 2026-04 · was SK-10 · src SKEPTIC.md
- C1: 메릴린치가 삼성전기 50만→110만, LG이노텍 35만→75만, 한미반도체 목표가 일제 대폭 상향. 리딩투자 등 매수의견 유지·상향.

## [S109] TrendForce/tweaktown/KuCoin — NVIDIA 구매력 thesis의 반례: 공급사가 가격을 올림
- url: https://www.trendforce.com/news/2025/12/24/news-samsung-sk-hynix-reportedly-plan-20-hbm3e-price-hike-...
- reliability A · news · published 2025-12 · was SK-11 · src SKEPTIC.md
- C1: 삼성·SK하이닉스가 2026 HBM3E **+20% 가격인상** 계획 → 현재 가격 협상력은 NVIDIA가 아니라 **공급사 우위.** "단일 공급사로 Rubin 수요 충족 불가"라 NVIDIA가 3사 다 써야 함.

