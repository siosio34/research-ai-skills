# P10 Evidence Ledger — 정량·데이터 (산수 검증)

관점: 핵심 정량 주장(모듈 용량 반감 vs 물량 증가의 순 비트 영향, 랙당 메모리 비트, 매출 민감도, TAM, 가격)을 **직접 산수로 검증**.
accessed: 2026-06-17 (전 항목 공통) · recency ON · 가격/실적/스펙=[fact], 전망/추정=[forecast]
표기: 수치=[fact], 전망=[forecast]. 출처 불명/단일 미확인=D. 산수는 P10-CALC에 별도.

---

## [P10-1] TechFlow — Rubin 메모리 축소 풀스펙 (산수 1차 입력)
- https://www.techflowpost.com/en-US/article/31919 · 산업분석 매체 · published 2026-06 · accessed 2026-06-17 · reliability C+ · 2차 종합(원 출처 SemiAnalysis/TrendForce 인용)
- claims:
  - C1 [fact]: SOCAMM/랙 55TB → 28TB(≈50% 감). CPU당 모듈 8×192GB → 8×96GB. CPU당 1.5TB → 768GB. 랙당 Vera CPU 36대. CPU당 SOCAMM 슬롯 8.
  - C2 [fact]: 랙당 GPU 72, HBM4 GPU당 288GB, 랙 HBM ≈20.7TB(불변).
  - C3 [fact]: HBM4 점유 전망 — SK하이닉스 70%, 삼성 30%, 마이크론 18%(병기 출처마다 상이). DRAM 가격 +110% YoY, 매출총이익률 74%.
  - C4 [fact]: 마이크론 장중 -10%↑, 시총 하루 $100B↑ 증발.
- notes: 배경 수치(54TB/28TB·8슬롯·36CPU·288GB·20.7TB)의 1차 종합 출처. 점유율은 단위(출하량 vs 매출, HBM 전체 vs HBM4) 혼재 → 교차검증 필요. **산수 핵심 입력**.

## [P10-2] Morgan Stanley(2차 보도) — 랙 5.3만~7.0만 대 × 55TB ≈ 글로벌 DRAM 5%
- https://www.tradingkey.com/analysis/stocks/us-stocks/261953248-... · 시장정보 매체 · published 2026-06-08 · accessed 2026-06-17 · reliability B · IB 코멘트 2차
- claims:
  - C1 [fact]: 차세대 랙 53,000~70,000대를 55TB 구성으로 가정 시, 이들 랙의 SOCAMM 수요만으로 글로벌 DRAM 총수요의 **약 5%**에 근접.
  - C2 [fact]: 축소는 "전적으로 공급 측 제약, 약한 수요 아님(driven entirely by supply-side constraints rather than weak demand)."
- notes: 55TB=시스템(랙)당 용량(P10-1 C1과 일치). 랙 출하 가정치(5.3만~7.0만)는 **순 비트 산수의 핵심 분모**. → P10-CALC.

## [P10-3] TrendForce — NVIDIA, 2027 공급계획상 필요 LPDRAM의 ~60%만 확보
- https://infotechlead.com/.../nvidia-cuts-vera-rubin-socamm-...-96467 · https://www.dqindia.com/.../12021260 · 기술매체(TrendForce 인용) · published 2026-06 · accessed 2026-06-17 · reliability B+ · 시장조사기관 인용
- claims:
  - C1 [fact]: 삼성·SK하이닉스·마이크론의 **2027년 예비 배정계획상 NVIDIA는 필요 LPDRAM의 약 60%만 확보** 가능.
  - C2 [fact]: 따라서 NVIDIA는 모듈당 용량을 낮추되 **총 모듈 출하량을 늘려** Vera CPU를 더 많이 생산·시장침투 확대.
  - C3 [forecast]: 2028~2030년 AI 서버가 글로벌 LPDRAM 최대 수요처가 될 수 있음.
- notes: **결정적 수치.** 60% 제약 → 용량 반감(×0.5)은 "공급 가능 비트로 더 많은 시스템을 채우려는" 배급(rationing) 행위. 순 비트 방향을 가르는 핵심 가정. → P10-CALC #3.

## [P10-4] SemiAnalysis(2차 인용) — 순 비트 = 용량×시스템당모듈×시스템수
- https://news.futunn.com/en/post/74252402/... · 뉴스(SemiAnalysis 반박 인용) · published 2026-06 · accessed 2026-06-17 · reliability C+ · 2차 인용(원문 페이월)
- claims:
  - C1 [fact/framing]: SOCAMM 비트수요 = (모듈용량) × (시스템당 모듈수) × (출하 시스템수). 96GB는 시스템당 용량을 반감하나, **제약이 풀려 더 많은 시스템이 설치되면 시스템수 증가가 시스템당 감소분을 메운다.**
  - C2 [fact]: NVIDIA는 "용량 per 모듈은 낮추고 전체 모듈 출하는 늘림"(시장침투 확대).
