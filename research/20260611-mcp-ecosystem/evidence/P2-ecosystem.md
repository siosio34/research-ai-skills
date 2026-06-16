# Evidence — P2 ecosystem (MCP 생태계·시장 규모)

## [P2-1] Official MCP Registry API — direct count measurement
- url: https://registry.modelcontextprotocol.io/v0/servers
- type: data
- published: live API (measured 2026-06-11)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: primary dataset, self-measured by paginating the official registry REST API (`?limit=100&version=latest`, 117 pages) — not a third-party report
- claims:
  - C1: 공식 MCP 레지스트리의 latest 서버 레코드 수는 2026-06-11 기준 **11,646개** (직접 페이지네이션 집계, 117 pages).
  - C2: 레지스트리는 "등록된 메타데이터" 기준이며 동작 여부·품질을 검증하지 않는다 (메타데이터 저장소).
- contradicts: P2-9 C1과는 모순이 아님 — P2-9의 9,652개(2026-05-24)에서 18일 만에 +1,994개(+20.7%) 증가. 성장 속도 추정에 사용 가능.
- notes: API health OK. count는 status:active 외 deprecated 등 포함 가능성 있음(필터 미적용) — "latest version 레코드 수"로 표기할 것.

## [P2-2] MCP 공식 문서 — The MCP Registry (About)
- url: https://modelcontextprotocol.io/registry/about
- type: docs
- published: undated (living doc)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 공식 프로젝트 문서, 자기 자신에 대한 1차 소스이나 운영 주체의 자체 서술
- claims:
  - C1: 공식 레지스트리는 2026-06 현재에도 **preview 상태** (verbatim: "The MCP Registry is currently in preview. Breaking changes or data resets may occur before general availability.")
  - C2: Anthropic, GitHub, PulseMCP, Microsoft 등이 backing하는 공식 중앙 메타데이터 저장소.
  - C3: reverse-DNS 네임스페이스 + GitHub/DNS/HTTP 챌린지로 퍼블리셔 인증; private 서버는 미지원.
  - C4: 보안 스캐닝은 하지 않음 — npm/PyPI/Docker Hub와 다운스트림 애그리게이터에 위임 (verbatim: "The MCP Registry delegates security scanning to... underlying package registries... downstream aggregators").
  - C5: 호스트 앱이 직접 소비하는 용도가 아니라 마켓플레이스 등 다운스트림 애그리게이터가 소비하는 설계.
- notes: P3(보안) 관점과 공유 가치 있음 — 레지스트리 등재 ≠ 안전성 보증.

## [P2-3] Anthropic — MCP 기부 및 Agentic AI Foundation 설립 발표
- url: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation
- type: vendor
- published: 2025-12-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 공식 벤더 발표 — 거버넌스 사실관계는 신뢰 가능, 채택 수치는 자기보고(검증 방법 미공개)
- claims:
  - C1: MCP를 Linux Foundation 산하 AAIF(Anthropic·Block·OpenAI 공동 설립, Google·Microsoft·AWS·Cloudflare·Bloomberg 지원)에 기부 (2025-12-09).
  - C2: (verbatim) "There are now more than 10,000 active public MCP servers" — 단, 'active' 판정 방법론 미공개.
  - C3: (verbatim) "97M+ monthly SDK downloads across Python and TypeScript" (2025-12 기준).
  - C4: 1급(first-class) 클라이언트 지원: ChatGPT, Cursor, Gemini, Microsoft Copilot, Visual Studio Code 명시.
- contradicts: —
- notes: C2/C3는 벤더 자기보고 수치. C3는 P2-4/P2-5의 2026-06 실측(월 ~437M)과 정합 — 6개월 새 4배대 성장 또는 집계 범위 차이.

## [P2-4] npm Registry API — @modelcontextprotocol/sdk 다운로드 실측
- url: https://api.npmjs.org/downloads/point/last-month/@modelcontextprotocol/sdk
- type: data
- published: live API (window 2026-05-04 ~ 2026-06-02)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: npm 공식 다운로드 API 직접 조회 (primary dataset)
- claims:
  - C1: TypeScript SDK 주간 다운로드 **35,499,180회** (2026-05-27~06-02).
  - C2: TypeScript SDK 월간 다운로드 **154,799,704회** (2026-05-04~06-02).
