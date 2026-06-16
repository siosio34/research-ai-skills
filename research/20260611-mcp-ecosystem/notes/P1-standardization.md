# P1 Notes — MCP 표준화·거버넌스 (KQ1 + KQ2 일부)

기준일: 2026-06-11. 모든 주장에 증거 ID 태그 (evidence/P1-standardization.md).

## 1. 스펙 버전 이력 — 5개 리비전 + RC 1개

| 버전 | 날짜 | 핵심 변경 | 증거 |
|---|---|---|---|
| 2024-11-05 | 2024-11 (출시, 발표 2024-11-25) | 초기 스펙: stdio + HTTP+SSE, tools/resources/prompts | P1-15 C1 |
| 2025-03-26 | 2025-03-26 | **OAuth 2.1 인증 프레임워크**, **Streamable HTTP**(HTTP+SSE 대체), JSON-RPC batching 추가, tool annotations(read-only/destructive), audio content | P1-1 C1–C4 |
| 2025-06-18 | 2025-06-18 | **elicitation**, structured tool output, MCP 서버를 **OAuth Resource Server**로 분류, RFC 8707 Resource Indicators 의무화, **JSON-RPC batching 제거**(직전 버전에서 추가한 것 삭제), security best practices 페이지 신설 | P1-2 C1–C5 |
| 2025-11-25 | 2025-11-25 | **현행 최신 안정판** (2026-06-11 기준). OIDC Discovery, URL-mode elicitation, sampling 내 tool calling, OAuth Client ID Metadata Documents, **Tasks(experimental)**, 아이콘 메타데이터, 거버넌스 공식화(SEP-932/1302), SDK 티어링(SEP-1730) | P1-3 C1–C5 |
| 2026-07-28 (RC) | RC 확정 2026-05-21, 최종 2026-07-28 예정 | "출시 이후 최대 개정": **stateless core**(initialize 핸드셰이크·Mcp-Session-Id 제거), **Extensions 프레임워크**(MCP Apps, Tasks 정식화), 인증 강화(SEP 6건), **기능 수명주기 정책**(deprecation→removal 최소 12개월), **Roots/Sampling/Logging deprecated** | P1-4 C1–C5 |

핵심 답변(KQ1 성숙도): 출시 ~19개월 만에 5번째 메이저 리비전을 앞두고 있고, 리비전 간격은 대략 4–6개월. **"안정"이라고 말하기 어려운 구체적 근거 2건**:
- JSON-RPC batching이 2025-03에 추가되고 2025-06에 제거됨 (한 사이클 만에 번복) [P1-1 C3 vs P1-2 C1]
- 2026-07-28 RC가 코어 아키텍처(세션 모델)를 갈아엎고 출시 초기 기능 3개(Roots, Sampling, Logging)를 deprecated 처리 [P1-4 C2, C5]

반면 **성숙해지는 신호**: SEP 프로세스 정착(2025-11-25 변경사항 대부분이 SEP 번호로 추적됨) [P1-3], 12개월 deprecation 보장 수명주기 정책 도입 [P1-4 C5], 코어는 동결하고 확장은 ext-* 레포로 분리하는 Extensions 모델 [P1-4 C3]. 즉 "변화는 빠르지만 변화 관리가 제도화되는 중"이 정확한 평가.

## 2. 거버넌스 — 누가 결정하나

- **법적 소유**: 2025-12-09 Anthropic이 MCP를 **Agentic AI Foundation(AAIF)** — Linux Foundation 산하 directed fund — 에 기증. 공동 설립: Anthropic, Block, OpenAI; 지원: Google, Microsoft, AWS, Cloudflare, Bloomberg [P1-6 C1]. 법인격: "Model Context Protocol a Series of LF Projects, LLC" [P1-5 C1]. AAIF 동시 기증 프로젝트: Goose(Block), AGENTS.md(OpenAI) [P1-6 C4].
- **기술 거버넌스**: Python/PyTorch식 계층 — Lead Maintainers(BDFL, 최종 결정권) → Core Maintainers → Maintainers; 합쳐서 "MCP Steering Group". 멤버십은 **회사가 아닌 개인 단위**, 기업별 예약 좌석 없음 [P1-5 C2, C3].
- **현직 Lead Maintainers**: David Soria Parra(Anthropic), Den Delimarsky(Microsoft) — 즉 BDFL이 더 이상 Anthropic 단독이 아님 [P1-5 C4]. Core Maintainers에 Nick Cooper(OpenAI), Clare Liguori(AWS) 등 포함 — 실질적으로 멀티벤더 [P1-5 C4].
- **변경 절차**: 스펙 변경은 SEP(Specification Enhancement Proposal) 필수; Working Groups(Transports, Auth, Registry 등)가 SEP 생산, Core Maintainer 격주 회의에서 표결 [P1-5 C5]. 2026 로드맵: WG에 도메인 내 SEP 승인 권한 위임 추진 [P1-14 C1].
- **라이선스**: 스펙/코드 Apache 2.0, 문서 CC BY 4.0 [P1-5 C6].
- 기증 시 Anthropic 공식 입장: 거버넌스는 "변경 없음" [P1-6 C2] — 실제로도 기증 전 이미 형성된 멀티벤더 maintainer 구조가 유지됨.

