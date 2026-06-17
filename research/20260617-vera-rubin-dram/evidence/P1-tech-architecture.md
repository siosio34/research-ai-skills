# P1 — 기술 사실관계 (메모리 아키텍처) — Evidence Ledger

주제: NVIDIA Vera Rubin DRAM 탑재량 축소 이슈 — HBM4 vs SOCAMM2(LPDDR) 구분
관점: P1 (메모리 아키텍처 기술 규명)
accessed: 전 항목 2026-06-17

---

## [P1-1] TechPowerUp — NVIDIA Lowers HBM4 Specs for "Vera Rubin" VR200 as Memory Suppliers Miss 22 TB/s Target
- url: https://www.techpowerup.com/346983/nvidia-lowers-hbm4-specs-for-vera-rubin-vr200-as-memory-suppliers-miss-22-tb-s-target
- type: news
- published: 2026-06 (undated exact; 검색 캐시 경유, 본문 403)
- accessed: 2026-06-17
- reliability: B
- why-this-tier: 전문 하드웨어 매체, 1차 SemiAnalysis/공급망 보도 인용. 본문 직접 fetch는 403이라 검색 캐시·미러 교차 확인.
- claims:
  - C1 [fact]: NVIDIA가 Rubin용 HBM4 성능 요구를 하향. 당초 플랫폼 총 대역폭 목표 22 TB/s. "memory suppliers seem to be having difficulty meeting these requirements."
  - C2 [fact]: 초기 출하분은 ~20 TB/s에 근접 (≈ 10 Gbps/pin HBM4).
  - C3 [fact]: 원 목표는 stack당 버스폭 2배 + 핀당 10.8 GT/s. → 실제 10 Gbps/pin로 하향.
  - C4 [fact]: HBM4 스택 공급사 = SK하이닉스, 삼성.
