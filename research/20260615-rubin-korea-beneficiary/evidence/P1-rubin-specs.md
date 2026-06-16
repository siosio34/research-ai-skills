# Evidence P1 — Rubin/Vera Rubin 사양 확정 vs 추정 & 한국 공급망 접점

## [P1-1] Inside the NVIDIA Rubin Platform: Six New Chips, One AI Supercomputer (NVIDIA Technical Blog)
- url: https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/ / type: vendor/docs / published: 2026-01-05 / reliability: A / why-tier: NVIDIA 1차 기술블로그, 확정 사양 SSOT
- claims:
  - C1 [fact]: 6개 신규 칩 = Vera CPU, Rubin GPU, NVLink 6 Switch, ConnectX-9, BlueField-4 DPU, Spectrum-6 Ethernet Switch.
  - C2 [fact]: Rubin GPU = 2 compute die, 336B 트랜지스터, NVFP4 추론 50 PFLOPS / 학습 35 PFLOPS, HBM4 최대 288GB, 대역폭 최대 22 TB/s, NVLink6 GPU당 3.6 TB/s 양방향.
  - C3 [fact]: Vera CPU = 88 custom Olympus 코어, 176 스레드, 메모리 BW 최대 1.2 TB/s, 용량 최대 1.5TB LPDDR5X, NVLink-C2C 1.8 TB/s.
  - C4 [fact]: ConnectX-9 = SuperNIC당 1.6 Tb/s, 포트당 800 Gb/s. BlueField-4 = 64코어 Arm Neoverse V2 + 통합 ConnectX-9.
  - C5 [fact]: Spectrum-6 Ethernet 스위치 = 102.4 Tb/s, 512×200Gb/s 포트, co-packaged optics 사용.
- notes: 이 글에는 HBM4 공급사·스택 인터페이스폭·Rubin CPX·NVL144는 미언급(NVL72만). 즉 NVIDIA 1차 자료는 공급사 비공개.

## [P1-2] Nvidia's Vera Rubin platform in depth (Tom's Hardware)
- url: https://www.tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date / type: news / published: ~2026 (GTC 2026 기반) / reliability: B / why-tier: 메이저 기술언론 심층, 일부는 NVIDIA 발표 인용·일부는 분석
- claims:
  - C1 [fact]: Rubin GPU(R200) = 2 near-reticle die, TSMC 3nm, 288GB HBM4 @6.4GT/s "8 stacks", 집계 BW ~13 TB/s(주: NVIDIA 1차의 22 TB/s와 불일치), 50 FP4 PFLOPS / ~16 FP8 PFLOPS, ~1.8kW/GPU.
  - C2 [fact]: Vera CPU = 88 Armv9-class 코어, 176 스레드, BW 1.2 TB/s (Grace 대비 +20%), LPDDR5X SOCAMM2.
  - C3 [fact]: NVL144 랙 = 144 Rubin GPU(72 패키지), 36 Vera CPU, 3.6 NVFP4 ExaFLOPS 추론 / 1.2 FP8 ExaFLOPS 학습.
  - C4 [fact]: Rubin CPX = 128GB GDDR7, ~30 NVFP4 PFLOPS (추론 전용).
  - C5 [estimate/proj]: Rubin Ultra(2027) = 4 compute chiplet, ~100 PFLOPS FP4/패키지, 1TB HBM4e, ~32 TB/s, ~3.6kW, CoWoS-L. NVL576/Kyber, NVLink7.0(포트 ~144). "projected/expected" 표현 — 추정.
- notes: HBM4 공급사 미언급. "8 stacks" 명시는 유용. 13 vs 22 TB/s 불일치 = HBM4 vs 표기 방식 차이 가능, 모순으로 기록.