- notes: npm 다운로드에는 CI/봇 트래픽 포함 — 절대 사용자 수가 아니라 추세 지표로 해석할 것.

## [P2-5] pypistats.org API — Python `mcp` 패키지 다운로드 실측
- url: https://pypistats.org/api/packages/mcp/recent
- type: data
- published: live API
- accessed: 2026-06-11
- reliability: A
- why-this-tier: PyPI 다운로드 집계 표준 서비스 API 직접 조회
- claims:
  - C1: Python SDK(`mcp`) 최근 1주 다운로드 **59,036,233회**, 최근 1개월 **282,796,206회** (2026-06-11 조회).
  - C2: TS+Python 합산 월간 SDK 다운로드 ≈ **4.37억 회** (P2-4 C2와 합산) — 2025-12의 "97M+"(P2-3 C3) 대비 약 4.5배.
- notes: PyPI 수치도 CI/미러 트래픽 포함. 성장률 해석 시 주의.

## [P2-6] Glama.ai MCP 서버 디렉토리
- url: https://glama.ai/mcp/servers
- type: data (third-party directory)
- published: "Last updated 2026-06-10"
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 디렉토리 자체 표기 수치 — 존재하는 수치로는 신뢰, 정의·방법론은 비공개
- claims:
  - C1: Glama는 **34,010개** MCP 서버 등재 표기 (verbatim: "34,010 servers. Last updated 2026-06-10 16:43").
  - C2: 동작 검증 여부·수집 방법(GitHub 스크레이핑 vs 제출) 정의가 페이지에 없음 — 등재 수 ≠ 동작 서버 수.
- contradicts: P2-8 C1 (동일 출처를 "21,000+"로 인용, 기사 시점 차이) — 수치 드리프트의 예시.
- notes: 공식 레지스트리(11,646)의 약 3배 — 수집 범위가 훨씬 공격적(스크레이핑 추정).

## [P2-7] PulseMCP 서버 디렉토리
- url: https://www.pulsemcp.com/servers
- type: data (third-party directory)
- published: daily-updated (accessed snapshot)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 디렉토리 자체 표기 수치; "founder가 매일 직접 검수" 주장(P2-8)은 자기보고
- claims:
  - C1: PulseMCP는 **17,766개** 서버 등재 표기 (2026-06-11 접속 기준).
  - C2: 자체 설명: "a directory of all MCP servers available on the internet" — 동작 검증 기준 미공개.
- notes: PulseMCP는 공식 레지스트리 backing 기업 목록(P2-2 C2)에도 포함된 사업자.

## [P2-8] Automation Switch — "Where to Find MCP Servers in 2026" 디렉토리 비교
- url: https://automationswitch.com/ai-workflows/where-to-find-mcp-servers-2026
- type: blog
- published: 2026 (정확 일자 미표기, 내용상 2026 상반기)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 개인/미디어 블로그 집계, 1차 검증 없음 — 디렉토리 간 비교용 스냅샷으로만 사용
- claims:
  - C1: 기사 시점 디렉토리 수치: Glama 21,000+, mcp.so 19,700+, PulseMCP 11,840+, Smithery 7,000+, mcp.directory 3,000+, mcpservers.org 450+.
  - C2: 방법론 차이 언급: PulseMCP는 "hand-reviewed daily", Glama는 automated+community — 큐레이션 강도가 수치 격차의 주요 원인.
- contradicts: P2-6 C1 (Glama 34,010 vs 21,000+ — 기사 시점 차이로 해석), 그리고 mcpize.com의 2026-04-22 수치(Smithery 3,305 vs 본 기사 7,000+ — 동시기인데 2배 차이, 미해결).
- notes: mcp.so는 직접 접속 403으로 실측 불가 — 이 기사 수치(19,700+)가 mcp.so의 유일한 출처. 모든 수치 ±수천 오차로 취급할 것.

