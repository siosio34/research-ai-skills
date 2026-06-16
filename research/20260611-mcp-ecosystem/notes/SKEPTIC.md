# SKEPTIC notes — 반대 근거·COI 감사·스트레스 테스트

기준일 2026-06-11. 증거 ID는 evidence/SKEPTIC.md (SK-*) 및 기존 P1~P4 ledger 참조.

## 1. 4개 관점이 놓쳤거나 약하게 다룬 카운터 주장

### 1.1 "MCP는 불필요한 추상화 / API 래퍼" 진영 — 실재하며 고참여
- HN 고참여 스레드(295pt/205댓글, 2026-03)의 3축 비판: 컨텍스트 비대, "re-invented SOAP, badly", 사후 땜질 OAuth [SK-1 C1]. Eric Holmes "MCP is dead. Long live the CLI"가 HN 1위, Pieter Levels의 공개 조롱 등 인플루언서 발언 반복 [SK-1 notes].
- **Thoughtworks Tech Radar가 가장 무거운 비-벤더 회의 신호**: 2025-11 "Naive API-to-MCP conversion" Hold → 2026-04 Vol 34에서 아예 "MCP by default"를 주의 권고 — "잘 설계된 CLI + 구조화 JSON으로 충분한지 먼저 평가하라" [SK-5 C1, C2]. P4의 비교표와 방향은 같지만, P4는 이 항목을 인용하지 않았음 → 보고서 KQ5/KQ6에 추가 권장.
- 단 반-MCP 진영 내부에서도 엔터프라이즈 거버넌스 영역의 유효성은 인정 [SK-1 C2][SK-2 C3][SK-3 C3] — "전면 사망" 주장의 실증(기업 실명 이탈 목록)은 Perplexity 1건 외 부재 [SK-2 C2].

### 1.2 "Skills/코드 실행이 MCP를 대체" 서사
- 2025-11~2026 상반기의 지배적 프레임 전환은 사실: CLI+Skills가 로컬/개인 에이전트 기본값화 [SK-1][SK-3]. Anthropic 자신의 "code execution with MCP"(98.7% 절감) 포스트가 "Anthropic도 MCP 비효율을 자인했다"는 논거로 역활용되는 중 — 단 원문 논지는 "코드 모드가 MCP를 대체가 아니라 효율화" [P4-3 교차].
- 종합 판정: **대체가 아니라 층위 분화** — 로컬·개인은 CLI/Skills, 조직 거버넌스는 MCP+게이트웨이. P4 노트의 기존 해석과 일치하며, 회의론 소스들도 동일 결론에 수렴 [SK-2][SK-3][SK-5].

### 1.3 OpenAI 분기(Apps SDK) 우려 — 대체로 기각, 부분 잔존
- Apps SDK는 포크가 아니라 2025-11 SEP-1865(MCP Apps)로 병합됨; OpenAI 공식 문서가 표준 우선을 권고 [SK-11 C1].
- 그러나 커머스·CSP·위젯 상태는 ChatGPT 전용 확장 필요 — 개발자들이 완전 이전 불가 보고. 2026-07-28의 Extensions 프레임워크는 벤더 방언의 합법화 통로가 될 수 있음 → 락인 리스크로 보고서에 명기 [SK-11 C2].

### 1.4 엔터프라이즈 이탈 사례 — 실재 1건 + 루머 1건 반증
- Perplexity: 발언 실재(다출처 보도)로 격상하되 "internally" 한정·1차 트랜스크립트 미확보·72% 수치는 자체 측정의 2차 인용 [SK-4]. "보도에 따르면" 한정 유지.
- "Google이 MCP를 버렸다" 루머는 **반증** — Gemini CLI 종료는 Antigravity 플랫폼 교체이며 Workspace/Cloud MCP 지원 지속 [SK-10 C1].

## 2. COI(이해관계) 감사 — 어떤 핵심 주장이 벤더 자가보고에만 기대는가

| 주장 | 출처 | COI | 판정 |
|---|---|---|---|
| "41–45% 프로덕션 채택" | Stacklok 서베이 단독 [P2-10] | MCP 보안 플랫폼 판매사, n=100, 추출방법 미공개; "최대 blocker=보안" 결론도 자사 제품 논리와 일치(이중 COI) | 독립 재현 0건 [SK-12 C1, C2] — '존재 B/일반화 C~D'로 강등, 한정사 필수 |
| "10,000+ active servers, 97M+/월 다운로드" | Anthropic 자가보고 [P1-6, P2-3] | 'active' 방법론 미공개 | P2가 레지스트리·npm 직접 실측으로 보완한 것은 모범적 — 보고서는 실측치 우선, Anthropic 수치는 "벤더 발표"로만 |
| "게이트웨이는 필수 계층" | Kong/Cloudflare/Solo.io/Portkey [P4-1, 9, 13] | 전원 게이트웨이 판매사; 토큰 절감 94% 등은 자체 시나리오 | 방향성은 NSA 권고[SK-9 C2]와 Thoughtworks의 거버넌스 가치 인정[SK-5 C2]이 독립 보강 — 단 "필수" 표현은 벤더 프레임, "조직 배포 시 사실상 표준 패턴" 정도로 완화 |
| 보안 사고의 규모·심각성 프레임 | Koi(postmark), Knostic(1,862대), OX("mother of all"), Invariant(mcp-scan), AuthZed(타임라인) — 전원 보안 제품 판매사 | 발견 자체는 실재하나 규모 추정·프레이밍에 인센티브 | NSA CSI(2026-05)가 비상업 독립 확인 제공 [SK-9] — "벤더 마케팅일 뿐" 반론도 기각됨. OX의 "MCP 설계 결함" 프레임은 당사자들이 "expected behavior"로 부인 [SK-6 C3] |
| "95% 서버는 쓰레기" 등 품질 혹평 | StackOne CTO [SK-8] | 큐레이션된 MCP 인프라 판매 — DIY 폄하 인센티브 | 단 P2-11 독립 감사(52% dead/17% production-reasonable)와 방향 일치 — 3중 확인으로 채택 가능 |
| 반-MCP 콘텐츠 자체의 COI | Milvus 블로그=P4-5와 동일 저자(Cheney Zhang) [SK-3] | 1인이 다채널 유통 — 소스 수 부풀림 위험 | P4-5와 SK-3을 별개 출처로 세지 말 것 |
| digitalapplied 등 애그리게이터 수치 | "전환율 38% vs 22%", "프로덕션 서버 1,300대" [SK-12 C3] | 출처 불명·상호 재인용 SEO 생태계 | 인용 금지 |

