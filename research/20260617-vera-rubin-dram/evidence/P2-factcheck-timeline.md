# P2: 사건 팩트체크 & 타임라인 — Evidence Ledger

주제: NVIDIA Vera Rubin이 탑재 DRAM을 줄인다는 이슈 — 악재인가 기회인가
관점: P2 (사건 팩트체크 & 타임라인). accessed 전체: 2026-06-17. recency ON.

---

## [P2-1] SemiAnalysis 원 보고서 "Vera Rubin – Extreme Co-Design" — 최초 출처 (55TB→28TB의 진원지)
- url: https://newsletter.semianalysis.com/p/vera-rubin-extreme-co-design-an-evolution / type: blog(유료 리서치 뉴스레터) / published: 2026-06-04 (이른 아침) / accessed: 2026-06-17 / reliability: B+ (업계 최고 영향력 독립 리서치펌이나 유료·해석 포함, NVIDIA 공식 아님) / why-this-tier: 시장을 움직인 1차 진원지이며 산업 표준 리서치이나 '추정·공급망 첩보' 기반 분석으로 vendor 공식 발표가 아님.
- claims:
  - C1 [fact]: 보고서 핵심 메시지 — "Vera Rubin NVL72 랙당 SOCAMM DRAM 용량이 기존 기대치 ~55TB에서 ~28TB로 낮아질 수 있다." 대부분의 Rubin 시스템이 192GB가 아닌 96GB SOCAMM 모듈을 채택할 것이라는 분석. (load-bearing)
  - C2 [fact]: 같은 보고서가 CES 2026에서 공개된 Rubin 6개 제품(Rubin GPU, Vera CPU, NVLink 6 Switch, ConnectX-9, BlueField-4, Spectrum-6) 및 랙 TCO/BoM을 다룸 — '메모리 축소'는 보고서의 한 항목.
  - C3 [sentiment]: 저자(Dylan Patel)는 후속 해명에서 "이 보고서에는 어떤 bearish 함의도 없었다"고 주장 (P2-5 참조).
- contradicts / notes: 일부 매체는 보도일을 6/4로, 일부(KuCoin)는 6/5로 표기 — 원 뉴스레터/SemiAnalysis X 게시는 **6/4 새벽**이 다수설. "55/28TB"는 NVIDIA 발표가 아니라 이 리서치펌의 추정치임. SemiAnalysis X 게시 트윗 존재(x.com/SemiAnalysis_).

## [P2-2] TechFlow — "55TB가 28TB로? 루빈 메모리 축소 뒤 루머와 패닉" (수치 계산식 검증)
- url: https://www.techflowpost.com/en-US/article/31919 / type: news(블록체인/산업 분석 매체) / published: 2026-06 (사건 직후) / accessed: 2026-06-17 / reliability: B / why-this-tier: 2차 종합·해석 매체이나 계산식·출처·날짜를 명시적으로 정리.
- claims:
  - C1 [fact]: 출처·날짜 명시 — "SemiAnalysis(창립자 Dylan Patel)가 2026-06-04 새벽 뉴스레터에서 보고." (load-bearing 출처 추적)
  - C2 [fact]: 정확한 계산식 — 원안(이론 최대): Vera CPU당 8 SOCAMM 슬롯 × 192GB = 1.5TB/CPU, × 36 CPU = 54TB(≈55TB). 변경안: 8 × 96GB = 768GB/CPU, × 36 CPU = ~28TB. (load-bearing — "55TB/28TB" 숫자의 근거)
  - C3 [fact]: "NVIDIA 공식 발표 아님(Not an NVIDIA official announcement)" — 공식 레퍼런스 스펙은 여전히 최대 54TB.
- contradicts / notes: "55TB"는 사실상 54TB의 반올림 표현. SOCAMM2는 hot-pluggable·교체 가능 모듈이라 추후 업그레이드 가능.

