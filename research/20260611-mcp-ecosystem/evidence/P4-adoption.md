# Evidence Ledger — P4 adoption (엔터프라이즈 도입 실무)

## [P4-1] Cloudflare — Scaling MCP adoption: reference architecture for enterprise MCP
- url: https://blog.cloudflare.com/enterprise-mcp/
- type: vendor
- published: 2026-04-14
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 대형 벤더 공식 엔지니어링 블로그, 자사 내부 배포 경험 1차 서술 — 단 자사 제품(Workers, Access, Portals) 홍보 이해관계 있음. 성능 수치는 자기보고
- claims:
  - C1: Cloudflare 내부 표준은 로컬 stdio가 아닌 원격(remote) MCP 서버 + 중앙 거버넌스 모노레포 패턴 — default-deny write 권한, 감사 로깅, CI/CD·시크릿 관리를 템플릿으로 자동 상속 (2026-04).
  - C2: MCP Server Portals가 단일 URL 뒤에 승인된 서버들을 모아 중앙 검색·로깅·정책·DLP를 제공.
  - C3: "Code Mode"는 여러 서버의 툴 정의를 포털 툴 2개(search/execute)로 축약 — 내부 서버 4개·52개 툴(9,400 토큰)이 약 600 토큰으로, 테스트 시나리오에서 토큰 94% 감소 주장.
  - C4: 인증은 Cloudflare Access를 OAuth 공급자로 사용해 SSO·MFA·디바이스 인증서 등 컨텍스트 검증; Gateway로 비인가(shadow) MCP 트래픽 탐지(호스트명 패턴·JSON-RPC 본문 검사).
- notes: 토큰 절감 수치는 벤더 자체 시나리오 — 존재 자체는 B, 수치의 일반화 가능성은 D급으로 취급

## [P4-2] Solo.io — MCP Authorization is a Non-Starter for Enterprise
- url: https://www.solo.io/blog/mcp-authorization-is-a-non-starter-for-enterprise
- type: vendor
- published: 2025-08-14
- accessed: 2026-06-11
- reliability: B
- why-this-tier: Christian Posta·Louis Ryan(서비스메시/API 게이트웨이 분야 저명 엔지니어) 명의 벤더 블로그 — 전문성 높으나 자사 게이트웨이 제품 이해관계 있음
- claims:
  - C1: 2025-06-18 MCP 인가 스펙은 "널리 쓰이지 않고, IdP들이 일관되게 구현하지 않았으며, 엔터프라이즈에 자리가 없는" OAuth RFC들에 의존한다고 비판 (verbatim: "not widely used, not implemented consistently among established identity providers").
  - C2: 익명 Dynamic Client Registration(DCR) 요구는 엔터프라이즈 보안 관행과 정면 충돌 — "enterprises don't allow anonymous DCR, they want to know exactly who/what's connecting to their MCP servers".
  - C3: 스펙은 공개 SaaS 시나리오용으로 설계됨; 엔터프라이즈는 이미 Entra/Okta 등 중앙 IdP·SSO·사전 등록 클라이언트를 보유 — 권장 대안은 기존 SSO + JWT + OPA류 중앙 정책 엔진의 "identity first" 접근.
- contradicts: P4-12 C1 (2025-11-25 스펙이 이 비판의 상당 부분을 CIMD·엔터프라이즈 인가로 해소 — 시점 차이로 양립 가능)
- notes: 2025-08 시점 비판 — 이후 스펙 개정으로 일부 해소됨을 날짜와 함께 병기할 것

