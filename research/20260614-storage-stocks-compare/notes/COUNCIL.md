# Council 판정 (Phase 4.5)

리뷰어: grok (xAI) — 완료, 10개 findings. codex (OpenAI) — stdin 행(hang)으로 중단(exit 144). 실효 리뷰어 1.

판정 원칙: logic/overclaim/missing은 본문이 지지하면 수용. factual은 ledger 우선(grok은 ledger 미열람). uncited 주장 도입 금지.

| # | 유형/심각도 | 판정 | 적용 |
|---|---|---|---|
| 1 | overclaim/high — SNDK +251% "거의 전부 ASP" | **부분 수용**. ledger S2-C2 verbatim "주로 GB당 ASP +248%"(tier A, 회사 공시)이 강하게 지지하나, ASP/GB에 고부가 mix가 내재. | 요약·분석에 "고부가 데이터센터 mix 포함" 단서 추가. |
| 2 | overclaim/high — 선행 P/E "정점 신호다" 단정 | **부분 수용**. 인사이트는 판단이 허용되나 단정 톤 완화. 분석부는 이미 조건부("공산이 크다"). | 인사이트 #2 "신호다"→"신호로 읽는 게 합리적" 완화. |
| 3 | missing/high — QLC 잠식 "서서히" 과소 | **부분 수용**. ledger S45-C2는 "gradual, 임박 아님 / HDD 여전히 80%"도 명시 — 양면. 단 breakout 2026·TLC추월 2027 시점 명시 부족. | 리스크·비교에 "2026 breakout / 2027 TLC 추월" 시점 명시, 강도 상향. |
| 4 | logic/high — "이미 정점" vs 유형별 배분 톤 모순 | **수용**. | 결론에서 포지션 sizing 축소 전제를 전면화, 유형 매핑을 "상대·리스크조정" 한정. |
| 5 | overclaim/med-high — "확인됨" 절대화 vs 내부 nuance | **부분 수용**. | 기회 "확인됨"→"하이퍼스케일러 중심 확인" 한정, allocation vs 순수 ASP 구분. |
| 6 | factual/med — Toshiba "듀오폴리" 과장 | **부분 수용**. ledger S18/S41 >95% 3사 지지하나 Toshiba 두 자릿수. | "고용량 니어라인 기준 실질 듀오폴리"로 정교화. |
| 7 | missing/med — hyperscaler 부채 funding 맥락 | **부분 수용**. ledger S52-C2(Amazon FCF 적자·$400B 부채)로 일부 커버. | 리스크 항목에 "부채로 capex 충당" 한 절 추가. |
| 8 | logic/med — 3사 한 표 모순 | **부분 수용**(=#4와 중첩). | 비교 프롤로그에 HDD 내부비교 vs NAND 별개 명시(이미 일부). 경미. |
| 9 | overclaim/low-med 요검증 — 7.4x 단정 | **부분 수용**. ledger SK-1 verbatim "+742.89%", SK-2 aggregator 불일치 플래그. | "일부 데이터 기준" 헤지 추가. |
| 10 | (grok 9개 본문 + 종합) | — | — |

uncited 주장 도입 없음. 모두 완화·정밀화·균형 보정. 적용 후 validator 재실행.