## [P2-3] damnang2 Substack — "Vera Rubin's DRAM Cut in Half" (확정 vs 루머 구분 명시)
- url: https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the / type: blog(독립 분석) / published: 2026-06-08 / accessed: 2026-06-17 / reliability: B- / why-this-tier: 개인 분석 블로그이나 "무엇이 확정이고 무엇이 아닌지"를 명확히 구분.
- claims:
  - C1 [fact]: "NVIDIA는 아무것도 발표하지 않았다. 공식 레퍼런스 스펙은 여전히 최대 54TB를 명시(NVIDIA has announced nothing. The official reference spec still lists up to 54TB)." — 공식 미확인 명시. (load-bearing — 루머/확정 구분의 핵심 근거)
  - C2 [fact]: SemiAnalysis가 6/4 표준 SOCAMM 구성을 192GB→96GB로 낮춘다고 보고. "192GB는 공식 스펙의 54TB, 96GB는 약 28TB에 대응."
  - C3 [sentiment]: 저자 해석은 bullish도 bearish도 아님 — "용량 축소가 공급 제약을 풀어 더 많은 시스템이 설치되면 마지막 항(시스템 수)이 오른다." 수요 둔화 신호가 아니라는 입장.
- contradicts / notes: 원인을 "공급·비용(LPDDR5X 부족)"으로 귀속.

## [P2-4] The Elec — "Nvidia, LPDDR 부족으로 SOCAMM2 용량 절반 축소" (기술 디테일 확정)
- url: https://www.thelec.net/news/articleView.html?idxno=11173 / type: news(반도체 전문지) / published: 2026-06-10 (보도 인용 6-09) / accessed: 2026-06-17 / reliability: B+ / why-this-tier: 한국 반도체 전문 매체, 기술 디테일(다이 스택 변경) 보강. 단 '업계 소식통' 인용.
- claims:
  - C1 [fact]: "NVIDIA가 차세대 AI 서버 메모리 모듈 SOCAMM2를 LPDDR 부족으로 192GB→96GB로 축소." 다이 스택 4-high(12GB×4)→2-high로 변경. (load-bearing 기술 근거)
  - C2 [fact]: "서버당 SOCAMM2 모듈 수와 MCP 기판 수는 변하지 않는다" — 모듈 수가 아니라 모듈당 용량만 절반.
  - C3 [sentiment]: "수요 감소가 아니라 공급 관리 전략으로 본다."
- contradicts / notes: 출처를 'industry sources'로 표기 — NVIDIA 공식 아님. 보도일이 6/10으로 SemiAnalysis(6/4)보다 늦음 → 한국 후속 보도.

## [P2-5] futunn — SemiAnalysis 창립자 Dylan Patel 해명 (루머·패닉의 반박)
- url: https://news.futunn.com/en/post/74161270/nvidia-slashes-memory-configuration-for-next-generation-racks-triggering-a (및 /74252402) / type: news / published: 2026-06 (사건 직후) / accessed: 2026-06-17 / reliability: B / why-this-tier: Patel 직접 발언 인용 매체이나 본문 일부 fetch 실패(검색 스니펫으로 보강).
- claims:
  - C1 [sentiment]: Dylan Patel 해명 — "이것은 재앙이 아니다(this is not a disaster)", "내 분석에는 어떤 bearish 함의도 전혀 없었다." (load-bearing 반박)
  - C2 [fact]: 변경은 CPU 측 메모리(SOCAMM/LPDDR) 구성에만 해당하며, HBM(AI 서버 메모리 수요 핵심)과는 별개 카테고리.
  - C3 [sentiment]: "우리 보고서를 공유하는 사람들이 대부분의 내용을 빼고 인용한다" — 시장의 오독 지적.
- contradicts / notes: 같은 날 Broadcom AI 매출 가이던스 하향도 반도체 섹터 동반 하락에 기여 → 패닉 원인 단일 귀속 주의.

