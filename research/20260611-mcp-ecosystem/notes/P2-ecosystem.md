# P2 ecosystem — findings (KQ2 + KQ5 일부)

기준일: 2026-06-11. 모든 수치는 날짜 명기. 증거 ID는 evidence/P2-ecosystem.md 참조.

## KQ2-A. 공식 레지스트리: 상태와 규모

- 공식 MCP Registry(registry.modelcontextprotocol.io)는 2026-06-11 현재에도 **preview 상태** — GA 전 breaking change/데이터 리셋 가능성을 공식 문서가 명시 [P2-2 C1]. 2025-09 preview 런칭, 2025-10 API freeze(v0.1) 후에도 아직 GA 미도달.
- **직접 실측: latest 서버 레코드 11,646개** (2026-06-11, API 페이지네이션 직접 집계) [P2-1 C1]. 18일 전(2026-05-24)의 3자 집계 9,652개 [P2-9 C1] 대비 **+20.7%** — 월 ~30% 성장 페이스.
- 레지스트리의 정의: "공개 설치 가능/접근 가능한 서버의 **메타데이터** 등록처". 동작 검증·보안 스캔 없음(패키지 레지스트리와 다운스트림에 위임), private 서버 미지원, 호스트 앱이 아닌 마켓플레이스가 소비하는 설계 [P2-2 C2~C5].
- Anthropic 공식 발표(2025-12-09): "10,000+ active public MCP servers" [P2-3 C2] — 'active' 판정 방법론 미공개. 당시 레지스트리 수치(~9천대)와 유사한 자릿수이므로 사실상 등록 기준으로 추정.

## KQ2-B. 서드파티 디렉토리: 수치와 부풀림

| 디렉토리 | 표기 수치 | 시점 | 정의/방법론 |
|---|---|---|---|
| 공식 레지스트리 | 11,646 | 2026-06-11 실측 [P2-1] | 네임스페이스 인증된 등록 메타데이터 |
| Glama | 34,010 | 2026-06-10 [P2-6] | 방법론 비공개(스크레이핑 추정) |
| PulseMCP | 17,766 | 2026-06-11 [P2-7] | "인터넷의 모든 MCP 서버" 표방, 검증 기준 미공개 |
| mcp.so | 19,700+ | 2026 상반기 [P2-8] | 커뮤니티 제출 (직접 접속 403, 2차 출처만) |
| Smithery | 7,000+ vs 3,305 | 2026 상반기, 출처 상충 [P2-8, P2-16 notes] | 호스팅형 포함 (직접 접속 429 실측 실패) |

- **핵심: 같은 시기에 디렉토리별 수치가 3배까지 벌어진다** (공식 11.6k vs Glama 34k). 원인: (1) 수집 범위(스크레이핑 vs 등록), (2) 중복 — "같은 서버가 3–4개 레지스트리에 다른 이름으로 등재" [P2-11 C3], (3) 버전 레코드 혼동(레지스트리 버전 포함 레코드는 28,959개로 latest의 3배 [P2-9 C1]).
- **부풀림 보정 데이터**: 2026-04 독립 감사(1,847개 고유 프로젝트, 방법론 공개·저자 불명)에서 **52% dead/abandoned, 17%만 production-reasonable** [P2-11 C1~C2]. 중앙값 서버 = 평생 커밋 6회 [P2-11 C4]. → "수만 개 생태계"의 실질 가용 코어는 **수천 개 단위**로 보는 것이 안전.
- GitHub 보조 신호: `mcp-server` 토픽 리포 15,926개, modelcontextprotocol/servers 86k stars (2026-05-24) [P2-9 C2].

## KQ2-C. SDK 다운로드 (실측, 2026-06-11)

- TypeScript SDK(@modelcontextprotocol/sdk): 주간 35.5M, **월간 154.8M** (npm API 직접 조회, 2026-05-04~06-02) [P2-4].
- Python SDK(mcp): 주간 59.0M, **월간 282.8M** (pypistats) [P2-5].
- 합산 월간 ≈ **4.37억 회** — Anthropic의 2025-12 "97M+/월" [P2-3 C3] 대비 6개월 새 ~4.5배. 단 npm/PyPI 다운로드는 CI·봇 트래픽 포함 → 사용자 수가 아닌 추세 지표 [P2-4 notes].
- SDK 언어 커버리지: TS·Python(공식 주력) 외 Java, Kotlin, C#, Go, Ruby, Rust, Swift, PHP 등 공식/공동 유지 SDK 존재 (modelcontextprotocol GitHub org — 본 노트에서는 다운로드 실측은 TS/Python만 확보).