## [P4-3] Anthropic Engineering — Code execution with MCP
- url: https://www.anthropic.com/engineering/code-execution-with-mcp
- type: vendor
- published: 2025-11-04
- accessed: 2026-06-11
- reliability: B
- why-this-tier: MCP를 만든 당사자의 공식 엔지니어링 블로그 — 프로토콜 한계를 스스로 인정한 1차 자료. 수치는 자체 예시 기반
- claims:
  - C1: 직접 MCP 툴 호출의 2대 비효율 — (a) 툴 정의가 컨텍스트 창을 잠식, (b) 중간 결과가 모델을 여러 번 통과(2시간 회의록 예시에서 약 5만 토큰 추가 소모).
  - C2: 툴을 코드 API(파일시스템 구조)로 제시하고 에이전트가 TypeScript로 오케스트레이션하면 Google Drive→Salesforce 워크플로가 약 150,000 → 2,000 토큰 (98.7% 감소).
  - C3: 단 코드 실행은 자체 복잡성 도입 — 샌드박싱·리소스 제한·모니터링이 필요한 보안 실행 환경 요구 (verbatim: "Code execution introduces its own complexity").
- notes: MCP 스튜어드가 직접 "툴 정의 비대화"를 인정한 점이 핵심 — 안티-MCP 진영 주장의 교차 검증 자료

## [P4-4] Hacker News 스레드 — "MCP is dead; long live MCP" (chrlschn.dev 글 토론)
- url: https://news.ycombinator.com/item?id=47380270
- type: forum
- published: 2026-03 (게시 약 87일 전 기준 추정)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 실무자 토론 — 익명·검증 불가 일화지만 프로덕션 경험의 생생한 신호
- claims:
  - C1: 찬성 측 — 원격 HTTP MCP는 조직 차원 표준화(여러 에이전트 런타임에 동일 툴 노출), 자격증명을 서버가 보관(에이전트가 API 키를 못 봄), 중앙 텔레메트리에 가치.
  - C2: 반대 측 — MCP는 전체 툴 스키마를 선로딩해 컨텍스트 낭비, CLI는 점진적 로딩 (verbatim: "MCP loads all tools immediately. CLI does not because it's not auto exposed to the agent" — jswny).
  - C3: 스레드 합의 경향 — 팀/엔터프라이즈 표준화에는 MCP, 개인·개발환경에는 CLI가 적합.
- notes: 단일 스레드의 '합의'는 표본 편향 가능 — 방향성 신호로만 사용

## [P4-5] Cheney Zhang — "MCP Is Being Abandoned: How Fast Can a 'Standard' Die?"
- url: https://zc277584121.github.io/ai-coding/2026/03/26/mcp-abandoned-skills-as-better-agent-tool-interface.html
- type: blog
- published: 2026-03-26
- accessed: 2026-06-11
- reliability: C
- why-this-tier: MCP 구현 경험이 있는 개인 개발자 블로그 — 제목부터 명확한 반-MCP 스탠스, 2차 인용 다수
- claims:
  - C1: Perplexity CTO Denis Yarats가 2026-03 중순 Ask 2026 컨퍼런스에서 사내 MCP를 버리고 REST API·CLI로 회귀한다고 발표 (2차 인용 — 원발언 직접 확인 못함).
  - C2: YC CEO Garry Tan이 SNS에서 "MCP sucks honestly… eats too much context window, authentication is broken"이라 비판, 30분 만에 CLI 래퍼로 대체했다고 주장.
  - C3: 비판 3축 — 컨텍스트 잠식(~72% 소모 사례), 평면적 툴 구조(서브커맨드·SOP 부재 → Skills 대비 열세), 프로세스 격리(서버가 바깥 에이전트의 LLM을 활용 못함).
  - C4: 저자 스스로도 인정하는 반론 — 엔터프라이즈 HTTP 배포의 통합 권한 관리·중앙 OAuth·표준 텔레메트리에서는 MCP 가치 유지; 생태계 규모(활성 서버 1만+, SDK 월 9,700만 다운로드)도 인정.
- contradicts: P4-7 C2, P4-9 C3 (생태계·게이트웨이 성장 서사와 충돌 — '죽었다' vs '용도 재정렬')
- notes: Perplexity·Garry Tan 발언은 이 글 경유 2차 인용 — 보고서에서는 "보도된 바에 따르면"으로 한정할 것