## [P2-6] KuCoin — SOCAMM 메모리 축소 패닉 타임라인 & 주가 반응 (주가반응 확정)
- url: https://www.kucoin.com/news/flash/nvidia-rubin-socamm-memory-cut-sparks-market-panic-but-is-it-misinterpreted (및 -and-mu-drop) / type: news(거래소 뉴스) / published: 2026-06-05 / accessed: 2026-06-17 / reliability: C+ / why-this-tier: 거래소 속보로 신뢰도 보통이나 타임라인·주가 수치 정리에 유용. 교차검증 필요.
- claims:
  - C1 [fact]: 타임라인 — 6/4 아침 SemiAnalysis 보고 → 6/4 장중 Micron 주가 10%+ 급락, 전일 사상최고 $1,089→$971, 시총 $100B+ 증발. (주가반응)
  - C2 [fact]: SanDisk 11%+ 급락 등 스토리지 주 동반 하락(다른 검색 결과).
  - C3 [sentiment]: '오독' 주장 — SOCAMM은 교체·업그레이드 가능, LPDDR5X 공급 타이트가 원인, 랙 수 증가로 총 메모리 소비 유지 가능.
- contradicts / notes: Micron 하락폭이 매체별로 "10%+"(6/4 장중) vs "13% 종가"(다른 보도)로 상이 — 측정 시점 차이로 보임.

## [P2-7] EBN(이비엔) — "반도체 급락 부른 엔비디아 용량 축소…알고보니 메모리 품귀 탓" (한국 주가·증권가 반박)
- url: https://www.ebn.co.kr/news/articleView.html?idxno=1711434 / type: news(국내 증권매체) / published: 2026-06-06 / accessed: 2026-06-17 / reliability: B / why-this-tier: 국내 1차 보도, 증권사 코멘트 직접 인용.
- claims:
  - C1 [fact]: 국내 주가 — 삼성전자 -6.40%, SK하이닉스 -9.92% 급락. 시스템당 총용량 1,536GB→768GB. (주가반응)
  - C2 [fact]: 메리츠증권 — 96GB 모듈 주문 약 6배, 64GB 주문 50% 증가. LPDDR 총수요는 단위 용량 축소에도 10~20% 증가 추정. (반박 근거)
  - C3 [sentiment]: 메리츠 김선우 — "현재 D램 업사이클은 아직 허리(mid-cycle)에도 못 미친 '허벅지' 수준" → 패닉을 매수 기회로 해석.
- contradicts / notes: 축소를 'AI 수요 둔화'가 아닌 'LPDDR 공급 부족 대응'으로 해석하는 증권가 컨센서스.

## [P2-8] edaily 마켓인 — "SOCAMM 축소는 수요 둔화 아냐…삼전·하이닉스 조정은 매수 기회" (증권가 반박 보강)
- url: https://marketin.edaily.co.kr/News/ReadE?newsId=03857286645478768 / type: news(국내 증권) / published: 2026-06 / accessed: 2026-06-17 / reliability: B / why-this-tier: 국내 증권가 컨센서스 추가 확인.
- claims:
  - C1 [sentiment]: "SOCAMM 축소는 수요 둔화가 아니며, 삼성전자·SK하이닉스 주가 조정은 매수 기회." (load-bearing 증권가 반박)
  - C2 [fact]: 제한된 메모리 공급 내에서 CPU·GPU 출하를 늘리기 위한 조정, HBM 수요 확대 흐름은 훼손되지 않음.
- contradicts / notes: 대신·메리츠 등 복수 증권사 동일 톤(클리앙 정리 글 cm_stock/19203277 교차).