## KQ2-D. 클라이언트 지원 (주요 시점)

- **Claude/Claude Desktop/Claude Code**: 원 제안자, 2024-11부터 [P2-3].
- **OpenAI**: 2025-03-26 Agents SDK → 2025-05 Responses API remote MCP → 2025-09 ChatGPT developer mode(풀 클라이언트) → 2025-10 Apps SDK가 MCP 기반 [P2-13]. 경쟁사 표준 수용 = 단일 표준화의 결정적 신호.
- **VS Code/GitHub Copilot**: 2025-07-14 GA (v1.102) [P2-12].
- **Google**: Gemini CLI(2025-06)에 MCP 내장, Cloud Run/AlloyDB 등 완전관리형 원격 MCP 서버 제공 [P2-15].
- **Cursor, Microsoft Copilot**: Anthropic 공식 발표의 1급 지원 목록에 포함 [P2-3 C4].
- 거버넌스 측면: 2025-12-09 MCP가 Linux Foundation AAIF(Anthropic·Block·OpenAI 공동 설립)로 이관 — 벤더 중립화 [P2-3 C1, P2-14 C1].

## KQ2-E. 실사용/프로덕션 신호

- **Stacklok 서베이(2026-01, n=100 시니어 기술 리더)**: 소프트웨어 조직의 **41%가 MCP 프로덕션 사용**(limited 29% + broad 12%), 소프트웨어 산업 코호트는 45%. 최대 blocker는 보안 [P2-10]. 주의: 소표본 + MCP 보안 벤더 발행(이해상충).
- 한때 유통된 "78% 엔터프라이즈 채택"은 무출처 수치로 판명·철회됨 [P2-9 C3] — SKEPTIC 패스에 전달.
- 초기 채택: Block, Apollo, Sourcegraph (2024-11~) [P2-16 C2]. 인프라 지원: AWS·Cloudflare·Google Cloud·Azure [P2-3].
- Smithery 성장 곡선(보조): 2024-12 10개 → 2025-04 4,533개 [P2-16 C1].

## KQ5 부분 답변 (MCP vs 대안 — 생태계 관점)

- 생태계 관점에서 MCP의 결정적 우위는 **클라이언트 측 보편 지원**: ChatGPT·Claude·Gemini·Copilot·VS Code·Cursor 전부가 MCP 클라이언트 [P2-3 C4, P2-12, P2-13, P2-15] → 서버 1회 구현으로 전 플랫폼 도달. 직접 API 통합·OpenAPI tool use는 이 배포 채널이 없음.
- AAIF 이관(2025-12)으로 단일 벤더 락인 리스크 완화 [P2-14].
- 반면 서버 생태계의 "수만 개" 숫자는 품질 신호가 아님 — 가용 코어는 작고(17% production-reasonable [P2-11]), 공식 레지스트리도 아직 preview·무검증 [P2-1, P2-2]. "생태계가 크니 안전하다"는 논리는 성립하지 않음.

## 놀라움 / 모순 (orchestrator 참고)

1. **모순**: Smithery 수치가 동시기 출처 간 2배 차이 (7,000+ [P2-8] vs 3,305 mcpize 2026-04-22) — 미해결, 직접 실측 실패(429).
2. **모순(해석)**: Anthropic "10,000+ active servers"(2025-12) [P2-3] vs 독립 감사 "52% dead"(2026-04) [P2-11] — 'active'(등록·도달 가능)와 'alive'(유지보수됨)의 정의 차이.
3. **놀라움**: SDK 다운로드가 6개월 새 ~4.5배(97M→437M/월) — 생태계 성숙 둔화 서사와 반대되는 실측 신호. 단 CI 트래픽 변수.
4. **놀라움**: 공식 레지스트리가 출시 9개월이 지나도록 preview — "표준은 성숙, 디스커버리 인프라는 미성숙"의 비대칭 (P1 표준화 관점과 연결).
5. mcp.so·Smithery는 봇 차단(403/429)으로 직접 실측 불가 — 해당 수치는 2차 출처 의존임을 보고서에 명기할 것.