- contradicts: P1-7(초기 Tom's, 6.4 GT/s·13TB/s) — 시점차(스펙 진화)로 설명됨.
- notes: 22→20 TB/s는 GPU당 용량(288GB) 불변, "대역폭(속도)" 하향. 용량 컷 아님.

## [P1-2] NVIDIA Developer Blog — Vera CPU Delivers High Performance... (공식)
- url: https://developer.nvidia.com/blog/nvidia-vera-cpu-delivers-high-performance-bandwidth-and-efficiency-for-ai-factories/
- type: vendor (1차)
- published: 2026-03-16
- accessed: 2026-06-17
- reliability: A
- why-this-tier: NVIDIA 공식 기술 블로그.
- claims:
  - C1 [fact]: Vera CPU 메모리 = LPDDR5X + SOCAMM 모듈, "detachable, upgradable", 솔더드 메모리 대체.
  - C2 [fact]: 소켓당 "up to 1.2 TB/s of total bandwidth".
  - C3 [fact]: "up to 1.5 TB of capacity—a 3x increase over the prior generation" (Grace 대비).
  - C4 [fact]: 코어당 "up to 14 GB/s".
- notes: 공식 블로그는 슬롯 수·모듈별 용량(96/128/192GB)·SOCAMM2 명칭은 미기재. 최대 1.5TB만 확정.

## [P1-3] SemiAnalysis — Vera Rubin: Extreme Co-Design (1차 분석, 본문 403)
- url: https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution
- type: blog (전문 분석/1차)
- published: 2026-02-25
- accessed: 2026-06-17
- reliability: B
- why-this-tier: 반도체 공급망 1차 분석 권위지. SOCAMM 컷 이슈의 원 출처(6/4 별도 브리프). 본문 403, 검색 캐시 경유.
- claims:
  - C1 [fact]: Vera CPU당 SOCAMM 슬롯 8개 ("좌우 배치").
  - C2 [fact]: 모듈 2종 — 192GB, 128GB. Vera당 최대 1,534GB, 최소 1,024GB.
  - C3 [fact]: Rubin GPU = 레티클급 다이 2개 + HBM 스택 8개 (구조 GB300과 동일).
  - C4 [fact]: "HBM capacity remains flat from GB300, while HBM bandwidth scales more aggressively at ~2.8x."
- notes: GPU측 HBM 용량 불변, 대역폭만 ~2.8x. 컷 논란은 CPU측 SOCAMM(LPDDR)에 국한.

## [P1-4] KuCoin News — NVIDIA Rubin SOCAMM Memory Cut Sparks Market Panic, But Is It Misinterpreted?
- url: https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-but-is-it-misinterpreted
- type: news
- published: 2026-06-05 (6/4 SemiAnalysis 브리프 보도)
- accessed: 2026-06-17
- reliability: C
- why-this-tier: 거래소 뉴스 어그리게이터지만 SemiAnalysis 6/4 원보도를 수치까지 정확 전달. 수치는 1차 교차검증됨.
- claims:
  - C1 [fact]: 표준 구성이 모듈당 192GB → 96GB로 하향.
  - C2 [fact]: 랙 단위 SOCAMM 용량 ~55TB → ~28TB (반토막).
  - C3 [fact]: 산식 = 8슬롯 × 96GB = 768GB/CPU × 36 CPU ≈ 28TB.
  - C4 [fact]: 변경은 "CPU side, not the GPU memory"; GPU HBM4 불변.
  - C5 [fact]: 원인 = LPDDR5X 공급 타이트("extremely tight in 2026"), 수요붕괴 아님. SOCAMM은 hot-swap/업그레이드 가능 → 추후 192/256GB 교체 가능.
- contradicts: 없음 (P1-5와 일치).
- notes: "개수"가 아니라 "모듈당 용량"이 절반. 슬롯 수(8)·시스템 수는 불변.

## [P1-5] Substack(damnang2) — Vera Rubin's DRAM Cut in Half: Is the Memory Cycle Really Over?
- url: https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the
- type: blog
- published: 2026-06-08
- accessed: 2026-06-17
- reliability: C
- why-this-tier: 개인 분석 블로그, 그러나 비트환산·랙산식 명확. 1차 수치와 일치.
- claims:
  - C1 [fact]: "expected to center on 192GB modules, shifts to 96GB ... per rack drops from roughly 54TB to 28TB, cut in half."
  - C2 [fact]: CPU당 SOCAMM 8개, 랙당 Vera 36개.
  - C3 [fact]: HBM4는 별개 — 대역폭 ~3x(≈1,580 TB/s 랙 집계), 용량은 20.7TB로 flat.
  - C4 [analysis]: 시스템당 용량↓이 배치 가속(공급 풀리면)으로 총 비트 출하는 미지수.
- contradicts: 없음.
- notes: 96GB가 칩수 감소인지 밀도변화인지는 미규명("does not specify").

## [P1-6] Micron / Barchart 미러 — High-Volume Production of HBM4 for Vera Rubin, SOCAMM2
- url: https://www.barchart.com/story/news/780922/micron-in-high-volume-production-of-hbm4-designed-for-nvidia-vera-rubin-pcie-gen6-ssd-and-socamm2
- type: vendor (Micron PR 미러)
- published: 2026-03-16
- accessed: 2026-06-17
- reliability: B
- why-this-tier: Micron 공식 PR 전재. 벤더 성능주장은 "주장 존재" B.
- claims:
  - C1 [fact]: HBM4 36GB 12H 고용량 양산, "greater than 2.8 TB/s" per stack, "over 11 Gb/s pin".
  - C2 [fact]: HBM4 48GB 16H — 36GB 12H 대비 placement당 용량 +33%, 고객샘플 출하.
  - C3 [fact]: 36GB 12H = HBM3E 대비 대역폭 2.3x, 전력효율 +20%.
  - C4 [fact]: SOCAMM2 192GB 양산, 포트폴리오 48GB~256GB. CPU당 1.2 TB/s, 최대 2TB.
- notes: stack당 2.8TB/s × 8 = 22.4TB/s (원 목표). 11 Gb/s 핀이 원 스펙; P1-1의 10 Gbps 하향과 대비.

## [P1-7] Tom's Hardware — NVIDIA's Vera Rubin Platform In Depth
- url: https://www.tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date
- type: news
- published: 2025-11-17
- accessed: 2026-06-17
- reliability: B
- why-this-tier: 주요 매체 심층 기사. 단, GTC 2026 이전(초기) 시점 스펙.
- claims:
  - C1 [fact]: Rubin GPU 288GB HBM4, 8 stacks, "6.4 GT/s", 당시 "roughly 13 TB/s aggregate".
  - C2 [fact]: NVL144 = 144 Rubin GPU(72 패키지), 36 Vera CPU. HBM4 총 "20,736" (단위 GB로 해석 = 20.7TB, 144×144GB).
  - C3 [fact]: Vera = LPDDR5X SOCAMM2, 1.2 TB/s, Grace 대비 +20%.
- contradicts: P1-1/P1-6의 22 TB/s·10.8 GT/s 목표 — 2025-11은 초기 6.4 GT/s 가정. 스펙이 상향(22)→하향(20)으로 진화한 타임라인의 출발점.
- notes: 13TB/s(6.4GT/s)는 발표 전 추정. 이후 GTC 2026서 22TB/s 목표로 상향, 다시 ~20으로 현실화.

## [P1-8] TechRadar — Micron 256GB SOCAMM2 using 64x 32GB LPDDR5X chips
- url: https://www.techradar.com/pro/micron-launched-a-256gb-socamm2-memory-module-using-64-32gb-lpddr5x-chips...
- type: news
- published: 2026-03-09
- accessed: 2026-06-17
- reliability: B
- why-this-tier: 모듈 물리 구성 근거. 칩수 vs 밀도 질문의 핵심 단서.
- claims:
  - C1 [fact]: 256GB SOCAMM2 = "64 monolithic 32GB LPDDR5x chips" 구성.
  - C2 [fact]: 8채널 서버에 8모듈 → 시스템 2TB.
  - C3 [fact]: 256GB는 이전 192GB 세대 대비 +약1/3.
- notes: 192GB→96GB가 칩수/밀도 중 무엇인지 모듈사는 미공개. 256GB=64칩×32GB 기준으로 추론: 96GB는 더 적은 칩수 또는 더 낮은 밀도 die. JEDEC SOCAMM2는 다양한 die 구성 허용 → 칩수↓ 가능성 높음(확정 아님, D급 추론).

## [P1-9] SK hynix Newsroom — Mass Production of 192GB SOCAMM2 (공식)
- url: https://news.skhynix.com/mass-production-socamm2-192gb/
- type: vendor (1차)
- published: 2026-04-19/20
- accessed: 2026-06-17
- reliability: A
- why-this-tier: SK하이닉스 공식 뉴스룸.
- claims:
  - C1 [fact]: 192GB SOCAMM2, 1cnm(6세대 10nm) LPDDR5X 기반.
  - C2 [fact]: RDIMM 대비 "more than double the bandwidth", 전력효율 +75%.
  - C3 [fact]: NVIDIA Vera Rubin용, slim form factor, 압착 커넥터(교체 용이).
- notes: 칩 개수·치수 미공개. 96GB 변형 미언급(SemiAnalysis 보도와 별개 — 양산은 192GB 우선).

## [P1-10] Barrack AI Blog — NVIDIA Rubin at GTC 2026: Technical Breakdown
- url: https://blog.barrack.ai/nvidia-rubin-specs-architecture-2026/
- type: blog
- published: 2026-03-14
- accessed: 2026-06-17
- reliability: C
- why-this-tier: GTC 2026 발표 정리. 2차 종합.
- claims:
  - C1 [fact]: Rubin GPU 288GB HBM4, 8 stacks, "22 TB/s" 목표 (Blackwell 8TB/s 대비 2.8x, H100 3.35TB/s 대비 6.6x).
  - C2 [fact]: HBM4 인터페이스폭 stack당 1,024→2,048bit(2배 vs HBM3e).
  - C3 [fact]: Vera CPU "1.5 TB LPDDR5X at 1.2 TB/s"; NVLink-C2C 1.8TB/s(PCIe Gen6의 7x).
- notes: 22TB/s를 "확정 스펙"으로 서술(하향 narrative 없음) — P1-1 보도가 이후 정정.

## [P1-11] SK hynix(Korea Herald) — readies SOCAMM2 for Nvidia's Vera Rubin
- url: https://www.koreaherald.com/article/10721149
- type: news
- published: 2026-04 (undated 정확)
- accessed: 2026-06-17 (검색요약 경유)
- reliability: B
- why-this-tier: 주요 한국 매체, SK하이닉스 IR 인용.
- claims:
  - C1 [fact]: 192GB SOCAMM2, LPDDR 칩 수직 적층으로 에너지효율 개선(일반 DDR5 모듈과 다름).
  - C2 [fact]: 모바일급 저전력 DRAM을 고성능 AI 인프라에 적용.
- notes: "수직 적층" = 모듈 내 LPDDR 패키지 stacking으로 고밀도 달성 시사 → 용량 조절은 적층/칩수로 가능.

## [P1-12] TrendForce — SK hynix Starts Mass Production of 192GB SOCAMM2, 1c DRAM
- url: https://www.trendforce.com/news/2026/04/20/news-sk-hynix-starts-mass-production-of-192gb-socamm2-tapping-1c-dram-and-nvidia-rubin-optimization/
- type: news (시장조사)
- published: 2026-04-20
- accessed: 2026-06-17 (검색 인덱스 경유)
- reliability: B
- why-this-tier: TrendForce 메모리 시장 전문.
- claims:
  - C1 [fact]: 192GB SOCAMM2, 1c DRAM 적용, Rubin 최적화, 양산 개시.
- notes: 1c 노드 = 최신 밀도. 96GB 표준화는 밀도 문제 아닌 "수량/공급" 전략 시사(P1-4와 정합).

---
## 비트 환산 종합 (도출)
- SOCAMM(LPDDR, CPU측): 모듈당 192GB → 96GB. 슬롯 8개·CPU 36개 불변. 랙 ~54TB → ~28TB (약 -48%). "모듈 개수"가 아니라 "모듈당 용량(=비트)"이 절반. [P1-4,5]
- HBM4(GPU측): 용량 288GB/GPU 불변, 랙 ~20.7TB 불변. 줄어든 건 "대역폭(속도)" 목표 22→~20 TB/s (-9%), 비트 용량 아님. [P1-1,3,5]
- 결론: "DRAM 탑재량 절반" 헤드라인은 CPU측 LPDDR(SOCAMM) 용량에만 해당. HBM 비트는 불변, HBM은 대역폭 스펙만 소폭 하향.