## [P4-6] MCP 공식 블로그 — Exploring the Future of MCP Transports
- url: https://blog.modelcontextprotocol.io/posts/2025-12-19-mcp-transport-future/
- type: docs
- published: 2025-12-19
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 프로토콜 스튜어드의 공식 블로그 — 로드맵·설계 의도의 1차 자료
- claims:
  - C1: 공식 트랜스포트는 stdio(로컬)와 Streamable HTTP(원격) 2종 유지 — 추가 폐기 없음 (2025-12).
  - C2: 프로토콜을 상태풀→무상태로 전환 추진 — 현행 구조에서는 "로드밸런서·API 게이트웨이가 표준 HTTP 패턴 대신 전체 JSON-RPC 페이로드를 파싱해야 라우팅 가능"하고 sticky session이 오토스케일링을 방해한다고 스스로 인정.
  - C3: 세션을 트랜스포트 계층에서 데이터 모델 계층으로 이동(HTTP 쿠키 유사), Server Cards로 연결 전 기능 검색, 라우팅 정보의 HTTP 헤더화 계획 — SEP 목표 2026 Q1, 차기 릴리스 잠정 2026-06.
- notes: 엔터프라이즈 배포 마찰을 공식 인정한 문서 — P4-8과 연결

## [P4-7] Linux Foundation — A2A Protocol 1주년 보도자료
- url: https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year
- type: news (재단 보도자료)
- published: 2026-04-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 재단 공식 발표 — 1차이지만 홍보 목적, "지지 조직" 수치의 정의가 느슨함
- claims:
  - C1: A2A 1주년 시점 지지 조직 150+ (전년 50+에서 증가), 코어 저장소 GitHub 스타 22,000+; AWS·Cisco·Google·IBM·Microsoft·Salesforce·SAP·ServiceNow 명시.
  - C2: A2A와 MCP는 경쟁이 아닌 보완 관계 — A2A는 "조직 경계를 넘는 에이전트 간 통신·조정", MCP는 "에이전트와 내부 툴·데이터 연결"을 담당한다고 공식 규정.
  - C3: 공급망·금융·보험·IT운영 분야 프로덕션 사용 주장 (구체 사례명 제한적).
- notes: "supporting organizations"는 등록 서버처럼 부풀려지기 쉬운 지표 — SKEPTIC 패스에서 점검 필요

## [P4-8] MCP 공식 블로그 — The 2026-07-28 Specification Release Candidate
- url: https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/
- type: docs
- published: 2026-05-21
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 스펙 변경의 공식 1차 발표
- claims:
  - C1: 출시 이래 최대 개정 — 프로토콜 수준 세션 제거(initialize 핸드셰이크·Mcp-Session-Id 폐지), 메타데이터를 매 요청 `_meta`로 전송하는 완전 무상태 구조 (RC 발표 2026-05-21, 컷오버 2026-07-28).
  - C2: 핵심 프리미티브 3종 폐기 예고 — Roots(툴 파라미터로 대체), Sampling(LLM 공급자 API 직접 사용으로 대체), Logging(stderr/OpenTelemetry로) — 최소 2027-05까지는 동작 유지.
  - C3: 2025-11-25의 실험적 Tasks API도 전면 재설계 — 채택 후 1버전 만에 마이그레이션 필요.
  - C4: 무상태화의 명분 — 게이트웨이 계층에서 "sticky sessions, shared session store, deep packet inspection" 제거, 일반 HTTP 인프라 배포 가능.
- notes: 2024-11→2025-03→2025-06→2025-11→2026-07 RC — 약 18개월간 5개 버전. '버전 churn' 주장의 1차 근거

