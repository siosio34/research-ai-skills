# P2: 사건 팩트체크 & 타임라인 — Notes / Learnings

관점: P2. 작성: 2026-06-17. recency ON.

## 핵심 학습 (한 줄 결론)
보도된 "Vera Rubin DRAM 절반 축소 / 55TB→28TB"는 **NVIDIA 공식 발표가 아니라 SemiAnalysis(Dylan Patel)의 2026-06-04 리서치 추정**이다. 대상은 **CPU측 SOCAMM2(LPDDR5X) 모듈 용량(192GB→96GB)**이지 HBM이 아니며, 원인은 수요 둔화가 아닌 **LPDDR5X 공급 부족**이라는 게 증권가·SemiAnalysis 본인의 일관된 해석. 별개로 **HBM4 대역폭 22→~20TB/s 하향**(공급사 핀속도 미달) 이슈가 동시기에 보도돼 혼동을 키웠다.

---

## 시간순 타임라인

| 날짜 | 사건 | 성격 |
|---|---|---|
| 2025-03 | NVIDIA VR200 NVL72 HBM4 대역폭 타깃 13TB/s | 공식(초기) |
| 2025-09 | HBM4 타깃 20.5TB/s로 상향 | 공식(보도) |
| 2026-01 (CES 2026) | Jensen Huang 키노트: Vera Rubin 6개 제품 상세 공개. 공식 스펙 = Vera CPU 최대 1.5TB LPDDR5X(SOCAMM, 1.2TB/s), Rubin GPU HBM4 22TB/s, NVFP4 50PFLOPS. '풀 프로덕션' 선언, 2H 2026 출시. | **공식 확정(베이스라인)** |
| 2026-06-01 (GTC Taipei/Computex) | Huang 키노트: Vera Rubin 풀 프로덕션 재확인, HBM4 공급사 삼성·SK하이닉스·Micron 3사 확정. 삼성전자 +10.1% 사상최고. | **공식 확정(호재)** |
| 2026-06-04 (새벽) | SemiAnalysis "Vera Rubin – Extreme Co-Design" 뉴스레터: 랙당 SOCAMM 용량 ~55TB→~28TB, 대부분 96GB 모듈 채택 전망. | **루머/추정(리서치, NVIDIA 비공식)** |
| 2026-06-04 (장중) | Micron 10%+ 급락($1,089→$971, 시총 $100B+ 증발), SanDisk 11%+ 급락. 같은 날 Broadcom AI 가이던스 하향도 가세. | 주가반응(사실) |
| 2026-06-05 전후 | 삼성전자 -6.40%, SK하이닉스 -9.92%; Micron 종가 -13%(2025-04 이후 최대 낙폭). | 주가반응(사실) |
| 2026-06-05~06 | KuCoin·futunn·EBN 등 '오독' 반박 보도. Dylan Patel "재앙 아니다, bearish 함의 없다." 증권가(메리츠·대신·edaily): 수요 둔화 아니라 LPDDR 공급 부족 대응, 96GB 주문 6배·64GB 50%↑, LPDDR 총수요 10~20%↑, 조정은 매수 기회. | 반박(해석/sentiment) |
| 2026-06-08 | damnang2 Substack 종합 분석: "NVIDIA는 아무것도 발표 안 함, 공식 스펙은 여전히 54TB." | 종합/구분 |
| 2026-06-09~10 | The Elec 한국 후속 보도: SOCAMM2 다이 스택 4-high→2-high로 192GB→96GB, 모듈/기판 수는 불변. | 기술 디테일(보도) |
| (동시기) | TechPowerUp 등: HBM4 대역폭 22TB/s 타깃을 공급사가 못 맞춰 초기 출하 ~20TB/s(10Gbps/pin) 전망. | **별개 이슈/추정(비공식)** |

---

## 확정 사실 vs 루머·해석 구분표

| 항목 | 분류 | 근거 |
|---|---|---|
| CES 2026 공식 스펙: Vera CPU 1.5TB, HBM4 22TB/s | **확정(공식)** | NVIDIA CES 키노트, 주류 매체 [P2-10] |
| GTC Taipei(6/1) 풀프로덕션·HBM4 3사 확정 | **확정(공식)** | NVIDIA 키노트 [P2-11] |
| Micron/삼성/하이닉스 6/4~5 급락 (수치) | **확정(시장 데이터)** | [P2-6][P2-7] |
| SOCAMM2 192GB→96GB(다이 4→2단), 55TB→28TB | **루머/추정(NVIDIA 비공식)** | SemiAnalysis 6/4 리포트, "공식 스펙은 여전히 54TB" [P2-1][P2-3] |
| "55TB/28TB" 숫자 자체 | **계산상 정확하나 추정 전제** | 36 CPU×8슬롯×192/96GB = 54TB / 28TB. 단 '대부분 시스템이 96GB' 전제는 SemiAnalysis 추정 [P2-2] |
| 원인 = LPDDR5X 공급 부족 (수요 둔화 아님) | **해석(컨센서스)** | SemiAnalysis·증권가 일치 [P2-5][P2-7][P2-8] |
| HBM4 22→20TB/s 하향 | **루머/추정(reportedly)** | TechPowerUp/SemiAnalysis, NVIDIA 공식 하향 발표 아님 [P2-9] |
| "메모리 사이클 종료/AI 거품" 내러티브 | **루머/시장 패닉(반박됨)** | Patel·증권가가 직접 반박 [P2-5][P2-8] |

---

## 세 가지 핵심 질문 답변
1. **무엇이 확정 vs 루머인가** — 확정: CES/GTC 공식 스펙(1.5TB·22TB/s·풀프로덕션·HBM4 3사), 주가 급락 데이터. 루머/추정: SOCAMM 96GB 하향·55→28TB·HBM4 20TB/s — 전부 SemiAnalysis 등 리서치 추정이며 NVIDIA 공식 변경 발표 없음.
2. **누가 언제 처음, NVIDIA 확인?** — SemiAnalysis(Dylan Patel) 2026-06-04 새벽 뉴스레터가 최초. **NVIDIA 확인 안 함** — 공식 레퍼런스 스펙은 여전히 최대 54TB.
3. **"55TB→28TB" 출처·정확성** — SemiAnalysis 추정. 계산식은 정확(36×8×192GB=54TB≈55TB, 36×8×96GB=28TB)하나, '대부분 시스템이 96GB로 출하된다'는 전제 자체가 추정. 55TB는 54TB의 반올림.

---

## Open follow-ups (다른 관점에 인계)
- TechPowerUp HBM4 기사 정확한 발행일 미확정(본문 403, 검색 스니펫만) — 날짜 정밀화 필요. → P? 추가 fetch 권장.
- futunn Dylan Patel 해명 원문(/74161270, /74252402, /74217078) 본문 fetch 실패 — Patel 정확 인용 보강 필요.
- SemiAnalysis 원문은 유료라 본문 일부만 확인 — '55/28TB' 정확 워딩·맥락은 2차 매체 경유.
- 시장영향/투자 관점(P3?): Micron 하락폭 10%(장중) vs 13%(종가) 시점 차이, Broadcom 가이던스 동반 효과 분리 필요.
- 기술 관점(P1?): SOCAMM2 vs HBM은 별개 카테고리 — 이 구분이 '악재/기회' 판단의 핵심. HBF/GPU-Direct Storage 등 대체 트렌드도 동시기 보도(Trendforce 5/20).