## [P1-3] Rubin Ultra NVL576 Kyber 600kW (DCD / Tom's Hardware / TweakTown 집합)
- url: https://www.datacenterdynamics.com/en/news/nvidias-rubin-ultra-nvl576-rack-expected-to-be-600kw-coming-second-half-of-2027/ / type: news / published: 2025~2026 / reliability: B / why-tier: 데이터센터 전문지 + 메이저
- claims:
  - C1 [fact-announced]: Rubin Ultra NVL576 "Kyber" 랙 = 576 GPU(144 패키지), 600kW, 2027 H2, NVLink7 1.5 PBps, CX9 115 TBps, HBM4e 4.6 PBps / 365TB fast memory.
  - C2 [estimate]: 블레이드 90도 수직 배치, 4 pod×18 blade, blade당 8 Rubin Ultra GPU. 600kW·2.5M 부품 = 추정/프리뷰 수준.
- notes: 일정·전력은 NVIDIA 로드맵 슬라이드 기반(announced)이나 세부 부품수는 분석.

## [P1-4] 삼성·SK 'HBM4 주도권 격돌' GTC 2026 (그린포스트코리아)
- url: https://www.greened.kr/news/articleView.html?idxno=338063 / type: news / published: 2026-03-16 / reliability: B / why-tier: 국내 언론 GTC 2026 현장, 한국 공급사 1차 인용
- claims:
  - C1 [fact]: Vera Rubin용 HBM4 = 2048-bit 인터페이스, 스택 8개 이상, 블랙웰 대비 추론 5배+.
  - C2 [fact]: 삼성 = 2026년 2월 업계 최초 HBM4 양산 출하, 1c(6세대 10nm급) D램 + 4nm 자체 베이스다이, 11.7Gbps(JEDEC 8Gbps 대비 +46%), SOCAMM2+HBM4 원스톱.
  - C3 [fact]: SK하이닉스 = HBM4 소량 양산 + 엔비디아 차세대 GPU 탑재 위한 최종 품질검증 중. TSMC와 베이스다이 협력, Advanced MR-MUF.
  - C4 [claim/D]: UBS 추정 SK하이닉스 Rubin HBM4 점유 ~70% (타 소스). 엔비디아 듀얼소싱(듀얼빈) 추정.
  - C5 [fact]: 최태원 SK 회장 GTC 방문, 젠슨 황과 회동(하반기 물량·차세대 협력).
- notes: 한국 후공정/기판 업체 직접 언급 없음 — R2에서 별도 추적 필요.

## [P1-5] NVIDIA enterprise roadmap: Rubin, Rubin Ultra, Feynman, photonics (Tom's Hardware)
- url: https://www.tomshardware.com/tech-industry/semiconductors/nvidia-enterprise-roadmap-rubin-rubin-ultra-feynman-and-silicon-photonics / type: news / published: 2025~2026 / reliability: B / why-tier: 로드맵 정리
- claims:
  - C1 [fact-roadmap]: Rubin(VR200) 2026: 2 reticle GPU + 2 I/O chiplet, 288GB HBM4, NVLink6, 50 PFLOPS FP4.
  - C2 [fact-roadmap]: Rubin Ultra(VR300) 2027: 4 reticle GPU + 2 I/O chiplet, 1TB HBM4e, NVLink7, 100 PFLOPS FP4, "NVL72 대비 ~14배" 2027.
  - C3 [fact-roadmap]: Feynman = post-2027(시점 불명확). Vera CPU 88코어(Grace 72코어 대비).
- notes: photonics 세부 타이밍은 본문 truncated.

## [P1-6] Huang Shares NVIDIA Roadmap: NVL1152, Scale-Up CPO (HPCwire/AIwire)
- url: https://www.hpcwire.com/aiwire/2026/03/18/huang-shares-nvidia-roadmap-showing-more-chips-nvl1152-scale-up-cpo/ (직접 fetch 403, WebSearch 스니펫 기반) / type: news / published: 2026-03-17~18 / reliability: B / why-tier: GTC 2026 키노트 로드맵 직접 정리
- claims:
  - C1 [fact-roadmap]: Rubin Ultra(2027 H2) = 랙 내부 copper(구리) + 랙 외부(scale-out) CPO. NVL576 = Oberon 랙 8개(랙당 72 Rubin Ultra GPU) 결합.
  - C2 [fact-roadmap]: **CPO scale-up(NVLink 스위치에 CPO 내장)은 Feynman(2028)이 최초**. NVL1152 = Kyber 랙 8개 결합, NVL72 대비 16배 프로세서. 랙 내부 scale-up은 여전히 copper 유지(랙 간만 CPO 2-tier).
  - C3 [fact-roadmap]: Feynman(2028) = die stacking + custom HBM.