## [P4-9] Zuplo — What the Best MCP Gateways Do in 2026
- url: https://zuplo.com/blog/what-the-best-mcp-gateways-do-in-2026
- type: vendor
- published: 2026-06-05
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 게이트웨이 벤더 블로그 — 시장 조망은 유용하나 자사 카테고리를 정당화할 유인
- claims:
  - C1: 2026년 MCP 게이트웨이 필수 역량 10종 — 자격증명 브로커링(사용자 토큰 비노출), 서버 단위가 아닌 기능(capability) 단위 접근제어, 양방향 트래픽 스캐닝(프롬프트 인젝션·유출), 감사 로깅, IdP/SCIM 연동, GitOps 등.
  - C2: 시장 참가자 — Kong, Cloudflare, Microsoft, AWS Bedrock AgentCore, Lunar.dev, IBM ContextForge, MCPJungle, MintMCP, Docker, Zuplo; Portkey는 2026-04-30 Palo Alto Networks에 인수.
  - C3: 2026년 성장 축은 "API를 MCP로 노출"보다 "직원들의 MCP 서버 접근 통제(거버넌스)" 용도라고 주장.
- notes: Portkey 인수는 별도 교차 확인 권장

## [P4-10] StackOne — MCP vs API: When to Use Each
- url: https://www.stackone.com/blog/mcp-vs-api/
- type: vendor
- published: 2026-03-30
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 자사 MCP 게이트웨이 제품 홍보가 글의 골격 — 판단 프레임은 유용하나 수치는 자사 사례
- claims:
  - C1: 판단 휴리스틱 — 단일 공급자·결정적 워크플로/대량 배치 동기화 → 직접 API; 툴 검색이 필요한 에이전트·다중 공급자·대화형 어시스턴트 → MCP.
  - C2: 툴 정의 1개당 550–1,400 토큰; 916개 툴 무필터 로딩 시 약 138,000 토큰; MCP 서버 3개·40툴 ≈ 55,000 토큰 (자사 측정).
  - C3: 단일 Jira/GitHub 워크플로에서 원시 JSON 응답만 ~14,000 토큰 — 응답 비대화도 비용 요인.
- notes: 자사 솔루션(search/execute 패턴, 138k→300토큰) 홍보 수치는 D급 취급

## [P4-11] Lunar.dev — MCP Tool Overload and How to Solve It
- url: https://www.lunar.dev/post/why-is-there-mcp-tool-overload-and-how-to-solve-it-for-your-ai-agents
- type: vendor
- published: 2026-05 (페이지 날짜 표기 불명확)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: MCPX 게이트웨이 벤더의 문제-해결 서사형 글 — 단 수치·플랫폼 한도는 구체적
- claims:
  - C1: 실배포에서 툴 메타데이터만 30,000–60,000 토큰 소모 — 200k 컨텍스트의 25–30% 잠식 사례.
  - C2: 클라이언트별 툴 수 상한 — Cursor 80개, OpenAI 128개, Claude 120개 (2026 상반기 기준 주장).
  - C3: 툴 설명이 지배하는 응답은 비용 2–3배 주장; 해법으로 워크플로별 Tool Groups(서버 횡단 묶음) 제시.
- notes: 플랫폼 한도 수치는 변동 잦음 — stale 가능성, 인용 시 날짜 한정 필수

## [P4-12] Aaron Parecki — Client Registration and Enterprise Management in the November 2025 MCP Authorization Spec
- url: https://aaronparecki.com/2025/11/25/1/mcp-authorization-spec-update
- type: blog (전문가)
- published: 2025-11-25
- accessed: 2026-06-11
- reliability: B
- why-this-tier: Okta 아이덴티티 표준 디렉터이자 IETF OAuth WG 에디터 — 해당 스펙 작성에 직접 관여한 최고 수준 전문가의 1차 해설
- claims:
  - C1: 2025-11-25 스펙이 DCR을 CIMD(Client ID Metadata Documents)로 대체 — 클라이언트가 자신이 통제하는 URL(client.json)로 신원 제시, DNS 기반 분산 신뢰 모델. OAuth WG도 2025-10 채택.
  - C2: DCR 실패 원인 — 서버 측 "unbounded database growth"와 보안 리스크, 클라이언트 측 중복 등록 난립; 엔터프라이즈 컴플라이언스·가시성에 특히 부적합.
  - C3: Enterprise-Managed Authorization(Cross-App Access/Identity Assertion Authorization Grant) 도입 — MCP 클라이언트-서버 간 직접 OAuth 흐름을 없애고 기업 IdP가 토큰 교환·정책("엔지니어링 부서가 Claude로 Asana 접근 가능한가?")·중앙 회수를 통제.
