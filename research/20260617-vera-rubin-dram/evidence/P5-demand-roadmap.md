# P5: HBM·메모리 수요 로드맵·슈퍼사이클 — Evidence Ledger

주제: Vera Rubin DRAM 축소 — 악재인가 기회인가 / 관점 P5
accessed 일괄: 2026-06-17

---

## [P5-1] HBM4/HBM4E 로드맵 — 3사 양산 일정 가속, HBM4E가 2027 주력
- https://www.trendforce.com/news/2025/11/13/news-hbm4e-seen-hitting-40-of-2027-market-samsung-sk-hynix-reportedly-aim-for-1h26-completion/ / news(analyst) / 2025-11-13 / accessed 2026-06-17 / B / TrendForce 1차 산업분석, 단 전망 비중 추정 포함
- claims:
  - C1 [fact]: 삼성·SK하이닉스 HBM4E 개발 완료 목표 2026 상반기(1H26), 품질검증 2H26 → 2027 AI가속기 탑재.
  - C2 [forecast]: HBM4E는 2027년 전체 HBM 수요의 약 40% 차지, "향후 2년 내 HBM 시장 주력 제품"으로 부상.
  - C3 [forecast]: HBM 전체 수요 YoY 성장 2026년 +77%, 2027년 +68%.
- notes: 비트그로스 핵심 수치. 모듈 축소(SOCAMM)와 무관하게 HBM 비트수요는 별개 트랙.

## [P5-2] HBM4 양산 일정 추가 가속 — 2026 초로 당김
- https://www.digitimes.com/news/a20251226PD223/samsung-sk-hynix-production-hbm4-2026.html / news / 2025-12-26 / accessed 2026-06-17 / B / Digitimes 공급망 리포트
- https://www.tomshardware.com/tech-industry/semiconductors/hbm-roadmaps-for-micron-samsung-and-sk-hynix-to-hbm4-and-beyond / news / 2025~2026 / accessed 2026-06-17 / B / 3사 로드맵 정리
- claims:
  - C1 [fact]: 삼성·SK하이닉스 6세대 HBM(HBM4) 양산 일정을 2026년 2월로 전진. SK하이닉스 HBM4 양산 3Q26 계획(가이던스).
  - C2 [fact]: Micron HBM4 양산 2026~2027, HBM4E는 2027년 말(Micron 공식 로드맵).
  - C3 [fact]: 삼성 2026-05-29 업계 최초 12단 HBM4E 샘플 주요 글로벌 고객사 출하 시작(SK하이닉스 대비 수개월 선행 주장).
- contradicts: HBM4E 선행 주체 — TrendForce/SK하이닉스는 양사 1H26 동시 목표, 삼성은 자사 선행 주장. 경쟁 서사 차이.

## [P5-3] NVIDIA Rubin HBM 탑재량 — GPU당 288GB 유지(불변)
- https://www.servethehome.com/nvidia-launches-next-generation-rubin-ai-compute-platform-at-ces-2026/ / news / 2026-01(CES) / accessed 2026-06-17 / B / CES 2026 발표 정리
- https://blog.barrack.ai/nvidia-rubin-specs-architecture-2026/ / blog(tech) / 2026 / accessed 2026-06-17 / C / 기술 스펙 정리, 교차검증용
- claims:
  - C1 [fact]: Rubin GPU당 HBM4 288GB, 대역폭 22TB/s (Blackwell 대비 대역폭 2.8x↑, 용량은 동일 288GB).
  - C2 [fact]: Vera Rubin NVL72 랙당 HBM4 ~20.7TB로 GB300과 동일 유지 — HBM 측 용량 변화 없음.
  - C3 [forecast]: Rubin 가용 2H26, 2026년 생산 상한 20만~30만 GPU 수준(공급 제약).
- notes: 핵심 — "DRAM 축소"는 HBM이 아니라 SOCAMM(CPU측 LPDDR) 한정. HBM 탑재량 불변.

## [P5-4] Blackwell이 2026 출하 70%+ 주도, Rubin 지연 — GPU 출하 성장 지속
- https://www.trendforce.com/presscenter/news/20260408-13003.html / news(analyst) / 2026-04-08 / accessed 2026-06-17 / B / TrendForce 프레스
- claims:
  - C1 [forecast]: Blackwell이 NVIDIA 하이엔드 GPU 출하의 61%→71%로 확대, Rubin 지연으로 2026 비중 주도.
  - C2 [forecast]: NVIDIA 하이엔드 GPU 연 성장률 ~26%(기존 26.8%에서 소폭 하향, Rubin 지연 반영).
- contradicts: Rubin 지연은 단기 출하 mix 영향이나 전체 GPU 출하 성장(+26%)은 유지 → 비트수요 우상향 논거.

