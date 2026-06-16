# Council Review — Adjudication (Phase 4.5)

기준일 2026-06-13 KST. 리뷰어: **codex** (OpenAI, ChatGPT 로그인) + **grok** (xAI). gemini 부재(스킵). 각 리뷰어는 evidence ledger를 보지 못함 — 외부 기억 기반. 판정 원칙: logic/overclaim/missing은 본문이 뒷받침하면 수용, factual은 leads-not-verdicts로 ledger(verbatim·tier) 우선, 2인 독립 제기는 우선순위. 리뷰어도 환각함 — uncited claim 도입 금지.

전문: `notes/COUNCIL-codex.md`, `notes/COUNCIL-grok.md`.

## 두 리뷰어 수렴 지점 (가장 신뢰)
1. **수익 결론의 자산군 전이** (grok#1·#5, codex#1): "근거 없음"의 핵심 부정 근거(DeepFund=펀드, 20년 재평가=주식)가 크립토가 아님 + 크립토 라이브는 단기·소액. → **수용**: 결론을 "크립토에서 장기·실자금·독립감사 근거 부재"로 좁히고 출처의 자산군을 명시. (요약·본문은 이미 isolated live win을 인정 — 표현만 정밀화)
2. **$1.4–1.6B 봇 SaaS 시장 과확정** (grok#3, codex#7): 보고서 스스로 C등급·편차 수십 배라 해놓고 "매출 경제권"으로 확정. → **수용**: "시장조사 추정·편차 큼"으로 격하, "경제권"→"시장", 자가보고 명시(요약·표·결론 3곳).

## 수용 (단건)
- codex#8 [logic] 투자일임 자기모순: 본문은 "순수 코인 일임 규제공백·유추"라 해놓고 요약·인사이트·결론 one-liner는 확정형 → **수용**: 고altitude 문장을 본문 hedge에 맞춰 "소지/유추"로 정렬.
- codex#9 [overclaim] 메모리 오염 "더 치명적 입증" → 본문 callout은 이미 "PoC, 실손실 아님" → **수용**: 인사이트도 "별도 고위험 공격면, 학술 PoC"로 격하.
- codex#5 [factual·요검증] 국내 첫 징역형: 단일 B소스(서울신문)뿐 → **부분 수용**: 주장 유지하되 "보도 기준·판결원문 추가확인 필요" 명시(본문·인사이트).
- codex#6 [logic] Alpha Arena "분산을 보고 있다" = 해석 과잉 → **수용**: "소표본·고변동에서 실력과 운 분리 불가"로 정정(본문·인사이트).
- codex#10 [factual] Two Sigma를 AI-문서화 집행 사례로 오인 → **수용**: 모호한 "(Two Sigma 집행)" 특정 삭제, 일반 진술 유지(uncited 추가 없이 overclaim 제거).
- codex#2 [missing] 토큰 vs 봇 2분법이 중간 DeFAI층 흐림 → **부분 수용**: 요약에 온체인 DeFAI(약 $764M = 7.6억 달러, S38) 중간층 한 줄 추가. **신규 미인용 논문(2605.29174) 및 holder-PnL 수치는 거부**(ledger 부재).
- grok#6 [overclaim] 국내 주식 사례→크립토 일반화 → **부분 수용**: 인사이트6에 "러그풀·MEV 위장 등 크립토 고유 사기 벡터 별도 존재(S24)" 단서 추가.

## 거부
- **grok#2 [factual/high] "DeepFund(S14) 별도 논문 아님"**: **거부 — 리뷰어 환각/혼동**. arXiv 2505.11065 = "Time Travel is Cheating: Going Live with DeepFund..."(실재, 라이브 검증). grok은 이를 Agent Market Arena(S16, 2510.11695) 내부 에이전트 'DeepFundAgent'와 혼동. ledger S14는 verbatim NET-LOSS 인용 보유. 라이브 curl로 논문 제목 확인.
- **codex#4·grok#4 [factual] 모스부호 사고 강등/삭제**: **거부**. S18은 SlowMist(정상급 크립토 보안기업) + Giskard 사후분석 출처, A-, verifier가 "80~88% 반환" 교정 완료. 리뷰어 공개검색 한계일 뿐. 본문 callout이 이미 탈취/실손실 구분.
- **codex#3 [missing] holder PnL/treasury AUM 축 추가**: **거부**(uncited 신규 논문 의존). 단 토큰 시총↔실가치 괴리는 이미 보고서 핵심 논지(S41·S45·S47).
- **codex#8 보조 / grok#7 "자기자금=안전지대"**: 본문이 이미 "누구든지 시세조종 처벌"(2026 징역)로 균형 — 추가 편집 불요.

## 적용 편집 (총 12건, report.html)
요약 시장프레임(S38 추가)·요약 수익결론·요약 규제 / 인사이트3·4·5·6 / 규제 본문(징역 hedge·Two Sigma) / 비교표·결론 Q&A 2건 / 성과본문(Alpha Arena 해석). 모두 prose-only, 인용·수치·앵커 불변(신규 인용은 기존 ledger S24·S38만). 변경 후 validator 재실행 + 인용-충실성 재점검.

## 방법론 반영
methodology footer에 `council: codex+grok (gemini 없음) — 12건 반영, DeepFund 존재·모스부호 사고 강등 거부` 명시.
