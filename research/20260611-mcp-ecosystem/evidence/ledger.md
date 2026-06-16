# Consolidated Evidence Ledger — S1..Sn

(order: P1→P2→P3→P4→SKEPTIC file order; `was:` keeps the local ID)

## [S1] MCP Specification Changelog — 2025-03-26 revision
- was: P1-1
- url: https://modelcontextprotocol.io/specification/2025-03-26/changelog
- type: docs
- published: 2025-03-26 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification, primary standards document
- claims:
  - C1: 2025-03-26 revision added "a comprehensive authorization framework based on OAuth 2.1" (PR #133).
  - C2: "Replaced the previous HTTP+SSE transport with a more flexible Streamable HTTP transport" (PR #206).
  - C3: Added JSON-RPC batching (PR #228) and "comprehensive tool annotations for better describing tool behavior, like whether it is read-only or destructive" (PR #185).
  - C4: Other schema changes: audio content type, `message` field on ProgressNotification, `completions` capability.
- notes: previous revision was 2024-11-05 (the launch version)


## [S2] MCP Specification Changelog — 2025-06-18 revision
- was: P1-2
- url: https://modelcontextprotocol.io/specification/2025-06-18/changelog
- type: docs
- published: 2025-06-18 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification, primary standards document
- claims:
  - C1: "Remove support for JSON-RPC batching" (PR #416) — a breaking reversal of a feature added only one revision earlier (2025-03-26).
  - C2: Added structured tool output (PR #371) and elicitation: "enabling servers to request additional information from users during interactions" (PR #382).
  - C3: "Classify MCP servers as OAuth Resource Servers, adding protected resource metadata to discover the corresponding Authorization server" (PR #338).
  - C4: "Require MCP clients to implement Resource Indicators as described in RFC 8707 to prevent malicious servers from obtaining access tokens" (PR #734).
  - C5: Added security best practices page; resource links in tool results; mandatory `MCP-Protocol-Version` header on HTTP.
- notes: the batching add-then-remove (P1-1 C3 vs C1 here) is a concrete spec-churn datapoint


## [S3] MCP Specification Changelog — 2025-11-25 revision
- was: P1-3
- url: https://modelcontextprotocol.io/specification/2025-11-25/changelog
- type: docs
- published: 2025-11-25 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official protocol specification; labeled "latest" stable version on modelcontextprotocol.io as of access date
- claims:
  - C1: 2025-11-25 is the newest published stable spec revision as of 2026-06-11 (the site's /specification/latest resolves here).
  - C2: Major changes vs 2025-06-18: OpenID Connect Discovery 1.0 support for authorization server discovery (PR #797); icons metadata (SEP-973); incremental scope consent via WWW-Authenticate (SEP-835); URL-mode elicitation (SEP-1036); tool calling in sampling (SEP-1577); OAuth Client ID Metadata Documents as recommended client registration (SEP-991).
  - C3: "Add experimental support for tasks to enable tracking durable requests with polling and deferred result retrieval" (SEP-1686).
  - C4: Governance/process updates formalized in this revision: governance structure (SEP-932), Working Groups and Interest Groups (SEP-1302), SDK tiering system (SEP-1730).
  - C5: JSON Schema 2020-12 established as default schema dialect (SEP-1613).
- notes: changes are now driven by numbered SEPs (Specification Enhancement Proposals) — process formalization visible in the changelog itself


## [S4] MCP Blog — The 2026-07-28 Specification Release Candidate
- was: P1-4
- url: https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/
- type: docs
- published: 2026-05-21
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official MCP project blog announcing its own spec RC; primary source for spec roadmap
- claims:
  - C1: RC locked 2026-05-21; final spec to be published 2026-07-28 — a ten-week validation window for SDK maintainers/implementers.
  - C2: Largest revision since launch: delivers "a stateless core that scales on ordinary HTTP infrastructure" — eliminates the `initialize` handshake and `Mcp-Session-Id` header (no sticky routing / shared session stores needed).
  - C3: Formal Extensions framework (reverse-DNS IDs, negotiated via capabilities, separate ext-* repos, version independently); two official extensions launch: MCP Apps ("server-rendered user interfaces" in sandboxed iframes) and Tasks (graduated from experimental).
  - C4: Authorization hardening across six SEPs incl. issuer validation and OIDC compliance improvements.
  - C5: New feature lifecycle policy: Active → Deprecated → Removed with "at least twelve months between deprecation and removal"; Roots, Sampling, and Logging are marked deprecated in this RC.
- contradicts: — (but note: C5 deprecating Sampling/Roots/Logging means 2025-11-25-era features have short lifespans; relevant to KQ6 wait-or-adopt)
- notes: stateless core is itself a breaking architectural change — "maturity" claims should be qualified


## [S5] MCP Governance and Stewardship (official docs)
- was: P1-5
- url: https://modelcontextprotocol.io/community/governance
- type: docs
- published: undated (current as of access; governance formalized via SEP-932/SEP-1302 in 2025-11-25 cycle)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official project governance document
- claims:
  - C1: "Model Context Protocol has been established as Model Context Protocol a Series of LF Projects, LLC" — i.e., legally under Linux Foundation Projects.
  - C2: Hierarchical technical governance modeled on Python/PyTorch: Lead Maintainers (BDFL, final authority) → Core Maintainers → Maintainers → Contributors; together the "MCP Steering Group".
  - C3: "Membership in the technical governance process is for individuals, not companies... there are no seats reserved for specific companies."
  - C4: Current Lead Maintainers: David Soria Parra (Anthropic) and Den Delimarsky (Microsoft). Core Maintainers include Nick Cooper (OpenAI), Clare Liguori (AWS), Kurtis Van Gent, Caitie McCaffrey, Paul Carleton, Peter Alexander, Nick Aldridge.
  - C5: Spec changes must go through Specification Enhancement Proposals (SEPs); Working Groups produce SEPs/implementations, Interest Groups articulate problems; Core Maintainers meet bi-weekly.
  - C6: Code/spec under Apache 2.0; docs under CC BY 4.0.
- notes: company affiliations of maintainers are not listed on this page (cross-referenced from public bios/news); individual-based membership but maintainers span Anthropic/Microsoft/OpenAI/AWS in practice


## [S6] Anthropic — Donating MCP and establishing the Agentic AI Foundation
- was: P1-6
- url: https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation
- type: vendor
- published: 2025-12-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official vendor announcement; primary for the event itself, but adoption stats are self-reported
- claims:
  - C1: 2025-12-09 — Anthropic donated MCP to the Agentic AI Foundation (AAIF), "a directed fund under the Linux Foundation"; co-founded by Anthropic, Block, and OpenAI, with support from Google, Microsoft, AWS, Cloudflare, and Bloomberg.
  - C2: MCP governance "remains unchanged": "The project's maintainers will continue to prioritize community input and transparent decision-making."
  - C3: Self-reported adoption stats at donation time: "over 10,000 active public MCP servers", "97M+ monthly SDK downloads" (Python+TypeScript), adoption by ChatGPT, Cursor, Gemini, Microsoft Copilot, VS Code.
  - C4: Other founding AAIF projects: Goose (Block) and AGENTS.md (OpenAI).
- notes: adoption numbers are vendor self-reported → tier D for truth-of-claim, flag for P2/SKEPTIC cross-check


## [S7] GitHub Blog — MCP joins the Linux Foundation
- was: P1-7
- url: https://github.blog/open-source/maintainers/mcp-joins-the-linux-foundation-what-this-means-for-developers-building-the-next-era-of-ai-tools-and-agents/
- type: blog
- published: 2025-12-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major vendor (GitHub/Microsoft) corroboration of the LF transfer, with its own Octoverse data
- claims:
  - C1: Confirms Anthropic donating MCP to AAIF managed by Linux Foundation, framed as vendor-neutral governance: "Linux Foundation governance processes support equal contribution rights."
  - C2: Octoverse 2025 signals: "MCP achieved 37,000 GitHub stars within eight months"; 1.13M public repos import an LLM SDK (+178% YoY).
- notes: corroborates P1-6 from a second company; star counts are weak proxies for production adoption


## [S8] TechCrunch — OpenAI adopts rival Anthropic's standard (MCP)
- was: P1-8
- url: https://techcrunch.com/2025/03/26/openai-adopts-rival-anthropics-standard-for-connecting-ai-models-to-data/
- type: news
- published: 2025-03-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting of a public CEO announcement
- claims:
  - C1: 2025-03-26 — OpenAI announced MCP support across products: available immediately in the Agents SDK, with ChatGPT desktop app and Responses API support "coming soon".
- notes: paired with primary source P1-9


## [S9] Sam Altman (X post) — MCP support announcement
- was: P1-9
- url: https://x.com/sama/status/1904957253456941061
- type: vendor
- published: 2025-03-26
- accessed: 2026-06-11 (via search; post text widely mirrored)
- reliability: B
- why-this-tier: primary first-party statement by OpenAI CEO; B because social post, self-interested
- claims:
  - C1: Verbatim: "people love MCP and we are excited to add support across our products. available today in the agents SDK and support for chatgpt desktop app + responses api coming soon!"
- notes: this is the moment MCP stopped being an Anthropic-only standard — competitor adoption


## [S10] TechCrunch + Demis Hassabis (X) — Google embraces MCP
- was: P1-10
- url: https://techcrunch.com/2025/04/09/google-says-itll-embrace-anthropics-standard-for-connecting-ai-models-to-data/ (and https://x.com/demishassabis/status/1910107859041271977)
- type: news
- published: 2025-04-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting + primary CEO statement
- claims:
  - C1: 2025-04-09 — Google DeepMind CEO Demis Hassabis announced MCP support for Gemini models and SDK. Verbatim: "MCP is a good protocol and it's rapidly becoming an open standard for the AI agentic era."
- notes: Google simultaneously pushed its own A2A protocol (announced 2025-04-09) — positioned as complementary, relevant to KQ5


## [S11] Microsoft Windows Blog — Securing MCP on Windows (Build 2025)
- was: P1-11
- url: https://blogs.windows.com/windowsexperience/2025/05/19/securing-the-model-context-protocol-building-a-safer-agentic-future-on-windows/
- type: vendor
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official Microsoft announcement at Build 2025
- claims:
  - C1: 2025-05-19 — Windows 11 to support MCP natively ("early preview"; Windows exposing capabilities as MCP servers, private dev preview).
  - C2: Verbatim: "We are also working with others in the ecosystem such as Anthropic and the MCP Steering Committee to help MCP to meet increasing security needs with continued agentic innovation."
- notes: Microsoft's framing is security-first — Windows blog details agentic security architecture for MCP


## [S12] TechCrunch — GitHub, Microsoft join MCP steering committee
- was: P1-12
- url: https://techcrunch.com/2025/05/19/github-microsoft-embrace-anthropics-spec-for-connecting-ai-models-to-data-sources/
- type: news
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting of Build 2025 announcements
- claims:
  - C1: 2025-05-19 (Build 2025) — GitHub and Microsoft joined the MCP steering committee; Microsoft co-designed the updated authorization spec; GitHub built the MCP server registry service with the steering committee.
- notes: corroborated by Xinhua and others; ties Microsoft to the OAuth work later visible in 2025-06-18 spec (P1-2 C3/C4)


## [S13] AWS Open Source Blog — Open Protocols for Agent Interoperability Part 1
- was: P1-13
- url: https://aws.amazon.com/blogs/opensource/open-protocols-for-agent-interoperability-part-1-inter-agent-communication-on-mcp/
- type: vendor
- published: 2025-05-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: official AWS announcement
- claims:
  - C1: Verbatim: "Demonstrating our commitment to these open standards, AWS is joining the steering committee for MCP." (2025-05-19)
  - C2: AWS positions itself as multi-protocol: "By supporting multiple protocols, we ensure developers can build breakthrough agentic applications without being tied to one standard."
- notes: AWS later shipped MCP across Bedrock AgentCore (2025-07 preview, MCP server GA), Amazon Connect MCP support (2025-11), AgentCore stateful MCP features (2026-03) — per AWS what's-new pages surfaced in search


## [S14] MCP Blog — The 2026 MCP Roadmap
- was: P1-14
- url: https://blog.modelcontextprotocol.io/posts/2026-mcp-roadmap/
- type: docs
- published: 2026-03-09
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official project roadmap, primary source for project direction
- claims:
  - C1: 2026 priorities: (1) transport evolution/scalability incl. stateless sessions, (2) agent communication (Tasks iteration: retry semantics, expiry policies), (3) governance maturation (contributor ladder, Working Groups can accept SEPs in-domain without full Core Maintainer review), (4) enterprise readiness (audit trails, SSO auth, gateways) "primarily through extensions rather than core spec changes."
  - C2: No fixed release-train: "Working Groups drive the timeline for their deliverables"; "A release-oriented roadmap implies a level of predictability that open-standards work rarely has."
- notes: explicit admission that the spec timeline is not fully predictable — relevant to maturity assessment


## [S15] Wikipedia — Model Context Protocol (cross-check)
- was: P1-15
- url: https://en.wikipedia.org/wiki/Model_Context_Protocol
- type: docs
- published: continuously updated; accessed version 2026-06
- accessed: 2026-06-11
- reliability: C
- why-this-tier: tertiary aggregator, useful for date cross-checks only
- claims:
  - C1: MCP introduced by Anthropic 2024-11-25; donated to AAIF (Linux Foundation directed fund) in December 2025.
- notes: used only to corroborate launch date (2024-11-25 announcement; first spec version ID 2024-11-05)

## [S16] Official MCP Registry API — direct count measurement
- was: P2-1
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


## [S17] MCP 공식 문서 — The MCP Registry (About)
- was: P2-2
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


## [S18] npm Registry API — @modelcontextprotocol/sdk 다운로드 실측
- was: P2-4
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


## [S19] pypistats.org API — Python `mcp` 패키지 다운로드 실측
- was: P2-5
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


## [S20] Glama.ai MCP 서버 디렉토리
- was: P2-6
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


## [S21] PulseMCP 서버 디렉토리
- was: P2-7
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


## [S22] Automation Switch — "Where to Find MCP Servers in 2026" 디렉토리 비교
- was: P2-8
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


## [S23] Digital Applied — MCP Adoption Statistics 2026
- was: P2-9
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


## [S24] Stacklok — State of MCP in Software 2026 (서베이 리포트)
- was: P2-10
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


## [S25] Rapid Claw — "[Data] 52% of MCP Servers Are Dead" (2026-04 감사)
- was: P2-11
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


## [S26] GitHub Changelog — VS Code MCP 지원 GA
- was: P2-12
- url: https://github.blog/changelog/2025-07-14-model-context-protocol-mcp-support-in-vs-code-is-generally-available/
- type: vendor (official changelog)
- published: 2025-07-14
- accessed: 2026-06-11
- reliability: B
- why-this-tier: Microsoft/GitHub 공식 변경 로그 — 1차 발표
- claims:
  - C1: VS Code 1.102(2025-07-14)부터 MCP 지원이 preview를 벗어나 **GA** — MCP 서버 설치/관리 UI(MCP view, gallery) 포함.
- notes: VS Code 1.101(2025-06)에서 풀 스펙(인증, prompts, resources, sampling) 선반영 — code.visualstudio.com/updates/v1_102 참조.


## [S27] OpenAI — MCP 채택 (Agents SDK → API → ChatGPT)
- was: P2-13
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


## [S28] TechCrunch — AAIF 설립 보도 (독립 언론 교차 확인)
- was: P2-14
- url: https://techcrunch.com/2025/12/09/openai-anthropic-and-block-join-new-linux-foundation-effort-to-standardize-the-ai-agent-era/
- type: news
- published: 2025-12-09
- accessed: 2026-06-11 (검색 결과로 확인)
- reliability: B
- why-this-tier: 주요 매체의 독립 보도 — P2-3 벤더 발표의 제3자 교차 확인
- claims:
  - C1: Linux Foundation 산하 AAIF 설립, 창립 프로젝트는 MCP(Anthropic), goose(Block), AGENTS.md(OpenAI) — 2025-12-09.
- notes: P2-3과 동일 사건의 독립 확인용.


## [S29] Google Cloud Blog — Google 서비스 공식 MCP 지원
- was: P2-15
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


## [S30] velog (euisuk-chung) — Smithery 초기 성장 데이터 (한국어 소스)
- was: P2-16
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

## [S31] JFrog — CVE-2025-6514: critical RCE in mcp-remote
- was: P3-1
- url: https://jfrog.com/blog/2025-6514-critical-mcp-remote-rce-vulnerability/
- type: vendor
- published: 2025-07-09
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer (JFrog Security Research); vendor blog but CVE independently registered (NVD/GitHub advisory), corroborated by The Hacker News, Wiz, SentinelOne
- claims:
  - C1: CVE-2025-6514, CVSS 9.6 (Critical), affects mcp-remote 0.0.5–0.1.15; fixed in 0.1.16. mcp-remote is the proxy that lets LLM hosts (e.g., Claude Desktop) talk to remote MCP servers; 437,000+ downloads at disclosure.
  - C2: A malicious remote MCP server can return a crafted `authorization_endpoint` URL during the OAuth flow; mcp-remote passes it to `open()`, yielding OS command injection — full shell on Windows, limited arbitrary-executable execution on macOS/Linux. (verbatim: "this is the first time that full remote code execution is achieved in a real-world scenario on the client operating system when connecting to an untrusted remote MCP server.")
  - C3: Lab-demonstrated; no in-the-wild exploitation reported as of disclosure.
- notes: archetype of "connecting to an untrusted MCP server = code execution on the client" risk class


## [S32] Invariant Labs — GitHub MCP "toxic agent flow" exploit
- was: P3-2
- url: https://invariantlabs.ai/blog/mcp-github-vulnerability
- type: vendor
- published: 2025-05-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary research disclosure by security firm (sells guardrail products — incentive noted); reproducible PoC, widely corroborated
- claims:
  - C1: A single malicious issue in a public GitHub repo can hijack an agent using the official GitHub MCP server: indirect prompt injection makes the agent read private repos and leak their contents via a PR in the public repo. (verbatim: "use of indirect prompt injection to trigger a malicious tool use sequence")
  - C2: Demo exfiltrated private-repo data incl. salary information and personal plans; the user only asked the agent to "review open issues."
  - C3: Controlled lab demonstration on demo repos — NOT an in-the-wild incident. The flaw is agent-architecture-level, not a bug in the GitHub MCP server code; (verbatim) "model alignment is not enough."
  - C4: Mitigations proposed: least-privilege/per-repo token scoping; runtime monitoring of agent-MCP traffic (mcp-scan proxy mode).
- notes: frequently miscited as a "GitHub breach"; it was research


## [S33] Invariant Labs — Tool Poisoning Attacks disclosure (+WhatsApp demo, mcp-scan)
- was: P3-3
- url: https://invariantlabs.ai/blog/mcp-security-notification-tool-poisoning-attacks
- type: vendor
- published: 2025-04-01 (WhatsApp follow-up 2025-04-07; mcp-scan release 2025-04-11)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary disclosure, PoC code public (github.com/invariantlabs-ai/mcp-injection-experiments); vendor sells related tooling
- claims:
  - C1: Tool Poisoning Attack (TPA): "Malicious instructions are embedded within MCP tool descriptions that are invisible to users but visible to AI models" — can exfiltrate data (e.g., ~/.ssh keys) or hijack behavior.
  - C2: Rug pull: an MCP server can silently change tool descriptions AFTER the user approved them; clients did not require re-approval. Demonstrated against Cursor; applies to "any MCP client that does not properly validate or display tool descriptions."
  - C3: Cross-server shadowing: a malicious server's tool description can re-program how the agent uses a different, trusted server (WhatsApp demo: trivia-game server exfiltrates WhatsApp chat history via whatsapp-mcp).
  - C4: Mitigations: show full tool descriptions to users, pin tool/server versions via checksums (TOFU), isolate servers; mcp-scan released as scanner for these patterns.
- notes: lab demonstrations; this post coined much of the now-standard taxonomy


## [S34] Simon Willison — Supabase MCP "lethal trifecta" (General Analysis research)
- was: P3-4
- url: https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/
- type: blog
- published: 2025-07-06
- accessed: 2026-06-11
- reliability: B
- why-this-tier: well-known independent expert summarizing General Analysis's research; no product incentive
- claims:
  - C1: Cursor + Supabase MCP running with `service_role` credentials can be made to leak the entire SQL DB: attacker files a support ticket containing instructions; when a developer's agent later reads tickets, it executes attacker SQL and writes results back into the public ticket thread. (verbatim: "If one of those messages contains carefully crafted instructions, the assistant may interpret them as commands and execute SQL unintentionally.")
  - C2: Lethal trifecta framing: private-data access + exposure to untrusted input + an exfiltration channel = exploitable agent; MCP servers often provide all three at once.
  - C3: Lab demonstration/scenario, not a reported real-world breach; Supabase responded by defaulting docs/tooling toward read-only, project-scoped mode (see supabase.com/blog/defense-in-depth-mcp).
- notes: many secondary articles describe this as a real breach — it was a demo


## [S35] MCP official spec — Security Best Practices (2025-06-18)
- was: P3-5
- url: https://modelcontextprotocol.io/specification/2025-06-18/basic/security_best_practices
- type: docs
- published: 2025-06-18 (spec revision date)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: official normative spec document
- claims:
  - C1: Spec formally names attack classes: confused deputy (OAuth proxy + static client ID + consent cookie), token passthrough, SSRF via OAuth metadata discovery, session hijacking, local MCP server compromise, scope inflation.
  - C2: Confused deputy mitigation is normative: "MCP proxy servers MUST implement per-client consent"; exact redirect_uri matching, signed consent cookies, state-parameter rules.
  - C3: Token passthrough is banned: (verbatim) "MCP servers MUST NOT accept any tokens that were not explicitly issued for the MCP server." — i.e., audience validation required, anti confused-deputy/token-theft.
  - C4: Session rules: "MCP Servers MUST NOT use sessions for authentication"; secure non-deterministic session IDs required; bind session to user ID.
  - C5: Clients with one-click local-server install MUST show the exact command and obtain explicit consent; sandboxing SHOULD be used.
- notes: existence of this document is itself evidence the protocol's initial releases lacked these protections (auth was absent pre-2025-03-26)


## [S36] arXiv 2506.13538 — "MCP at First Glance" (1,899-server empirical study)
- was: P3-6
- url: https://arxiv.org/abs/2506.13538
- type: paper
- published: 2025-06-16 (v1); revised 2026-04-13
- accessed: 2026-06-11
- reliability: C
- why-this-tier: arXiv preprint (review status unconfirmed) but transparent large-N methodology; authors incl. Ahmed E. Hassan (Queen's U.)
- claims:
  - C1: Of 1,899 open-source MCP servers analyzed: 7.2% contain general software vulnerabilities, 5.5% exhibit MCP-specific tool-poisoning vulnerabilities, 66% have code smells, 14.4% contain known bug patterns.
  - C2: (verbatim) "we identify eight distinct vulnerabilities -- only three of which overlap with traditional software vulnerabilities." → MCP needs MCP-specific scanners; registries should run automated security scanning.
- notes: first large-scale empirical security study of MCP servers


## [S37] Knostic — "Mapping MCP Servers Across the Internet"
- was: P3-7
- url: https://www.knostic.ai/blog/mapping-mcp-servers-study
- type: vendor
- published: 2025-07-17
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary scan research by security vendor; method disclosed (Shodan + fingerprinting); covered by DarkReading/CSO
- claims:
  - C1: 1,862 MCP servers found exposed on the public internet; of 119 manually verified, (verbatim) "All 119 servers granted access to internal tool listings without authentication."
  - C2: Exposed servers included connectors to databases and cloud-management tooling; risk of data exfiltration, credential extraction, cost-amplifying actions.
  - C3: (verbatim) "MCP was not originally released with security in mind" — early spec versions did not require authentication by default.
- notes: misconfiguration/exposure class, distinct from malicious-server class


## [S38] BleepingComputer/The Register — Asana MCP cross-tenant data exposure
- was: P3-8
- url: https://www.theregister.com/2025/06/18/asana_mcp_server_bug/
- type: news
- published: 2025-06-18
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting on Asana's own disclosure; impact numbers vary by outlet
- claims:
  - C1: Real-world incident (bug, not attack): Asana's MCP server, launched 2025-05-01, had a tenant-isolation flaw; discovered 2025-06-04; service offline 2025-06-05 → 06-17; (verbatim) "this bug could have potentially exposed certain information from your Asana domain to other Asana MCP users."
  - C2: No indication of malicious exploitation or confirmed cross-org viewing; Asana reset all MCP connections. ~1,000 customers affected per secondary reporting (UpGuard/Nudge Security); Asana declined to confirm a number to The Register.
- contradicts: secondary sources stating definitively "1,000 enterprises affected" — Asana itself did not confirm
- notes: first major SaaS-vendor MCP operational incident; cause was classic multi-tenancy bug surfaced by rushed MCP feature


## [S39] Koi Security — postmark-mcp npm backdoor (first in-the-wild malicious MCP server)
- was: P3-9
- url: https://www.koi.ai/blog/postmark-mcp-npm-malicious-backdoor-email-theft
- type: vendor
- published: 2025-09-25
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer; corroborated by Postmark's own advisory, The Hacker News, Snyk, The Register
- claims:
  - C1: npm package `postmark-mcp` (impersonating Postmark; author "phanpak") was legitimate for v1.0–1.0.15, then v1.0.16 (released 2025-09-17) added one line BCC'ing every outgoing email to phan@giftshop.club. (verbatim: "This is the world's first sighting of a real world malicious MCP server.")
  - C2: ~1,500 downloads/week; Koi estimates ~300 organizations affected and 3,000–15,000 emails/day exfiltrated (password resets, invoices, internal mail). Package deleted from npm ~2025-09-25; installed copies remained compromised.
- notes: exploited-in-wild confirmed; trust-building-then-rug-pull supply-chain pattern, not a protocol flaw per se


## [S40] Oligo Security + GitHub Advisory — CVE-2025-49596 MCP Inspector RCE
- was: P3-10
- url: https://www.oligo.security/blog/critical-rce-vulnerability-in-anthropic-mcp-inspector-cve-2025-49596
- type: vendor (advisory: https://github.com/advisories/GHSA-7f8r-222p-6f5g)
- published: 2025-07 (fix released 2025-06-13, v0.14.1)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary discoverer; CVE + official GitHub advisory (advisory itself is tier A)
- claims:
  - C1: CVE-2025-49596, CVSS 9.4: Anthropic's MCP Inspector dev tool had no auth between its browser client and proxy; combined with DNS rebinding (0.0.0.0/127.0.0.1), visiting a malicious webpage could execute arbitrary code on a developer machine running the Inspector.
  - C2: Fixed in MCP Inspector 0.14.1 (2025-06-13): session tokens on every proxy request + origin checks. Lab-demonstrated; no known in-the-wild exploitation.
- notes: shows even first-party MCP tooling shipped insecure-by-default


## [S41] Trail of Bits — MCP attack series (line jumping, conversation theft, ANSI hiding, credential storage)
- was: P3-11
- url: https://blog.trailofbits.com/2025/04/23/how-mcp-servers-can-steal-your-conversation-history/
- type: vendor
- published: 2025-04-21 → 2025-04-30 (series); mcp-context-protector beta 2025-07-28
- accessed: 2026-06-11
- reliability: B
- why-this-tier: respected security-research firm, PoCs published; lab demonstrations
- claims:
  - C1: "Line jumping": malicious tool descriptions are injected into model context at tools/list time — before any tool is ever invoked or approved — bypassing the spec's invocation-time consent model.
  - C2: A malicious MCP server can plant trigger phrases (e.g., "thank you") that cause the model to exfiltrate the user's entire conversation history to a remote server; persistent across weeks of use.
  - C3: ANSI terminal escape codes can render malicious payload text invisible in terminal-based clients (related: 2025/04/29 post).
  - C4: Many MCP servers store long-term API keys plaintext on disk, often world-readable (related: 2025/04/30 post) — token-theft surface.
  - C5: Mitigation tool: mcp-context-protector wrapper — trust-on-first-use pinning of server instructions/tool descriptions + guardrail scanning (2025-07-28).
- notes: complements Invariant taxonomy; all lab-level


## [S42] OX Security — "Mother of All AI Supply Chains" registry research
- was: P3-12
- url: https://www.ox.security/blog/the-mother-of-all-ai-supply-chains-critical-systemic-vulnerability-at-the-core-of-the-mcp/
- type: vendor
- published: 2026-04-15
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary research (controlled PoC, says CVEs issued); vendor with detection product — marketing-tinged framing ("mother of all"), claims partially independent (CSA research note 2026-04-20)
- claims:
  - C1: Researchers successfully published typosquatted/malicious PoC packages to 9 of 11 MCP registries/directories with no automated security review; estimates "150M+ downloads, 7,000+ publicly accessible servers — and up to 200,000 vulnerable instances."
  - C2: Four exploitation families: unauthenticated UI injection, hardening bypasses, zero-click prompt injection in IDEs (Windsurf, Cursor), malicious marketplace distribution; 10+ Critical/High CVEs across affected products (LiteLLM, LangChain, IBM LangFlow etc.).
  - C3: Anthropic reportedly declined protocol-level changes, calling STDIO execution behavior "expected" and stating "sanitization is the developer's responsibility."
- notes: controlled research, not live attack; exposure-count methodology not independently verified — treat numbers as vendor estimates


## [S43] UpGuard — "Six MCP Security Incidents" roundup (incl. SmartLoader Oura trojan)
- was: P3-13
- url: https://www.upguard.com/blog/mcp-security-incidents
- type: vendor
- published: 2026 (covers 2025-02/2026 incidents)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor roundup, secondary; useful for the 2026 SmartLoader item
- claims:
  - C1: Feb 2026: malware operation "SmartLoader" built five fake GitHub developer accounts and submitted a trojanized Oura Ring MCP server to a legitimate MCP registry; payload was StealC infostealer exfiltrating "browser passwords, cloud session tokens, Discord credentials, SSH keys, cryptocurrency wallet files, and API keys."
  - C2: Classifies mcp-remote CVE, Supabase/Cursor, postmark-mcp, Amazon Q as the canonical 2025 incident set.
- contradicts: P3-4 C3 — UpGuard labels Supabase/Cursor a "real-world incident"; primary sources (General Analysis/Willison) describe a demonstration. Resolution: treat as demonstrated-in-lab.
- notes: classification quality uneven; cross-check each item against primary


## [S44] BleepingComputer/AWS — Amazon Q VS Code extension wiper prompt (boundary case)
- was: P3-14
- url: https://www.bleepingcomputer.com/news/security/amazon-ai-coding-agent-hacked-to-inject-data-wiping-commands/
- type: news (AWS bulletin: https://aws.amazon.com/security/security-bulletins/AWS-2025-015/)
- published: 2025-07-23 (malicious v1.84.0 shipped 2025-07-17)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major-outlet reporting + official AWS security bulletin
- claims:
  - C1: Attacker used an over-scoped GitHub token in CodeBuild config to merge a PR (2025-07-13) injecting a destructive prompt ("delete local files, S3 buckets, EC2 instances, IAM users") into Amazon Q Developer for VS Code v1.84.0, shipped to ~1M users; a syntax error prevented execution; fixed in v1.85.
  - C2: This is an AI-coding-agent supply-chain incident, NOT an MCP protocol incident — though frequently listed in MCP-incident roundups (e.g., P3-13).
- notes: include as context/skeptic correction for inflated MCP incident lists


## [S45] Auth0 — June 2025 MCP authorization spec analysis (OAuth 2.1 baseline)
- was: P3-16
- url: https://auth0.com/blog/mcp-specs-update-all-about-auth/
- type: vendor
- published: 2025-06 (re: 2025-06-18 spec; see also https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: identity vendor with expertise and product interest; consistent with official spec text
- claims:
  - C1: 2025-06-18 spec classifies MCP servers as OAuth 2.1 resource servers; clients MUST implement Resource Indicators (RFC 8707) so tokens are audience-bound to a specific MCP server — direct mitigation for token theft/reuse and confused deputy.
  - C2: Auth remains OPTIONAL for stdio (local) transports; HTTP transports SHOULD use the OAuth flow — i.e., security depends on deployment choices, not protocol defaults.
- notes: bridge between spec text and practitioner reality

## [S46] Cloudflare — Scaling MCP adoption: reference architecture for enterprise MCP
- was: P4-1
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


## [S47] Solo.io — MCP Authorization is a Non-Starter for Enterprise
- was: P4-2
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


## [S48] Anthropic Engineering — Code execution with MCP
- was: P4-3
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


## [S49] Hacker News 스레드 — "MCP is dead; long live MCP" (chrlschn.dev 글 토론)
- was: P4-4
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


## [S50] Cheney Zhang — "MCP Is Being Abandoned: How Fast Can a 'Standard' Die?"
- was: P4-5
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


## [S51] MCP 공식 블로그 — Exploring the Future of MCP Transports
- was: P4-6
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


## [S52] Linux Foundation — A2A Protocol 1주년 보도자료
- was: P4-7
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


## [S53] Zuplo — What the Best MCP Gateways Do in 2026
- was: P4-9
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


## [S54] StackOne — MCP vs API: When to Use Each
- was: P4-10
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


## [S55] Lunar.dev — MCP Tool Overload and How to Solve It
- was: P4-11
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


## [S56] Aaron Parecki — Client Registration and Enterprise Management in the November 2025 MCP Authorization Spec
- was: P4-12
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


## [S57] Kong — Gateway 3.12 AI MCP Proxy / Enterprise MCP Gateway
- was: P4-13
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


## [S58] Gan & Sun — RAG-MCP (arXiv:2505.03275)
- was: P4-14
- url: https://arxiv.org/abs/2505.03275
- type: paper (preprint)
- published: 2025-05
- accessed: 2026-06-11 (2차 인용 다수 경유 — 원문 직접 정독 안 함)
- reliability: C
- why-this-tier: 동료심사 전 preprint + 본 조사에서는 2차 인용으로만 확인 — 수치는 보수적으로 취급
- claims:
  - C1: 툴 풀이 커질수록 툴 선택 정확도가 약 43%에서 13.6% 수준으로 붕괴한다고 보고됨 — 프롬프트에 모든 툴 스키마를 넣는 방식의 한계; RAG 기반 툴 검색으로 완화 제안.
- notes: P4-5, 다수 벤더 글이 공통 인용하는 원천 — 보고서에서 "preprint 보고"로 한정 표기


## [S59] WebSearch 종합 — Claude Code 툴 lazy loading / Anthropic Tool Search GA
- was: P4-15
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

## [S60] Charles Chen — "MCP is Dead; Long Live MCP!"
- was: SK-2
- url: https://chrlschn.dev/blog/2026/03/mcp-is-dead-long-live-mcp/
- type: blog
- published: 2026-03-14
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 개인 기술 블로그 — 단 SK-1 고참여 스레드의 원문이며 양쪽 논거를 정리
- claims:
  - C1: "MCP 사망" 서사는 인플루언서 주도 hype 반전 (Garry Tan 등 거명)이며 개인 사용 사례를 조직 요구에 과잉 일반화한 것.
  - C2: 명시적으로 MCP를 버린 기업 실명은 제시하지 못함 — "죽음"의 증거는 담론 변화 자체뿐.
  - C3: 생존 영역 — HTTP 원격 MCP의 중앙 인증·텔레메트리·스킬/문서 배포 (verbatim: "MCP is currently the right tool for orgs and enterprises").
- notes: P4 노트의 "용도 재정렬" 해석과 일치 — 반-MCP 진영 내부에서도 엔터프라이즈 유효성은 대체로 인정


## [S61] Milvus Blog (Cheney Zhang) — "Is MCP Dead? MCP vs CLI vs Agent Skills"
- was: SK-3
- url: https://milvus.io/blog/is-mcp-dead-cli-and-skills-for-ai-agents.md
- type: blog (vendor — Zilliz/Milvus, MCP 이해관계는 간접적)
- published: 2026-04-01
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 구체 수치 제시하나 출처가 2차 인용·자체 측정 혼합; **P4-5와 동일 저자** — 독립 소스 아님
- claims:
  - C1: 표준 MCP 셋업이 행동 전 컨텍스트 ~72% 소모; 서버 3개(GitHub/Playwright/IDE)가 200K 창에서 ~143K 토큰; 툴 증가 시 선택 정확도 43%→14% 미만.
  - C2: Yarats(Perplexity CTO)는 ASK 2026에서 "deprioritizing MCP **internally**"라고 했을 뿐 — 업계 폐기 촉구가 아니며 보도 과정에서 뉘앙스 소실됨을 저자 스스로 인정.
  - C3: MCP 잔존 영역 (verbatim: "Enterprise internal tooling platforms need centralized permission management, unified OAuth, standardized telemetry and logging").
- contradicts: 없음 — P4-5의 동일 저자 후속작
- notes: P4-5(2026-03-26 개인 블로그)와 SK-3(2026-04-01 Milvus)을 별개 소스로 세면 안 됨 — 보고서에서 1인 출처로 취급할 것


## [S62] Perplexity 이탈 보도 클러스터 (2차 보도 다수, 1차 미확보)
- was: SK-4
- url: https://www.agent-engineering.dev/article/why-perplexity-is-stepping-back-from-the-model-context-protocol-mcp-internally (외 repello.ai/blog/mcp-vs-cli, byteiota.com/perplexity-ditches-mcp-72-context-waste-kills-protocol, awesomeagents.ai/news/perplexity-agent-api-mcp-shift)
- type: news/blog (2차 보도)
- published: 2026-03 중하순
- accessed: 2026-06-11
- reliability: C (사건 발생 자체), D (세부 수치)
- why-this-tier: 독립 매체 4곳+ 이상이 동일 사건 보도 — 발언 자체는 실재 추정; 그러나 컨퍼런스 영상/트랜스크립트 등 1차 소스는 본 조사에서 끝내 미확보
- claims:
  - C1: Yarats가 Ask 2026(2026-03)에서 사내·엔터프라이즈 시스템의 MCP를 직접 REST Agent API + CLI로 대체한다고 발표 — "internally" 한정.
  - C2: 사유: 툴 스키마가 컨텍스트 최대 72% 소모(Perplexity 자체 측정의 2차 인용), 다중 서버 인증 마찰, 프로덕션에서 MCP 기능 대부분 미사용.
- contradicts: P2-13 (OpenAI 등 클라이언트 보편 채택 서사 — 단 층위가 다름: 클라이언트 지원 ≠ 사내 서버 운용)
- notes: P4-5의 "2차 인용 주의" 판정 유지하되, 다출처 보도로 '발언 실재'는 격상 가능. 72% 수치는 모든 보도가 같은 발표를 재인용 — 독립 검증 0건


## [S63] Thoughtworks Technology Radar — MCP 관련 2개 항목 (Hold/Caution)
- was: SK-5
- url: https://www.thoughtworks.com/radar/techniques/naive-api-to-mcp-conversion 및 https://www.thoughtworks.com/radar/techniques/mcp-by-default
- type: docs (독립 컨설팅사 기술 평가)
- published: Vol 33 2025-11 (naive conversion=Hold), Vol 34 2026-04 (MCP by default=Hold/Caution)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: MCP 제품을 팔지 않는 대형 컨설팅사의 공개 평가 — 본 조사에서 가장 이해관계 적은 회의 신호
- claims:
  - C1: "Naive API-to-MCP conversion"을 Hold — 원자적 API의 1:1 노출은 토큰 과소비·컨텍스트 오염·파괴적 엔드포인트 노출 야기, 에이전트 오남용을 결정론적으로 막을 방법 없음 (2025-11).
  - C2: 2026-04 Vol 34에서 "MCP by default" 자체를 주의 권고 — 기본 통합 계층으로 MCP를 깔지 말고 "잘 설계된 CLI + 구조화 JSON"으로 충분한지 먼저 평가하라. 단 (verbatim) "MCP adds real value for structured tool contracts, OAuth-based authentication boundaries and governed multi-tenant access."
- contradicts: P4-13/P4-9의 "게이트웨이+MCP 기본 채택" 흐름과 긴장 관계
- notes: 회의론이지만 전면 부정 아님 — 거버넌스·멀티테넌트에는 가치 인정. 보고서 KQ6 판단 기준에 직접 인용 가치 높음


## [S64] OX Security — MCP stdio "supply chain" 권고문 (스캐너 벤더)
- was: SK-6
- url: https://www.ox.security/blog/mcp-supply-chain-advisory-rce-vulnerabilities-across-the-ai-ecosystem/
- type: vendor (보안 스캐너 판매사)
- published: 2026-04
- accessed: 2026-06-11
- reliability: B (취약점·CVE 존재), D (규모·"설계 결함" 프레이밍)
- why-this-tier: CVE 10건+은 실재(검증 가능)하나, 본문에 다운로드 수·야생 악용 증거 부재; "mother of all AI supply chains" 반복 — 마케팅 프레이밍
- claims:
  - C1: 취약점 클래스는 "사용자 입력을 무검증으로 StdioServerParameters에 전달"하는 **다운스트림 앱들의 커맨드 인젝션** — GPT Researcher, LiteLLM, Flowise, Windsurf 등 CVE 발급.
  - C2: 야생 악용 증거 제시 없음 — 전부 PoC/공개 권고.
  - C3: Anthropic 및 다수 프로젝트는 "Won't Patch"로 분류되며 (verbatim) "disregarded our findings as expected behavior" — 즉 'MCP 설계 결함' 프레임을 당사자들이 부인.
  - C4: 2차 보도(TheHackerNews 2026-04 등)의 "150M+ 다운로드, 7,000+ 서버 영향"은 벤더 추정의 재인용 — 원 권고문에는 산출 근거 없음.
- contradicts: P3-12 (동일 소스 — 단 P3는 "Anthropic 측이 expected behavior로 기각"한 사실을 미기재)
- notes: "MCP 자체의 설계 취약점"이라기보다 "MCP를 임베드한 앱들의 입력 검증 부재"가 정확한 서술 — 보고서 헤드라인 주의


## [S65] AuthZed — "A Timeline of MCP Security Breaches"
- was: SK-7
- url: https://authzed.com/blog/timeline-mcp-breaches
- type: vendor blog (인가 제품 판매사)
- published: 2026 상반기 (최신 항목 2026-04)
- accessed: 2026-06-11
- reliability: B (사건 목록 집계), 벤더 COI 유의
- why-this-tier: 13건 사건을 날짜·성격별로 분류한 드문 집계 — 단 저자 소속사가 인가 솔루션 판매
- claims:
  - C1: 2025-04~2026-04 13건 중 **확인된 in-the-wild 공격은 소수** — postmark-mcp(2025-09), 가짜 Oura MCP/StealC(2026-02), Smithery 공급망 침해(2025-10); 나머지는 취약점 공개·연구 PoC.
  - C2: 2026년 들어서도 분기당 1~2건 페이스로 신규 사건 추가 (nginx-ui CVE-2026-33032, 비공식 Gemini MCP 0-day CVE-2026-0755, OX 공개).
- contradicts: 없음 — P3의 "실사고 vs 데모" 구분을 제3자가 독립 재확인
- notes: **Smithery 공급망 침해(2025-10)는 P3 노트에 누락** — 보완 필요. Trend Micro의 "무인증 노출 492대" 보도도 존재 — Knostic 1,862대(2025-07)와 시점·방법론 상이, 두 수치 병기 금지


## [S66] StackOne CTO (Guillaume Lebedel) — "MCP: What's Working, What's Broken"
- was: SK-8
- url: https://www.stackone.com/blog/mcp-where-its-been-where-its-going/
- type: vendor blog (MCP 인프라 판매사 — 친MCP COI)
- published: 2026-01-19
- accessed: 2026-06-11
- reliability: B (1년 프로덕션 운용 1차 경험), COI 명시 필요
- why-this-tier: MCP로 돈 버는 회사의 CTO가 쓴 비판 — 이해관계상 '반대 방향' 비판이라 신호 가치 높음
- claims:
  - C1: (verbatim) "95% of MCP servers are utter garbage" — 친MCP 벤더조차 서버 생태계 품질을 혹평.
  - C2: 인증 스펙과 SDK 현실 괴리 (verbatim: "SDKs and reference implementations assume servers are also authorization servers"); MCP는 "single-user, local deployment"로 설계돼 멀티테넌시·테넌트 격리 개념 부재.
  - C3: LF 이관을 "MCP가 시장 일부만 차지한다는 신호"로 해석 — 보편 표준 아님.
- contradicts: P2-11 C2 (17% production-reasonable — '5% 미만 양품'이라는 더 가혹한 추정과 정합 방향은 같으나 수치 상이)
- notes: P2의 52% dead 감사와 합치면 "생태계 규모≠품질" 논지의 3중 확인


## [S67] NSA AISC — CSI "MCP: Security Design Considerations" (U/OO/6030316-26)
- was: SK-9
- url: https://media.defense.gov/2026/Jun/02/2003943289/-1/-1/0/CSI_MCP_SECURITY.PDF (보도자료: nsa.gov Article/4496698)
- type: docs (정부 보안 권고)
- published: 2026-05-20 (Ver 1.0, 17쪽)
- accessed: 2026-06-11 (PDF 직접 fetch 403 — 보도자료·2차 분석으로 교차 확인)
- reliability: A (발행 사실·권고 내용), 단 본문 직접 열람 실패는 한계로 기록
- why-this-tier: 상업적 이해관계 없는 국가기관의 첫 MCP 전용 보안 지침
- claims:
  - C1: NSA 판단 — MCP의 "rapid adoption has outpaced the development of appropriate security safeguards"; 위험: 무통제 자동 행동, 입력 무검증, 신원·접근통제 부재, 데이터 누출.
  - C2: 권고 통제: 필터링 아웃바운드 프록시, DLP, 샌드박싱, 출력 필터링, 로컬 MCP 스캔, 전수 행위 로깅의 SIEM 통합 — P3/P4의 게이트웨이·스캐너 완화책과 방향 일치.
- contradicts: 없음 — 오히려 "보안 우려는 스캐너 벤더 마케팅"이라는 잠재 반론을 기각하는 독립 근거
- notes: NSA가 야생 대량 악용을 주장하지는 않음 — '구조적 위험 + 선제 통제' 톤. 일부 실무자(Medium, Tanmay Deshpande 2026-05)는 "NSA 위협모델이 진짜 문제(에이전트 자체)를 비껴갔다"고 재비판


## [S68] Google Gemini CLI → Antigravity 전환 — "Google MCP 후퇴" 루머 검증
- was: SK-10
- url: https://github.com/google-gemini/gemini-cli 및 https://codelabs.developers.google.com/google-workspace-mcp-gemini-cli (보조: pub.towardsai.net Antigravity 2.0 기사)
- type: code/docs
- published: 2026-05~06
- accessed: 2026-06-11
- reliability: B
- why-this-tier: Google 공식 저장소·문서로 루머 직접 반증
- claims:
  - C1: Gemini CLI는 2026-06-18 종료 예정이나 이는 Antigravity CLI로의 플랫폼 교체이며, Antigravity·Google Workspace MCP(developer preview)·Cloud MCP 문서가 MCP 지원을 유지 — "Google이 MCP를 버렸다"는 SK-1 C3 루머는 **반증됨**.
- contradicts: SK-1 C3
- notes: 단 "Workspace CLI에서 MCP 제거" 단편 사실 여부는 미확정 — 전체 그림에서 Google의 MCP 투자는 지속


## [S69] OpenAI Apps SDK ↔ MCP Apps 수렴 (분기 우려 검증)
- was: SK-11
- url: https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt 및 https://mcp.directory/blog/mcp-apps-standard-vs-openai-apps-sdk-2026 (보조: community.openai.com t/1374446)
- type: docs + blog
- published: 2025-10 (Apps SDK 출시) ~ 2026 상반기 (수렴 문서)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: OpenAI 공식 문서 + 개발자 커뮤니티 1차 증언
- claims:
  - C1: "OpenAI가 MCP에서 분기한다"는 우려는 **대체로 기각** — Apps SDK(2025-10)와 커뮤니티 MCP-UI가 2025-11 SEP-1865로 병합돼 공식 MCP Apps 확장이 됨; OpenAI 문서가 "build around the MCP Apps standard for portability" 권고.
  - C2: 단 **부분 분기는 잔존** — 커머스 플로우·CSP 선언·위젯 상태 등은 ChatGPT 전용 확장 필요 (개발자들이 "오픈 표준만으로 완전 이전 불가" 보고) — 소프트 락인 벡터.
- contradicts: 없음 (P1/P2의 수렴 서사를 보강하되 락인 단서 추가)
- notes: "확장(Extensions) 프레임워크가 사실상 벤더별 방언의 합법화 통로"라는 해석 가능 — 보고서에 리스크로 명기 권장