- notes: 핵심은 **조건부**다("if the lowered capacity loosens the supply constraint AND more systems get installed"). 무조건 증가가 아님. → "모듈 개수·총비트 오히려 증가" 주장은 **시스템수 2배↑ 가정에서만 성립**(P10-CALC #3).

## [P10-5] 원본 분석(Substack) — "순 비트는 아직 알 수 없음" + 랙 원가 $7.6M→$6.8M
- https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the · 산업분석 블로그 · published 2026-06 · accessed 2026-06-17 · reliability C · 개인 분석(데이터는 2차)
- claims:
  - C1 [fact]: SOCAMM/랙 54TB→28TB, 8모듈/CPU, 36 CPU/랙. 랙 원가 **$7.6M → $6.8M**(메모리 축소로 약 -$0.8M).
  - C2 [fact]: GB300 NVL72 = 20.7TB HBM3e(576TB/s BW); VR NVL72 = 20.7TB HBM4(1,580TB/s, ≈3×).
  - C3 [forecast/honest-uncertainty]: **순 비트수요가 늘지 줄지는 "아직 판단 불가(Not knowable yet)"** — 시스템 출하 증가가 시스템당 감소를 상쇄하는지에 달림.
- notes: GPU/시스템 출하 증가율·총비트 수치는 **명시 없음**(추정 영역). HBM 용량은 Blackwell=Rubin 동일(20.7TB), 대역폭만 ≈3×. 랙 HBM 비트 불변 = 메모리 3사 HBM 매출은 축소 무관.

## [P10-6] GB200 NVL72(Blackwell) 랙 메모리 — 비교 베이스라인
- https://www.nextpcb.com/blog/nvidia-gb200-nvl72-architecture · https://www.fibermall.com/blog/nvidia-nvl72-for-rack-sacle-ai.htm · 기술 블로그 · accessed 2026-06-17 · reliability C+ · 다수 매체 교차(스펙)
- claims:
  - C1 [fact]: GB200 NVL72 랙 합산 메모리 ≈30TB = **HBM3e 13.5TB + LPDDR5X 17.3TB**(Grace CPU 480GB×36).
  - C2 [fact]: Grace CPU당 480GB LPDDR5X(72 Neoverse V2 코어). Superchip = B200 1 + Grace 1.
- notes: **Blackwell↔Rubin 비교 베이스라인.** Rubin은 HBM 13.5→20.7TB(+53%), LPDDR 17.3→28TB(축소 후에도 +62%, 축소 전 54TB면 +212%). → P10-CALC #2. 즉 Rubin은 Blackwell 대비 랙당 메모리 비트가 **축소 후에도 증가**.

## [P10-7] TrendForce — 1Q26 DRAM 계약가 +90~95% QoQ (사상 최대)
- https://www.trendforce.com/presscenter/news/20260202-12911.html · 시장조사기관 · published 2026-02-02 · accessed 2026-06-17 · reliability A · 1차 가격 데이터
- claims:
  - C1 [fact]: 1Q26 conventional DRAM **+90~95% QoQ**, PC DRAM +100%↑, 서버 DRAM ~+90%, LPDDR4X·LPDDR5X ~+90%, NAND +55~60%. 전 카테고리 사상 최대 QoQ.
  - C2 [fact]: 2Q26 DRAM +58~63%, NAND +70~75%(추가 상승, P4-5/P4-10 교차).
- notes: 배경수치 "1Q26 +90~95%" 확정. LPDDR5X +90% = SOCAMM 원자재 폭등 → 모듈 용량 축소의 **원가/공급 동인**. 단일 분기 +90% = 비트당 매출이 비트물량 변화를 압도.

## [P10-8] SK하이닉스 1Q26 실적 — 매출 52.6조원, 영업이익률 72% (매출 민감도 실측)
- https://www.trendforce.com/news/2026/04/23/news-sk-hynix-reports-5x-1q26-profit-... · 시장조사기관 · published 2026-04-23 · accessed 2026-06-17 · reliability A · 실적 1차 인용
- claims:
  - C1 [fact]: SK하이닉스 1Q26 매출 **52.6조원(+198% YoY, 분기 첫 50조 돌파)**, 영업이익 약 37.6조원(추정)·**영업이익률 72%**, TSMC·마이크론 상회.
  - C2 [fact]: 마이크론 FY1Q26 매출 $13.643B, FY2Q26 가이던스 $18.70B(±0.4).
  - C3 [fact]: (eenews 인용) 삼성 2026 영업이익 57.2조원 규모, 5배↑ 등 메모리 3사 동반 급증.
- notes: **매출 민감도 실측.** +90% 가격에 영업이익률 72% → 가격(P)이 매출·이익의 지배 변수. 모듈 용량(Q per system) 반감은 P 폭등·시스템수 증가에 비해 2차. **방향: 매출 영향은 강한 +.**

## [P10-9] Bank of America — 2026 글로벌 DRAM 매출 +51% YoY, ASP +33%
- https://www.astutegroup.com/.../sk-hynix-holds-62-of-hbm-... · 산업매체(BofA 인용) · published 2026 상반기 · accessed 2026-06-17 · reliability B · IB 추정 2차
- claims:
  - C1 [forecast]: BofA — 2026 글로벌 DRAM 매출 **+51% YoY**, NAND +45%; ASP DRAM +33%·NAND +26%.
  - C2 [fact]: SK하이닉스 HBM 출하 62%(2Q25)·매출 57%(3Q25). UBS — Rubin HBM4 ~70% SK하이닉스.
  - C3 [forecast]: 2026 HBM 매출 믹스 ≈ HBM4 55% / HBM3e 45%.
- notes: MS의 DRAM TAM $150.3B→$581.9B(P4-1, ×3.87) 대비 **BofA는 보수적(+51%)**. → 상충 병기. ASP 상승률이 비트물량보다 매출 기여 큼.

## [P10-10] TrendForce — AI 서버 시장 $298B(2025), 2027 HBM 계약가 배수 상승
- https://www.trendforce.com/presscenter/news/20260602-13074.html · 시장조사기관 · published 2026-06-02 · accessed 2026-06-17 · reliability A · 1차
- claims:
  - C1 [forecast]: AI 서버 하위시장 가치 2025년 **$298B**로 상승.
  - C2 [forecast]: DRAM 타이트 → 2027 HBM 계약가 "배수(multiples)" 상승 전망, 공급사 가격결정력 강화.
- notes: SOCAMM 단독 TAM 정밀치는 **공개 자료에 미확정**(D 등급 영역) — 대용으로 (a)랙수×용량(P10-2), (b)한국 3사 LPDDR+SOCAMM 공급 180→290억Gb(P4-4, Daishin) 사용. AI서버 $298B는 상위 TAM 앵커.

## [P10-11] 메리츠/대신(국내 증권, P4 교차) — 96GB 주문 6배·64GB +50%, 한국 공급 180→290억Gb
- https://www.ebn.co.kr/news/articleView.html?idxno=1711434 · https://marketin.edaily.co.kr/News/ReadE?newsId=03857286645478768 · 경제지(증권 리포트 인용) · published 2026-06-05~06 · accessed 2026-06-17 · reliability B+ · 증권 리포트 직접 인용
- claims:
  - C1 [fact]: 192GB 물량 반감 ↔ **96GB 모듈 주문 약 6배**, 64GB 모듈 **+50%**(메리츠 김선우). 전체 SOCAMM2 LPDDR 수요 기존전망 대비 **+10~20%**(메리츠 추정).
  - C2 [fact]: 대신(류형근) — 한국 3사 LPDDR5X+SOCAMM 합산 공급 **2026 180억Gb → 2027 290억Gb**(+61% YoY). SOCAMM 8×192GB → 8×96GB 추정.
  - C3 [fact]: 대신 — 대당 탑재량 축소에도 전체 TAM 불변 → 예상보다 많은 GPU 출하 시사.
- notes: "96GB 6배·64GB +50%"는 **per-rack 개수가 아니라 SOCAMM 시장 전체 믹스/주문 이동**으로 해석해야 함(P10-CALC #1 주의). 한국 공급 180→290억Gb는 **절대 비트가 오히려 증가**하는 직접 증거.

---

## 교차검증 요약 (P10)
- **배경수치 검증**: 54TB→28TB, 8슬롯, 36CPU, 192→96GB, 288GB HBM, 랙 20.7TB HBM — P10-1/4/5/6에서 일관 확인 [fact, B~C+]. 단일 1차 출처(SemiAnalysis/TrendForce)에서 파생된 2차 다수 → 등급 B 상한.
- **순 비트 방향**: 무조건 증가 아님. **시스템 출하 ≥2배 가정에서만 총 SOCAMM 비트 유지/증가**(P10-3 60%제약 + P10-4 조건부 + P10-CALC #3). 원 분석자도 "Not knowable yet"(P10-5).
- **랙당 메모리(Rubin vs Blackwell)**: HBM +53%, LPDDR 축소 후에도 +62% → **세대 전환 자체가 랙당 비트 증가**(P10-6 베이스라인). 축소는 Rubin 내 다운그레이드일 뿐 Blackwell 대비로는 증가.
- **매출 민감도**: 1Q26 +90~95% 가격(P10-7) + SK 매출 +198%·OPM 72%(P10-8) → 가격(P)이 지배 변수, 모듈 용량(Q/system) 반감은 2차. 매출 방향 강한 +.
- **상충 병기**: DRAM TAM — MS $150.3→581.9B(×3.87, P4-1) vs BofA +51%(P10-9). HBM4 점유 — SK 70%/삼성 30%/마이크론 18%는 단위 혼재(D 주의).
- **D 등급/미확정**: SOCAMM 단독 TAM 절대치, GPU/시스템 출하 증가율(실수치 미공개) → 추정 영역.