## [P5-5] Vera Rubin SOCAMM/DRAM 축소 — 55TB→28TB, 192GB→96GB
- https://infotechlead.com/artificial-intelligence/nvidia-cuts-vera-rubin-socamm-memory-capacity-as-lpddr5x-supply-shortage-intensifies-96467 / news / 2026-06 / accessed 2026-06-17 / B / 1차 보도
- https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the / analysis(substack) / 2026-06 / accessed 2026-06-17 / C / SemiAnalysis(2026-06-04) 인용 심층분석
- claims:
  - C1 [fact]: Vera Rubin NVL72 랙당 SOCAMM(CPU측 LPDDR) 용량 ~55TB(54TB)→~28TB 축소, 표준 모듈 192GB→96GB. 고용량 빌드는 커스텀 옵션 잔존.
  - C2 [fact]: 축소 사유 = LPDDR5X 공급 부족(메모리사 사전 할당이 NVIDIA 요구의 ~60%만 충당) → 메모리 부족으로 랙 출하 지연 회피용 표준 하향. 수요 약화 아님.
  - C3 [fact]: HBM4(랙당 20.7TB)는 불변. 랙당 비용 $7.6M→$6.8M, GPU당 TCO 하락.
  - C4 [forecast/분석틀]: 실제 비트수요 = 모듈용량 × 모듈수/시스템 × 시스템출하량. 시스템당 용량 반감이 출하 증가로 상쇄될 수 있어 구성 변화만으로 수요 방향 단정 불가.
- contradicts: 시장 패닉(MU -10%, 시총 $100B+ 증발)은 "악재" 해석. 그러나 공급측 아키텍처 조정이라는 "기회/중립" 해석 병존 — 이 관점의 핵심 쟁점.

## [P5-6] SOCAMM2 표준 경쟁 — 3사 샘플/양산 진입, 2026 초 ramp
- https://www.trendforce.com/news/2025/12/18/news-socamm2-war-heats-up-samsung-reportedly-delivers-samples-to-nvidia-ramping-early-2026/ / news / 2025-12-18 / accessed 2026-06-17 / B / TrendForce
- https://www.koreaherald.com/article/10640202 / news / 2026 / accessed 2026-06-17 / B / Korea Herald, 삼성 선행 보도
- claims:
  - C1 [fact]: SOCAMM2 = 적층 LPDDR5X 기반 AI서버 모듈, 고대역폭·저전력. 삼성 NVIDIA에 샘플 공급, 2026 초 ramp.
  - C2 [fact]: Micron 실적발표서 192GB LP SOCAMM2 샘플링 확인; SK하이닉스 192GB LPDDR5X SOCAMM2 양산(Vera Rubin용).
  - C3 [forecast]: Shinhan Investment — 2025 완만한 성장 후 2026 급팽창(AI서버 저전력 메모리 채택 확대).
- notes: 표준 자체는 성장 트랙. 단기 표준 모듈 96GB 하향은 "용량"이지 "채택 여부"가 아님.

## [P5-7] Rubin LPDDR 수요 — 2027 Apple+삼성 합산 초과
- https://www.digitimes.com/news/a20260518PD236/nvidia-rubin-lpddr-2027.html / news / 2026-05-18 / accessed 2026-06-17 / B / Digitimes, Citrini Research 인용
- https://www.kad8.com/ai/nvidia-may-consume-more-lpddr-memory-than-apple-and-samsung-by-2027/ / news(secondary) / 2026 / accessed 2026-06-17 / C / 수치 교차검증
- claims:
  - C1 [forecast]: (Citrini Research) NVIDIA Rubin 플랫폼 2027 LPDDR 수요 60억 GB 초과 → Apple+삼성 합산 57.2억 GB 상회. 스마트폰 공급 잠식 우려.
- notes: 축소에도 불구하고 절대 수요는 폭증 트랙 — "기회" 측 핵심 근거. 단 Citrini는 헤지펀드 리서치(추정), 신뢰도 B-C.

## [P5-8] HBM TAM — 2026 $54.6B(+58% YoY), 2028 DRAM 전체 추월 전망
- https://news.skhynix.com/2026-market-outlook-focus-on-the-hbm-led-memory-supercycle/ / vendor(SK하이닉스) / 2026 / accessed 2026-06-17 / B / 벤더 자료(BofA 추정 인용), 낙관 편향 주의
- claims:
  - C1 [forecast]: (BofA 추정) 2026 HBM 시장 $54.6B, 전년比 +58%.
  - C2 [forecast]: 일부 전망 — 2028 HBM 시장 규모가 2024년 DRAM 전체 시장 초과.
  - C3 [fact/forecast]: HBM3E가 2026 주력 유지, HBM4 비중 점진 확대(2026엔 HBM3E 대비 소수).
  - C4 [forecast]: 2026 이후 HBM 가격 조정 가능성 언급 but "단기 급반전 가능성 낮음" — 벤더의 신중론.