- notes: **핵심 구분** — Rubin/Rubin Ultra의 CPO는 스위치(Quantum-X/Spectrum-X, scale-out)에 한정. NVLink(scale-up) CPO는 Feynman부터. 흔한 오해 교정점.

## [P1-7] NVIDIA roadmap: Rosa CPU, stacked Feynman, optical NVLink (Tom's Hardware)
- url: https://www.tomshardware.com/pc-components/gpus/nvidia-updates-data-center-roadmap-with-rosa-cpu-and-stacked-feynman-gpus-optical-nvlink-groq-lpus-with-nvfp4-and-nvlink-also-on-deck / type: news / published: 2026-03 / reliability: B / why-tier: GTC 2026 로드맵
- claims:
  - C1 [fact-roadmap]: Rosa CPU = Vera 후속(Feynman 세대 CPU).
  - C2 [fact-roadmap]: Feynman(2028) = die stacking + custom HBM. Optical NVLink 확대. Groq LPU에 NVFP4 지원.
- notes: HBM 세대 매핑 = Rubin:HBM4 / Rubin Ultra:HBM4e / Feynman:custom HBM.

## [P1-8] Quantum-X / Spectrum-X Photonics CPO 타이밍 (NVIDIA + SemiAnalysis)
- url: https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency/ / type: vendor/docs / published: 2025-03 (GTC 2025) / reliability: A / why-tier: NVIDIA 1차
- claims:
  - C1 [fact]: Quantum-X Photonics InfiniBand 스위치 = 2026 초 상용, Spectrum-X Ethernet Photonics = 2026 하반기. 1.6 Tb/s 포트당 5x 전력 절감.
  - C2 [fact]: 첫 CPO 스위치 = Quantum X800-Q3400 CPO 버전(2H 2025), 144 MPO 포트(144×800G 또는 72×1.6T) [SemiAnalysis].
- notes: 즉 CPO는 Rubin 출시 전부터 스위치 레벨에서 먼저 도입. GPU 패키지 CPO(scale-up)와 구별.

## [P1-9] 엔비디아 베라 루빈 HBM4 3파전 (EPNC)
- url: https://www.epnc.co.kr/news/articleView.html?idxno=329031 / type: news / published: 2026-02-25 / reliability: B / why-tier: 공급망 3사 비교 정리
- claims:
  - C1 [fact/estimate]: SK하이닉스 66-70%(리더, 16단 HBM4 @2TB/s+ CES 2026 공개), 삼성 ~30%(1c D램+4nm 로직, 최대 13Gbps/pin, 전력 10-20% 개선), 마이크론 3rd(출하 시작·퀄 샘플 제출).
  - C2 [fact]: HBM4 핀속도 10~11.7Gbps+. 다중 벤더 = 성능 일관성·CoWoS 패키징 복잡도 리스크. 한국 의존도 구조적.
- notes: 점유율은 UBS 등 추정(D), 양산·퀄 사실은 B.

## [P1-10] 한미반도체 HBM4 TC본더 442억 수주 (헤럴드경제)
- url: https://biz.heraldcorp.com/article/10766689 / type: news / published: 2026 / reliability: B / why-tier: 한국 후공정 장비 직접 수주 증거
- claims:
  - C1 [fact]: 한미반도체, SK하이닉스向 'TC BONDER 4.5 GRIFFIN' 442억원 수주(약 15대, 계약 ~2026-09-02). TC본더 = D램 수직 적층 시 열·압력 접합 핵심 장비, HBM 세대↑일수록 적층정밀도·수율 중요.
  - C2 [context]: HBM4는 엔비디아 차세대 가속기 탑재 예상. 경쟁사 한화정밀기계·세메스(SEMES).
- notes: 한미반도체는 Rubin 직접 부품 아님 — HBM4 제조 장비(간접 수혜). Rubin 직결고리는 미명시.

