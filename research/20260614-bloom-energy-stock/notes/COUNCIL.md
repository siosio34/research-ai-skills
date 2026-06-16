# Council 판정 (Phase 4.5) — Bloom Energy

리뷰어: grok(xAI) 완료, 10개 findings. codex stdin 행으로 중단(이번엔 미실행). 실효 1.
원칙: logic/overclaim/missing은 본문 지지 시 수용; factual은 ledger 우선; uncited 주장 도입 금지.

| # | 유형/심각도 | 판정 | 적용 |
|---|---|---|---|
| 1 | missing/high — Q1 2026 related-party 매출 ~$373M(~50%) 누락 | **검증 후 반영**. ledger에 없음(load-bearing) → 별도 verifier(V4) 가동. 확인 시 흑자 質 캐비엇 추가, 미확인 시 hedged 캐비엇. | analysis-2에 related-party/JV 매출 비중 캐비엇(검증 결과 반영). |
| 2 | overclaim+logic/high — AEP/Crusoe "중단" 직격 과대 | **수용**. ledger S10-C3(Black Hills 반박)이 지지. | 요약·인사이트#3 "중단"→"Crusoe 배제/활동 중단", 반박 동등 비중. |
| 3 | overclaim/high — GF Value 1/10을 강한 결론 근거로 | **수용**. 모델이 AI inflection 미반영 한계 명시. | 요약·인사이트#6·analysis-6에 "기존 정량모델은 inflection 미반영 — 성장오류 증거 아닌 모델지연" 캐비엇. |
| 4 | missing/med-high — 백로그↔Q1매출 브릿지(제품 vs 서비스) | **부분 수용**(=#1과 중첩). ledger S2(Q1 product +208%). | analysis-2/3에 Q1 성장은 제품 주도 명시. |
| 5 | logic/med — SK 매각 "정보적 신호" 과해석 | **수용**. ledger S26(매각=재무구조 개선, 시점 7월). | analysis-7·인사이트#7에 매각 시점 맥락(당시 적자·딜 미확정) 추가, 해석 약화. |
| 6 | factual/med — 전환사채 $2.2B→$2.5B | **부분 수용**. ledger S16(+$300M 옵션). 완전행사 미확인. | "$2.2B(옵션 포함 시 최대 $2.5B)"로 정밀화. |
| 7 | missing/med — GW급 on-site NG 인허가/커뮤니티 리스크 | **수용**. ledger S24-C2(CAA NSR 병목). | 리스크 not-green 항목에 대형 on-site NG 공기질 인허가 추가. |
| 8 | logic/med — 해자 "time-limited" 과단정(병행주문) | **수용**. ledger S17/S18. | 인사이트#4·analysis-4에 "behind-the-meter 고가용성 수요는 2029 이후도 지속 가능; Doosan 50MW «Bloom GW급" 단서. |
| 9 | overclaim/low-med — P/S 30x 계산기준 | **부분 수용**. ledger S4(TTM 기준 30.2x). | "TTM 기준" 명시. |
| 10 | missing/low — CEO "무희석" 출처 | **부분 수용**. ledger S16(ad-hoc 2026, 모호). | "추가 희석 배제 공언" 톤 유지하되 표현 완화. |

uncited 주장 도입 없음(#1은 verifier로 확정). 적용 후 validator 재실행.