## 3. 스트레스 테스트 판정

1. **"41–45% 프로덕션 채택" → WEAKENED(약화)**. 수치의 존재와 출처 표기는 정확하나, 모든 재인용이 Stacklok 단일 서베이로 회귀하고 독립 유사 조사 부재 [SK-12]. 보고서 서술: "한 보안 벤더의 n=100 서베이에서는 41%(소프트웨어 코호트 45%)" — 업계 사실로 승격 금지.
2. **"2026-07-28 stateless 최종 스펙" → CONFIRMED(확인)**. 공식 블로그(RC 확정 2026-05-21, 최종 2026-07-28) + 독립 2차 보도 다수로 교차 확인. 캐비앗 2개: (a) 아직 RC — 7월 말 전 발행 보고서는 "RC 기준" 명시(P1과 동일 결론), (b) 공식 표현은 "no feature is removed; three deprecated with replacements" — "Roots/Sampling/Logging 제거"가 아니라 "폐기 예고(12개월 수명주기)"로 정확히 쓸 것.
3. **"보안 사고는 대부분 lab demo" → CONFIRMED with nuance(확인+보강)**. 제3자 타임라인이 13건 중 in-the-wild를 3건(postmark, 가짜 Oura/StealC, **Smithery 공급망 침해 2025-10**)으로 분류 [SK-7 C1] — P3의 구분을 독립 재확인. 단 (a) Smithery 침해가 P3 노트에 누락 — 추가 필요, (b) 야생 사례가 0이 아니라 '적지만 증가 중'(분기 1~2건 페이스) [SK-7 C2], (c) NSA까지 전용 지침을 낸 만큼 "데모뿐이니 안전" 결론은 불가 [SK-9].
4. (보너스) **Perplexity 이탈 → CONFIRMED as event / WEAKENED as narrative**. 발언은 다출처로 실재 추정, 그러나 "internally" 한정이며 업계 이탈 추세의 증거로는 부족 [SK-3 C2][SK-4].

## 4. 관점 간 모순·정합성 점검

1. **P2 SDK 다운로드 폭증(6개월 4.5배, 월 4.37억) vs P4 이탈 서사**: 양립 가능하나, CI/봇 트래픽 포함 다운로드의 4.5배 성장은 유기적 사용자 성장으로 해석 불가 — 보고서에서 "추세 신호 이상으로 쓰지 말 것"을 P2보다 강하게 한정 권고.
2. **P3 Knostic "무인증 노출 1,862대"(2025-07) vs Trend Micro "492대"(이후 보도)** [SK-7 notes]: 시점·스캔 방법론 상이 — 둘을 같은 지표로 병기하거나 최신치인 양 1,862를 현재형으로 쓰면 안 됨.
3. **P3-12(OX) 서술 보완 필요**: P3는 마케팅 톤을 지적했으나, Anthropic 등 당사자들이 해당 발견을 "expected behavior"로 공식 기각한 사실 [SK-6 C3]은 미기재 — "MCP 설계 결함"이 아니라 "임베딩 앱들의 입력 검증 부재"로 재서술해야 정확.
4. **P1 "변화 관리 제도화" vs P4 "연 1–2회 마이그레이션 비용"**: 모순 아닌 동전의 양면 — 보고서에서 명시적으로 연결 권장.
5. **P2-10 reliability B vs 본 감사**: 일반화 가능성 기준 C~D로 강등 권고 [SK-12] — 채택률 헤드라인 수치로 쓰려면 충돌 콜아웃 필요.
6. **용어**: "removed vs deprecated"(상기 3.2), "steering committee vs Steering Group"(P1 기지적) — 최종 보고서에서 통일.

## 5. 보고서 반영 권고 (요약)

- KQ6 판단 프레임에 Thoughtworks "MCP by default 금지, 거버넌스 요건일 때 채택" [SK-5]을 비-벤더 기준선으로 추가.
- 채택률·게이트웨이 필수론·보안 규모 수치는 전부 COI 한정사와 함께만 인용 (위 §2 표).
- "MCP 사망" 담론은 '로컬 개인 용도의 후퇴 + 조직 거버넌스 용도의 존속'으로 정리하면 회의론·옹호론 양 진영 소스가 모두 지지 — 보고서의 균형 잡힌 결론으로 안전.
- 신규 편입: NSA CSI [SK-9](A급, 보안 절 권위 보강), Smithery 공급망 침해 [SK-7](P3 사고 목록 보완), OpenAI 부분 락인 [SK-11](KQ5 락인 리스크).
