# Council Adjudication — AAOI report

Reviewers: **grok (xAI, 10 findings)** + **codex (OpenAI)** — codex exec repeatedly hung on stdin (exit 144 / empty output) despite arg-mode + `</dev/null`; recorded as attempted-but-failed. grok diversity (xAI) vs Claude-family writer is preserved.

External reviewers had NO access to the evidence ledger; factual disputes treated as leads, verified against ledger / fresh search.

| # | finding (grok) | type/sev | verdict | edit |
|---|---|---|---|---|
| 1 | B.Riley SELL/$15 is stale; upgraded Neutral $54 (2026-02-27) | factual/high | **ACCEPTED — verified** (subagent confirmed: Neutral $54 current, $15 superseded; street low now $57.50) | Replaced all "$15 B.Riley" with "Neutral $54 (상향 from Sell/$15, 2026-02-27)"; rebuilt bear anchor on $54/$57.5 low + Citron $85. Updated S12, table 3, conclusion, insights, summary. |
| 2 | gross-margin vs net-margin apples-to-oranges (AAOI GM 30% vs Eoptolink net 33%) | factual/high | **ACCEPTED** | Removed the direct 30%-vs-33% comparison; reframed to "흑자 경쟁사 대비 적자/저마진" on consistent basis (Eoptolink 순마진은 별도로 '섹터 최고 수익성' 맥락으로만). |
| 3 | "operating leverage absent" overgeneralized for pre-ramp Q1 | logic/high | **ACCEPTED (reframe)** | Softened "영업 레버리지의 부재가 핵심 약점" → "ramp 전 단계이나, +51%에도 마진이 내린 점은 레버리지가 *아직* 안 나타났다는 경계 신호" + ramp 후 확인 조건 명시. |
| 4 | Digicomm transition history (11→34→53%) + ATX exit missing | missing/high | **ACCEPTED (partial)** | Added Digicomm 비중 급등(2023 11.3%→2024 34.1%→2025 53.1%) 한 문장 (ledger S1 confirmed). ATX/채널스터핑은 S32 숏 주장으로 이미 risk에 있음 — 교차참조. |
| 5 | "industry not company" vs "execution is everything" contradiction | logic/high | **ACCEPTED (reconcile)** | Reframed to unified "산업 성장 + 회사 실행 리스크" — 소형 플레이어라도 자기 capacity 실행 리스크를 진다는 점 명시(모순 아님으로 일관화). |
| 6 | "거의 완벽한 실행" overclaim | overclaim/med-high | **ACCEPTED (soften)** | "거의 완벽한 실행"을 구체 조건 세트(가이던스 달성+마진 반등+희석 통제)로 보강. 제목은 수사로 유지하되 본문 단정 완화. |
| 7 | 2017-18 "DNA" overgeneralization (Amazon direct vs MS/Digicomm/warrant now) | overclaim/med | **ACCEPTED (nuance)** | Added 단서: 과거는 Amazon 직접 매출 붕괴, 현재는 구조가 다름(MS 장기관계+유통상+워런트) — "경영진 실행 이력 리스크"로 한정. |
| 8 | OCF/working-capital quality gap stated too confidently | missing/med | **PARTIAL** | 희석조달은 ATM 공시(S7)로 확정 사실 — 유지. 단 .uncertain 콜아웃에 채권/채널재고 품질 미검증 한 줄 추가. |
| 9 | AAOI actual share % is estimate, not fact | missing/med | **ACCEPTED** | "한 자릿수 점유" → "한 자릿수로 *추정*(정확 점유율 미공개)"로 명시. |
| 10 | Amazon warrant used asymmetrically (risk vs opportunity) | logic/med-low | **ACCEPTED** | 기회 항목에 "vesting=희석 트리거이지 실제 수요 확인 아님" 단서 추가. |

## 적용 후 무결성
- 모든 편집은 citation/anchor 보존. [S12] 참고자료 항목도 본문과 동기화(현재 Neutral $54).
- 새 사실(B.Riley $54, 街 저점 $57.5)은 검증 subagent로 확인 — uncited 주장 미도입.
- Phase 5 validator 재실행 예정.