## [P2-9] TechPowerUp — "NVIDIA, HBM4 스펙 하향(22→20TB/s)" (별개 이슈: HBM4 대역폭)
- url: https://www.techpowerup.com/346983/nvidia-lowers-hbm4-specs-for-vera-rubin-vr200-as-memory-suppliers-miss-22-tb-s-target / type: news(하드웨어 전문) / published: 2026-06 추정(사건 직후, 본문 403로 검색 스니펫 기반) / accessed: 2026-06-17 / reliability: B / why-this-tier: 하드웨어 전문 매체이나 본문 직접 fetch 실패 — 날짜는 검색 스니펫 기반으로 미확정.
- claims:
  - C1 [fact]: HBM4 대역폭 — NVIDIA 원 타깃 22TB/s를 공급사(SK하이닉스·삼성)가 못 맞춰 초기 출하는 ~20TB/s(약 10Gbps/pin)로 하향 전망. (load-bearing — SOCAMM 축소와 별개 이슈)
  - C2 [fact]: 대역폭 타깃 변천 — 2025-03 13TB/s → 2025-09 20.5TB/s → CES 2026에서 22TB/s 확정 → 현재 공급 제약으로 ~20TB/s 전망.
  - C3 [fact]: AMD MI455X가 19.6TB/s라 ~20TB/s여도 Rubin 우위 유지(마진 축소).
- contradicts / notes: **중요 구분** — 이건 SOCAMM(LPDDR) 용량 축소가 아니라 HBM4 핀속도/대역폭 이슈. 출처는 SemiAnalysis 리포트(추정). NVIDIA 공식 하향 발표 아님(reportedly).

## [P2-10] Tom's Hardware / DCD — CES 2026 공식 스펙 (베이스라인 확정 사실)
- url: https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidia-ceo-confirms-vera-rubin-nvl72-is-now-in-production-jensen-huang-uses-ces-keynote-to-announce-the-milestone / type: news / published: 2026-01 (CES 2026) / accessed: 2026-06-17 / reliability: A- / why-this-tier: 주류 하드웨어 매체가 NVIDIA CES 키노트 직접 보도 — 공식 스펙 베이스라인.
- claims:
  - C1 [fact]: CES 2026 공식 스펙 — Vera CPU 시스템 메모리 최대 1.5TB(Grace의 3배), SOCAMM LPDDR5X 대역폭 1.2TB/s. Rubin GPU HBM4 대역폭 22TB/s(전세대 2.8배), NVFP4 50PFLOPS. (load-bearing — 공식 베이스라인)
  - C2 [fact]: CES 2026 키노트에서 Vera Rubin '풀 프로덕션' 선언, 2H 2026 출시. Rubin 6개 제품 상세 공개.
- contradicts / notes: 이 1.5TB/22TB/s가 후속 '축소' 보도의 비교 기준점. 공식치 — 이후 SOCAMM 96GB·HBM4 20TB/s는 '실제 출하 빌드' 추정으로 공식 스펙 변경 아님.

## [P2-11] SiliconANGLE / TechTimes — GTC Taipei 2026 (6/1) HBM4 풀프로덕션 확정
- url: https://siliconangle.com/2026/06/01/five-thoughts-nvidia-ceo-jensen-huangs-gtc-taipei-2026-keynote/ (및 techtimes 317539) / type: news / published: 2026-06-01~02 / accessed: 2026-06-17 / reliability: A- / why-this-tier: 주류 매체의 GTC Taipei 키노트 직접 보도.
- claims:
  - C1 [fact]: 2026-06-01 GTC Taipei(Computex) 키노트 — Jensen Huang이 Vera Rubin '풀 프로덕션' 및 HBM4 공급사로 삼성·SK하이닉스·Micron 3사 확정 발표. 올여름 AWS·GCP·Azure·Oracle 출하 시작. (load-bearing 공식 사실)
  - C2 [fact]: 공급 배분 추정 — SK하이닉스 ~60~70%, 삼성 ~25~30%, Micron 나머지(업계 분석가 추정).
  - C3 [sentiment]: 발표 후 삼성전자 +10.1% 사상최고 마감 — 한국 증시 급등.
- contradicts / notes: **시점 주의** — GTC Taipei(6/1)는 SOCAMM 패닉(6/4~5)보다 **앞섬**. 즉 패닉은 GTC '이후'가 아니라 GTC 직후 별도 SemiAnalysis 리포트로 촉발. GTC는 HBM4 호재, SemiAnalysis 리포트는 SOCAMM 우려 — 두 이벤트가 며칠 간격으로 충돌.
