# Research Brief — MCP 생태계: 표준화 현황, 보안 리스크, 도입 전략

## Locked inputs
- topic: Model Context Protocol(MCP) 생태계 — 표준화 현황, 보안 리스크, 도입 전략
- language: 한국어
- depth: standard (관점 4 + 회의론자 패스)
- audience: AI 도구 도입을 검토하는 개발팀 리드 (기술 의사결정자, 보안·운영 비용에 민감)
- recency: ON — 2025-01 이후 소스 우선, 모든 주장 날짜 명기. 기준일 2026-06-11
- length: long-form (본문 ≈ 3,000–6,000 단어)

## Expanded keywords
Model Context Protocol, MCP, MCP server, MCP client, MCP registry,
MCP specification (2025-03-26, 2025-06-18 및 이후 버전), streamable HTTP,
MCP OAuth 2.1 authorization, tool poisoning, prompt injection, confused deputy,
MCP supply chain attack, MCP gateway/proxy, MCP marketplace,
OpenAI function calling, OpenAPI tool use, Google A2A (Agent2Agent),
agentic AI integration standard, 모델 컨텍스트 프로토콜, AI 에이전트 표준

## Key questions
1. KQ1 — 2026년 중반 현재 MCP 표준은 얼마나 성숙·안정적인가? 스펙 버전 이력과 거버넌스(누가 결정하나)는?
2. KQ2 — 생태계의 실제 규모와 채택 수준은? (서버 수, 레지스트리, 주요 플랫폼/벤더 채택, 실사용 신호)
3. KQ3 — 핵심 보안 리스크 클래스는 무엇이고, 문서화된 실제 사고/취약점(CVE)이 있는가?
4. KQ4 — 도입 시 보안 리스크를 어떻게 완화하는가? (인증, 게이트웨이, 권한 모델, 운영 체크리스트)
5. KQ5 — MCP vs 대안(직접 API 통합, OpenAPI 기반 tool use, A2A 등): 언제 MCP가 맞는 선택인가?
6. KQ6 — 개발팀 리드 관점: 지금 도입해야 하나, 기다려야 하나? 판단 기준과 관찰 지표는?

## Perspectives
- **P1 standardization** — 표준화·거버넌스: 스펙 버전 이력, 변경 속도, 스튜어드십 구조, 주요 벤더(OpenAI/Google/Microsoft 등) 공식 채택 여부와 시점. (KQ1, KQ2 일부)
- **P2 ecosystem** — 생태계·시장: 서버/클라이언트 생태계 규모, 공식 레지스트리, 마켓플레이스, 성장 지표의 신뢰성(부풀려진 수치 주의), 실사용 사례. (KQ2, KQ5 일부)
- **P3 security** — 보안: 공격 클래스(tool poisoning, prompt injection, confused deputy, rug pull, 공급망), 실제 사고·CVE·연구 결과, 보안 스캐너/가이드라인. (KQ3, KQ4)
- **P4 adoption** — 도입 실무: 엔터프라이즈 도입 패턴, MCP 게이트웨이, OAuth 인증 현실, 운영 비용/실패담, 직접 통합 대비 트레이드오프. (KQ4, KQ5, KQ6)
- **SKEPTIC** — 반대 근거 전담: MCP 회의론, 과장된 채택 수치 보정, "MCP는 불필요한 추상화" 주장, 소스 이해관계 점검. (전 KQ)

## Notes
- 비교표 후보 축: MCP vs 직접 통합 vs OpenAPI tool use vs A2A — 표준화 주체,
  채택 범위, 보안 모델, 구현 비용, 락인 리스크.
- 채택 수치는 출처별 정의가 다름(등록 서버 vs 동작 서버) — 반드시 정의 확인.