## [P2-9] Digital Applied — MCP Adoption Statistics 2026
- url: https://www.digitalapplied.com/blog/mcp-adoption-statistics-2026-model-context-protocol
- type: blog (aggregator)
- published: 2026-05 (데이터 스냅샷 2026-05-24)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 2차 집계 블로그이나 출처·날짜를 명시하고 무근거 수치("78% enterprise")를 스스로 철회한 이력 — C 중 상위
- claims:
  - C1: 공식 레지스트리 API 기준 2026-05-24: latest 서버 레코드 9,652개, 버전 포함 28,959개 레코드.
  - C2: GitHub `mcp-server` 토픽 리포지토리 15,926개; modelcontextprotocol/servers 리포 86,148 stars (2026-05-24).
  - C3: 이전에 유통되던 "78% 엔터프라이즈 프로덕션 채택" 수치는 무출처로 판단·삭제하고 Stacklok 서베이(41–45%)로 대체했다고 명시.
- contradicts: —
- notes: C1은 P2-1 실측(11,646, 06-11)과 시계열로 정합 — 레지스트리가 빠르게 성장 중이라는 보조 증거.

## [P2-10] Stacklok — State of MCP in Software 2026 (서베이 리포트)
- url: https://stacklok.com/wp-content/uploads/2026/01/State-of-MCP-in-Software-2026_FINAL.pdf
- type: data (vendor research)
- published: 2026-01
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 방법론(표본 100명, 직책)이 공개된 서베이이나 발행사가 MCP 보안 제품 벤더(이해상충); PDF 원문은 로컬에서 파싱 실패, 수치는 2개 독립 2차 출처로 교차 확인
- claims:
  - C1: 소프트웨어 업계 시니어 기술 리더 100명 표본에서 **41%가 MCP 프로덕션 사용** (limited 29% + broad 12%); 소프트웨어 산업 코호트만 보면 45%.
  - C2: 보안이 도입의 최대 blocker로 응답됨.
- notes: n=100의 소표본 + 벤더 발행 — 방향성 지표로만 인용. 금융서비스·리테일 코호트 별도 리포트 존재.

## [P2-11] Rapid Claw — "[Data] 52% of MCP Servers Are Dead" (2026-04 감사)
- url: https://rapidclaw.dev/blog/mcp-servers-dead-what-it-means-2026
- type: blog (independent audit)
- published: 2026 (감사 수행: 2026-04, 3주간)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 방법론(표본·판정 기준·기간)이 상세히 공개됐지만 저자/기관 신원과 원데이터 미공개 — 재현 불가
- claims:
  - C1: 7개 소스에서 수집·중복 제거한 1,847개 고유 MCP 서버 프로젝트 감사 결과 **52%(960개)가 dead/abandoned**, 31% 약식 유지보수, **17%(315개)만 production-reasonable** (2026-04).
  - C2: dead 판정 기준: 90일+ 무커밋 & 핵심 플로우 버그 방치 / 클린 환경 설치 실패 / 호스팅 엔드포인트 72시간 내 50%+ 5xx / CVE 30일 무대응.
  - C3: (verbatim) "the same server often appears in 3–4 registries under different names" — 디렉토리 간 중복이 수치 부풀림의 직접 원인.
  - C4: 중앙값 서버: 평생 커밋 6회, 마지막 커밋 142일 전.
- contradicts: P2-3 C2 ("10,000+ active servers")의 'active' 해석 — 등재 기준 active와 유지보수 기준 alive는 다름.
- notes: SKEPTIC 관점 핵심 소스. 단 표본 1,847개는 전체(공식 레지스트리 11,646)의 일부이므로 비율 외삽에 주의.

## [P2-12] GitHub Changelog — VS Code MCP 지원 GA
- url: https://github.blog/changelog/2025-07-14-model-context-protocol-mcp-support-in-vs-code-is-generally-available/
- type: vendor (official changelog)
- published: 2025-07-14
- accessed: 2026-06-11
- reliability: B
- why-this-tier: Microsoft/GitHub 공식 변경 로그 — 1차 발표
- claims:
  - C1: VS Code 1.102(2025-07-14)부터 MCP 지원이 preview를 벗어나 **GA** — MCP 서버 설치/관리 UI(MCP view, gallery) 포함.
