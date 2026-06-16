# Council 판정 (Phase 4.5)

리뷰어: grok(xAI) 완료, 9개 findings. codex(OpenAI) stdin 행으로 중단(exit 144). 실효 리뷰어 1.
원칙: logic/overclaim/missing은 본문 지지 시 수용; factual은 ledger 우선; uncited 주장 도입 금지.

| # | 유형/심각도 | 판정 | 적용 |
|---|---|---|---|
| 1 | overclaim/high — "자율 LLM 증거 없다/대부분 손실"을 과잉 일반화, "가장 잘 검증된 사실" 격상 | **수용**. ledger S1 scope·S2 CoI·S6 단기콘테스트가 범위 한정 지지. | 요약/인사이트에 "솔라나 1세대 코호트+공개 모델 단기 테스트" 범위 명시, "가장 잘 검증된" 약화. |
| 2 | missing/high — 한국 섹션: 국내 거래소 티어(a) 접근 가능·트래블룰 VASP 대상·집행 비대칭 누락 | **수용**(균형 핵심). ledger S46(VASP 대상)·S47(국내 거래소 정상)·비교표(국내 가능) 지지. | 인사이트 #6·analysis-6에 티어(a) 국내 정식 접근 가능 + 제한은 티어(c/d) 해외 자율 서비스에 한정 명시. |
| 3 | overclaim/med-high — "가장 큰 공격면" 전체 생태계로 읽힘 | **수용**. ledger S16(전체 탈취는 거래소/브릿지 압도)·S14/S15(에이전트 지갑 한정). | 인사이트 #4·analysis-5에 "에이전트가 키 보유하는 커스터디 모델에서" 범위 한정. |
| 4 | factual+overclaim/med — 피크 시총 "섹터" 표현, 정의·출처 뒤에만 | **부분 수용**. ledger S4(특정 바스켓)·S3(정의 불일치). | 요약 피크 수치에 "특정 AI 에이전트 토큰 바스켓 기준" 간단 단서. |
| 5 | logic/med — "더 똑똑한 LLM이 더 잘 거래를 부정" 과강 | **수용**. ledger S9 "LLM 교체 시 modest 변동"(0 아님). | 인사이트 #3·analysis-3 "모델 크기가 성과 보장 안 함, 아키텍처 지배적"으로 조정. |
| 6 | missing/med — 생존 사례 narrow/structural automation임 반복 명시 | **수용**. ledger S32(라우터)·S33(마켓메이킹, LLM 아님). | 인사이트 #5·analysis-2에 "LLM discretionary 아닌 좁은 구조적 자동화" 명시. |
| 7 | missing/med — 뒤집을 증거 + 그 증거 만드는 인프라 병렬 | **부분 수용**. ledger S27/S15(TEE·정책엔진·5계층). | 결론 "지켜볼 것"에 완화 인프라가 감사가능 트랙레코드 생산 메커니즘이라는 절 추가. |
| 8 | factual/med-low — Alpha Arena "1등 +22.3%" 변동성 | **부분 수용**. ledger S6-C1(최종)·C2(DeepSeek 중간 +125%). | "최종 기준" 명시. |
| 9 | logic/med-low — 85%→20%·84% 출처/한정 | **부분 수용**. ledger S30-C2가 정확히 그 수치(이미 인용). | "일반 에이전트 연구 기준" 한정 추가. |

uncited 주장 도입 없음. 모두 범위 한정·균형 보정. 적용 후 validator 재실행.