- notes: P4-2의 2025-08 비판에 대한 표준 측의 직접 응답 성격 — 인증 서사의 전환점

## [P4-13] Kong — Gateway 3.12 AI MCP Proxy / Enterprise MCP Gateway
- url: https://konghq.com/blog/engineering/ai-gateway-mcp-gateway-mcp-server-breakdown
- type: vendor
- published: 2025-10 (Gateway 3.12 릴리스)
- accessed: 2026-06-11 (검색 결과 및 공식 문서 페이지 경유 확인)
- reliability: B
- why-this-tier: 벤더 공식 블로그·플러그인 문서 — 기능 존재는 신뢰 가능, 효과 주장은 자기보고
- claims:
  - C1: Kong Gateway 3.12(2025-10)에 AI MCP Proxy 플러그인 출시 — 기존 REST API를 MCP 툴로 변환(프로토콜 브리지), 툴 그룹을 MCP 서버로 노출, 기존 MCP 서버로 프록시.
  - C2: AI MCP OAuth2 플러그인으로 MCP 서버 인증 처리, Prometheus 플러그인에 MCP 전용 메트릭 추가 — 주류 API 게이트웨이가 MCP를 1급 트래픽으로 수용한 사례.
- notes: 본문 직접 정독 아닌 검색 결과·문서 페이지 교차 확인 — 세부 설정 주장 인용 시 재확인

## [P4-14] Gan & Sun — RAG-MCP (arXiv:2505.03275)
- url: https://arxiv.org/abs/2505.03275
- type: paper (preprint)
- published: 2025-05
- accessed: 2026-06-11 (2차 인용 다수 경유 — 원문 직접 정독 안 함)
- reliability: C
- why-this-tier: 동료심사 전 preprint + 본 조사에서는 2차 인용으로만 확인 — 수치는 보수적으로 취급
- claims:
  - C1: 툴 풀이 커질수록 툴 선택 정확도가 약 43%에서 13.6% 수준으로 붕괴한다고 보고됨 — 프롬프트에 모든 툴 스키마를 넣는 방식의 한계; RAG 기반 툴 검색으로 완화 제안.
- notes: P4-5, 다수 벤더 글이 공통 인용하는 원천 — 보고서에서 "preprint 보고"로 한정 표기

## [P4-15] WebSearch 종합 — Claude Code 툴 lazy loading / Anthropic Tool Search GA
- url: https://thenewstack.io/how-to-reduce-mcp-token-bloat/ (본문 추출 실패 — 검색 요약 경유)
- type: news
- published: 2026 상반기 (개별 기사 날짜 미확정)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 검색 결과 요약 수준에서만 확인 — 본문 정독 실패. 방향성 신호로만 사용
- claims:
  - C1: GitHub MCP 서버(93툴) 단독 초기화에 약 55,000 토큰, Jira 추가 시 +17,000 — 엔터프라이즈 스택 5–10개 서버면 사용자 입력 전 10만–20만 토큰 소모 사례 보고.
  - C2: Claude Code가 2025 말 lazy loading 옵트인 도입(v2.1.7), 2026 초 기본 활성화 — 75,000→약 8,000 토큰 초기화 사례; Anthropic Tool Search·Programmatic Tool Calling 2026-02 GA, 토큰 85% 절감 주장.
  - C3: Pinterest가 단일 거대 서버 대신 도메인별 서버 분할(fleet) 패턴 채택 보고.
- notes: 본문 미확인 — 보고서 본문에 쓰려면 개별 원출처 재확인 필요. C2의 Anthropic GA는 P4-3과 정합