- notes: VS Code 1.101(2025-06)에서 풀 스펙(인증, prompts, resources, sampling) 선반영 — code.visualstudio.com/updates/v1_102 참조.

## [P2-13] OpenAI — MCP 채택 (Agents SDK → API → ChatGPT)
- url: https://developers.openai.com/api/docs/guides/tools-connectors-mcp (및 https://x.com/OpenAIDevs/status/1904957755829481737)
- type: docs / vendor
- published: 최초 발표 2025-03-26 (Agents SDK), 문서는 living doc
- accessed: 2026-06-11
- reliability: B
- why-this-tier: OpenAI 공식 문서·공식 계정 발표
- claims:
  - C1: OpenAI는 2025-03 Agents SDK에 MCP 지원을 추가하며 채택 발표; 이후 Responses API(2025-05 "remote MCP server" 도구), ChatGPT developer mode(2025-09, 풀 MCP 클라이언트), Apps SDK(2025-10, MCP 기반)로 확대.
  - C2: 경쟁 진영 표준이던 MCP를 OpenAI가 자사 전 스택의 도구 연결 표준으로 수용 — 사실상 업계 단일 표준화의 결정적 신호 (KQ5 관련).
- notes: 세부 날짜(Responses API 5월 등)는 OpenAI 블로그 "New tools and features in the Responses API"(2025-05-21) 기준.

## [P2-14] TechCrunch — AAIF 설립 보도 (독립 언론 교차 확인)
- url: https://techcrunch.com/2025/12/09/openai-anthropic-and-block-join-new-linux-foundation-effort-to-standardize-the-ai-agent-era/
- type: news
- published: 2025-12-09
- accessed: 2026-06-11 (검색 결과로 확인)
- reliability: B
- why-this-tier: 주요 매체의 독립 보도 — P2-3 벤더 발표의 제3자 교차 확인
- claims:
  - C1: Linux Foundation 산하 AAIF 설립, 창립 프로젝트는 MCP(Anthropic), goose(Block), AGENTS.md(OpenAI) — 2025-12-09.
- notes: P2-3과 동일 사건의 독립 확인용.

## [P2-15] Google Cloud Blog — Google 서비스 공식 MCP 지원
- url: https://cloud.google.com/blog/products/ai-machine-learning/announcing-official-mcp-support-for-google-services
- type: vendor
- published: 2025-하반기~2026 (정확 일자 미확인)
- accessed: 2026-06-11 (검색 결과로 확인)
- reliability: B
- why-this-tier: Google 공식 블로그 — 자사 제품 발표 1차 소스 (단, 발행일 미확정으로 인용 시 "발표 시점 미상" 표기)
- claims:
  - C1: Google이 Cloud Run, Cloud Storage, AlloyDB, Cloud SQL, Spanner, Looker, Pub/Sub, Dataplex 등 자사 서비스용 **완전관리형 원격 MCP 서버**를 공식 제공/롤아웃.
  - C2: Gemini CLI(2025-06 출시)는 출시 시점부터 MCP 클라이언트 내장 (gemini-cli 공식 문서).
- notes: 발행일 직접 확인 못 함 — 본문 인용 시 날짜 보류.

## [P2-16] velog (euisuk-chung) — Smithery 초기 성장 데이터 (한국어 소스)
- url: https://velog.io/@euisuk-chung/MCP-완전-정복하기
- type: blog
- published: 2025-04 (데이터 기준 2025-04-14)
- accessed: 2026-06-11 (검색 결과로 확인)
- reliability: C
- why-this-tier: 개인 기술 블로그이나 시점·수치 명시 — 초기 성장 곡선 데이터로만 사용
- claims:
  - C1: Smithery는 2024-12 약 10개 서버로 시작 → 2025-04-14 기준 4,533개, 주당 300~400개 신규 등록.
  - C2: 초기 채택 기업으로 Block(Square), Apollo, Sourcegraph 언급 (Anthropic 2024-11 원발표 인용).
- notes: stale — verify (recency 윈도 내이나 데이터는 2025-04). Smithery 현재 수치는 P2-8(7,000+)과 mcpize(3,305, 2026-04-22)가 상충 — Smithery 직접 접속은 429로 실측 실패.