## 3. 주요 벤더 공식 채택 타임라인 (KQ2 일부)

| 날짜 | 벤더 | 내용 | 증거 |
|---|---|---|---|
| 2025-03-26 | **OpenAI** | Altman: "people love MCP" — Agents SDK 즉시 지원, ChatGPT 데스크톱·Responses API 예고 | P1-8, P1-9 |
| 2025-04-09 | **Google DeepMind** | Hassabis: Gemini 모델·SDK에 MCP 지원 — "rapidly becoming an open standard for the AI agentic era" | P1-10 |
| 2025-05-19 | **Microsoft + GitHub** | Build 2025: MCP steering committee 합류, Windows 11 네이티브 MCP(프리뷰), MS가 인증 스펙 공동 설계, GitHub가 공식 레지스트리 설계 | P1-11, P1-12 |
| 2025-05-19 | **AWS** | "AWS is joining the steering committee for MCP"; 이후 Bedrock AgentCore(2025-07~), Amazon Connect MCP(2025-11) | P1-13 |
| 2025-12-09 | **전 업계** | AAIF 설립으로 Anthropic·OpenAI·Block 공동 설립, Google/MS/AWS/Cloudflare/Bloomberg 후원 — 경쟁사들이 재단 공동 운영 단계로 격상 | P1-6, P1-7 |

기증 시점 자가 보고 채택 지표(검증 필요, P2/SKEPTIC에 인계): 공개 활성 MCP 서버 10,000+, 월간 SDK 다운로드 97M+ [P1-6 C3 — 벤더 자가보고, truth-of-claim은 D급].

## 4. 놀라운 점 / 모순 / 인계 사항

- **놀라움 1**: 브리프는 2025-06-18을 마지막 버전으로 가정했지만, 그 뒤로 2025-11-25 안정판이 나왔고 2026-07-28 최종판 RC까지 진행 중. 보고서 본문은 반드시 2025-11-25를 "현행", 2026-07-28을 "임박한 차기"로 서술해야 함 [P1-3, P1-4].
- **놀라움 2**: 차기판이 Sampling/Roots/Logging을 deprecated 처리 — 2025년에 MCP의 차별화 기능으로 홍보되던 것들. 지금 이 기능들에 깊이 의존하는 도입은 12개월 시계의 마이그레이션 부채가 됨 (KQ6 판단 재료) [P1-4 C5].
- **놀라움 3**: stateless core 전환은 "Streamable HTTP의 세션 모델이 수평 확장에 부적합했다"는 사실상의 자인 — P4(게이트웨이/운영) 관점과 연결됨 [P1-4 C2, P1-14 C1].
- **모순 없음(확인됨)**: 거버넌스 서사는 Anthropic/GitHub/공식 문서/한국어 2차 소스가 모두 일치 (2025-12 LF 이전). 단, "steering committee"(2025년 보도 용어)와 "MCP Steering Group"(현 공식 용어)이 혼용됨 — 보고서에서 용어 통일 필요 [P1-5 C2 vs P1-11~13].
- **한국어 소스**: 나무위키·교보DTS·IBM Korea 등은 모두 2차/요약 수준이라 ledger 미등재; 사실관계는 영문 1차 소스와 일치함을 확인.
- **열린 질문**: (1) 2026-07-28 최종판이 RC 그대로 확정될지(7월 말 이전 보고서는 "RC 기준"임을 명시해야), (2) AAIF 이사회 구성·예산 등 재단 내부 거버넌스 상세는 미확인, (3) 자가보고 채택 수치(10K 서버, 97M 다운로드)의 독립 검증 — P2/SKEPTIC 담당.