- contradicts: 시장조사기관 TAM 편차 큼(Mordor $3.98B 2026 등) — 정의·세그먼트 차이. 애널리스트(BofA/TrendForce) 수치가 산업 실측에 근접.

## [P5-9] 메모리 슈퍼사이클 — 2027 정점, but 구조적 지속 성격
- https://www.trendforce.com/news/2025/09/30/news-record-low-memory-stock-could-signal-supercycle-ahead-likely-peaking-by-2027/ / news(analyst) / 2025-09-30 / accessed 2026-06-17 / B / TrendForce
- https://www.newkerala.com/news/a/ai-demand-keep-memory-tight-through-2027-chipflation-477.htm / news / 2025~2026 / accessed 2026-06-17 / C / Morgan Stanley 인용 2차보도
- claims:
  - C1 [forecast]: (Morgan Stanley) 사이클 정점 2027 도래, 급등세 1년+ 지속. 메모리/스토리지는 2027까지 구조적 병목.
  - C2 [forecast]: DRAM·NAND 가격 1년+ 연속 QoQ 상승; 재고 거의 소진, 수요 둔화 안 함 → "단기 정점"이 아닌 "지속 사이클" 성격.
  - C3 [forecast]: (UBS, Arcuri) Micron TP $535→$1,625로 상향 — 2027까지 고가격 지속 전제.
- contradicts: "2027 정점"(TrendForce) vs "구조적 지속"(MS/UBS) — 정점 시점론과 지속론 병존. 둘 다 2026~2027 강세엔 합의.

## [P5-10] AI가 2026 글로벌 DRAM 웨어퍼 ~20% 잠식 — 구축효과
- https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/ / news(analyst) / 2025-12-26 / accessed 2026-06-17 / B / TrendForce
- claims:
  - C1 [forecast]: 2026년 AI가 글로벌 DRAM 공급의 ~20% 소비(고속메모리 등가환산). HBM은 GB당 4x, GDDR7은 1.7x 생산능력 요구.
  - C2 [forecast]: 2026 글로벌 DRAM 용량 ~40EB, 연 용량성장 10~15% 제한 → PC·스마트폰·서버 DDR5 공급부족·가격압박 심화(구축효과).
  - C3 [forecast]: 클라우드 고속메모리 소비 2026 3EB(추론 ~1.5EB, 프라이빗클라우드 ~800PB, 차세대훈련 ~500PB).
- notes: HBM·LPDDR 수요가 일반 DRAM을 잠식 → 메모리 전반 타이트닝. 모듈 축소가 수요 약화 신호가 아님을 뒷받침.

## [P5-11] DRAM/HBM Capex 2026 — 3사 공격적 증설
- (출처: P5-1, P5-8 검색 통합 / TrendForce·각사 가이던스) / 2025-2026 / accessed 2026-06-17 / B
- claims:
  - C1 [forecast]: DRAM 총 Capex 2025 $53.7B → 2026 $61.3B(+14% YoY).
  - C2 [forecast]: SK하이닉스 2026 Capex $20.5B(+17%, M15x HBM4 증설); Micron $13.5B(+23%); 삼성 $20B(+11%, 1C공정 HBM).
  - C3 [forecast]: HBM4E 2027 40%, HBM 수요 ASIC향 2026 +80% 등 — 증설은 HBM 집중.
- notes: Capex 증설 = 공급측 슈퍼사이클 지속 베팅. 단 비트공급 성장은 제한적(공급 타이트 유지).

## [P5-12] AI 서버 출하 2026 +20%+ — 수요 베이스 확장
- https://www.trendforce.com/presscenter/news/20251030-12762.html / news(analyst) / 2025-10-30 / accessed 2026-06-17 / B / TrendForce
- claims:
  - C1 [forecast]: CSP·소버린 클라우드 수요로 2026 AI 서버 출하 +20% 이상.
- notes: 서버당 DRAM/HBM 탑재량 증가 + 출하 증가 → 이중 성장. SOCAMM 모듈 축소 상쇄 논거.

---

## 종합 contradiction 맵
- **악재 측**: SOCAMM 55→28TB 축소, MU -10% 패닉, Rubin 지연, 2027 정점론(TrendForce), 2026후 HBM 가격조정 가능성(SK하이닉스 신중론).
- **기회/중립 측**: HBM 탑재량 불변(288GB/20.7TB), HBM 비트수요 +77%/+68%, HBM TAM 2026 $54.6B(+58%), Rubin LPDDR 2027 Apple+삼성 초과, AI가 DRAM 20% 잠식, 슈퍼사이클 구조적 지속(MS/UBS), 축소는 공급제약發 아키텍처 조정.
- **핵심 분별**: "DRAM 축소" = SOCAMM(CPU측 LPDDR) 표준 모듈 용량 한정. HBM 불변. 비트수요는 (용량 × 모듈수 × 출하)로 출하 증가가 상쇄. 표준 하향은 LPDDR 공급부족의 방증이지 수요붕괴 아님.
