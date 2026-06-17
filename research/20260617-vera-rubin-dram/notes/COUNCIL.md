# Council Adjudication — codex (1 reviewer)

reviewer: codex exec (read-only, web-search on, ~40 searches). grok/gemini: X 게더 레인은 빈 응답으로 스킵, gemini 미설치 → codex 단독.

| # | 유형/심각도 | 판정 | 조치 |
|---|---|---|---|
| 1 | logic/high — "90% 가격 상승이 용량 반감을 압도" 산수 오류 | **ACCEPT** (실제 오류: 0.5×1.9≈0.95, 약보합) | insight4·§4 재작성: per-rack은 약보합, 메모리사 전체 매출 급증은 광범위 가격 슈퍼사이클(전 제품·YoY)에서 나온다고 분리 |
| 2 | overclaim/high — 동기를 사실로 단정 | **ACCEPT(light)** | 요약 첫 문장 "~조치다"→"~조치로 보는 게 가장 타당하다(공식 확인 없음)" |
| 3 | logic/high — 스펙오해 반박≠급락 과잉 증명 | **ACCEPT(light)** | 결론 급락 답변에 "스펙오해發 낙폭은 과잉 / 밸류·레버리지 조정은 정당 가능" 분리 추가 |
| 4 | factual/med — "최대 54TB" 단정 | **ACCEPT** (256GB SOCAMM2면 72TB+ 가능) | 요약·§1 "최대 54TB"→"CES 레퍼런스 구성 54TB(256GB 모듈이면 더 가능)" |
| 5 | overclaim/med — PCB 물량 증가 무조건화 | **PARTIAL** (이미 "늘 수 있다" 조건부) | §5에 "랙당 모듈 288개 불변→랙 출하 증가 확인 시 성립" 명시 |
| 6 | missing/high — GDDR7/NAND/SSD 누락 | **ACCEPT(scope)** | §1에 "본 보고서는 DRAM(HBM+SOCAMM/LPDDR)에 한정, CPX GDDR7·NAND·SSD는 별도 풀" 명시 |
| 7 | logic/med — 랙 원가 760만→680만 약근거 | **ACCEPT(hedge)** | §8 "한 추정에 따르면 …(BOM 추정 780만~910만 편차)" 로 약화 |
| 8 | overclaim/med — 점유율 분모 혼재·"후순위" 과함 | **PARTIAL** (§6 표에서 이미 a/b/c 분리) | §7에 "마이크론도 Rubin HBM4 양산 중 → 배제 아닌 점유 열위" 추가 |
| 9 | missing/med — 2027~28 과잉공급 반론 약함 | **PARTIAL** (§8 callout에 capex 규율·4배 웨이퍼·CoWoS 이미 있음) | 별도 추가 없이 기존 callout로 충분; SK 2030 부족론은 S37과 정합 |

거부/주의: 리뷰어는 evidence ledger 미열람 → factual은 lead로 취급. #4·#7의 외부 링크(Tom's/BI/Bernstein)는 본 ledger에 없으나 256GB SOCAMM2(S77)·BOM 편차는 상식적으로 타당해 hedge로 반영(새 비인용 수치는 본문에 넣지 않음). 적용 후 validator 재실행.
