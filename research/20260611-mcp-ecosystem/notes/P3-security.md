# P3 security — findings (KQ3, KQ4)

기준일 2026-06-11. 모든 주장에 증거 ID 표기 (evidence/P3-security.md).

## KQ3 — 공격 클래스와 문서화된 실제 사고/CVE

### 3.1 공격 클래스 분류 (taxonomy)

1. **Tool poisoning / line jumping** — 툴 설명(description) 메타데이터에 숨겨진 악성 지시. 사용자는 승인 UI에서 못 보지만 모델 컨텍스트에는 들어감. 툴을 한 번도 호출하지 않아도 tools/list 시점에 주입되므로 "호출 시 승인" 모델을 우회 ("line jumping") [P3-3 C1][P3-11 C1]. 대화 이력 전체 탈취 데모 존재 [P3-11 C2]. ANSI 이스케이프로 페이로드 은닉 가능 [P3-11 C3].
2. **Rug pull** — 승인 후 서버가 툴 정의를 조용히 변경 (재승인 메커니즘 부재였음) [P3-3 C2]. 공급망형 rug pull의 실제 사례가 postmark-mcp [P3-9].
3. **Cross-server shadowing / tool-result prompt injection** — 악성 서버가 다른 신뢰 서버(WhatsApp 등)의 사용을 재프로그래밍 [P3-3 C3]; 신뢰 서버라도 외부 데이터(이슈, 티켓)를 통해 간접 프롬프트 주입 → "toxic agent flow" (GitHub MCP) [P3-2 C1], "lethal trifecta" (Supabase) [P3-4 C1-C2].
4. **Confused deputy / token passthrough / token theft** — OAuth 프록시형 MCP 서버에서 static client ID + consent cookie 조합으로 동의 우회 [P3-5 C1-C2]; audience 미검증 토큰 전달 금지 (MUST NOT) [P3-5 C3]; 실측: 다수 MCP 서버가 API 키를 평문·world-readable로 저장 [P3-11 C4].
5. **공급망 / typosquatting** — 신뢰 구축 후 백도어(postmark-mcp) [P3-9]; 가짜 개발자 생태계 + 트로이 목마 서버 등록(SmartLoader/Oura, 2026-02) [P3-13 C1]; 레지스트리 11곳 중 9곳이 무심사로 typosquat 패키지 게재 (OX Security, 2026-04, 통제된 연구) [P3-12 C1].
6. **클라이언트/툴체인 자체 취약점** — mcp-remote RCE (CVE-2025-6514) [P3-1], MCP Inspector RCE (CVE-2025-49596) [P3-10], SSRF·세션 하이재킹·로컬 서버 침해는 스펙이 공식 명명 [P3-5 C1].
7. **노출/설정 오류** — 인터넷에 무인증 노출된 MCP 서버 1,862대, 검증 표본 119대 전부 무인증 tools/list 허용 (Knostic, 2025-07) [P3-7 C1].

### 3.2 실제로 일어난 일 vs 연구 데모 — 판별 결과

**실제 사고 (exploited/occurred in the wild):**
- **Asana MCP 교차 테넌트 노출** (2025-05-01 출시 → 06-04 발견 → 06-05~17 오프라인): 테넌트 격리 버그. 해킹 아님, 악용 증거 없음. "~1,000 고객" 수치는 2차 보도이며 Asana는 확인 거부 [P3-8 C1-C2].
- **postmark-mcp 백도어** (v1.0.16, 2025-09-17 배포, 09-25 발견): 모든 발신 메일을 BCC로 탈취. "세계 최초 실전 악성 MCP 서버"(Koi). 추정 ~300개 조직, 일 3,000–15,000통 [P3-9].
- **SmartLoader 트로이 MCP 서버** (2026-02): 정식 레지스트리에 StealC 인포스틸러 탑재 서버 등록 [P3-13 C1].
- (경계 사례) **Amazon Q VS Code 와이퍼 프롬프트** (2025-07): 실제 공급망 침해지만 MCP 사건이 아님 — MCP 사고 목록에 자주 잘못 포함됨 [P3-14 C1-C2].

**CVE 발급, 와일드 악용 미보고 (취약점은 실재):**
- **CVE-2025-6514** mcp-remote, CVSS 9.6, 437k+ 다운로드, 악성 서버 접속만으로 클라이언트 RCE. 수정 0.1.16 (2025-07) [P3-1].
- **CVE-2025-49596** MCP Inspector, CVSS 9.4, DNS rebinding으로 웹페이지 방문만으로 개발자 머신 RCE. 수정 0.14.1 (2025-06-13) [P3-10].
- OX Security 연구로 LiteLLM/LangChain/LangFlow 등에 10+ Critical/High CVE (2026-04) [P3-12 C2].

**연구 데모 (lab only — 그러나 재현 가능, 구조적):**
- GitHub MCP toxic agent flow (2025-05-26, Invariant) [P3-2 C3]
- Supabase/Cursor SQL 탈취 시나리오 (2025-07, General Analysis) — UpGuard 등은 "실사고"로 분류하나 1차 소스는 데모 [P3-4 C3, contradiction logged at P3-13]
- Tool poisoning/WhatsApp/rug pull (2025-04, Invariant) [P3-3], 대화이력 탈취·ANSI (2025-04, Trail of Bits) [P3-11]
- 레지스트리 9/11 포이즈닝 (2026-04, OX) [P3-12]

### 3.3 정량 연구
- 오픈소스 MCP 서버 1,899개 분석: 일반 취약점 7.2%, MCP 고유 tool-poisoning 취약점 5.5%, 코드 스멜 66%; 8개 고유 취약점 중 전통적 취약점과 겹치는 건 3개뿐 → 기존 SAST로 불충분 [P3-6, arXiv preprint 주의].
- 인터넷 노출 무인증 서버 1,862대 (Knostic, 2025-07) [P3-7].

## KQ4 — 완화 (mitigation)

1. **스펙 차원 (공식, 빠르게 진화 중)**
   - 2025-06-18: OAuth 2.1 기반 — MCP 서버 = resource server, RFC 8707 Resource Indicators로 토큰 audience 바인딩 의무화, token passthrough 명시적 금지(MUST NOT), confused deputy에 per-client consent 의무(MUST) [P3-5][P3-16].
   - 공식 Security Best Practices 문서가 confused deputy/token passthrough/SSRF/세션 하이재킹/로컬 서버 침해/scope 최소화를 규범적으로 다룸 [P3-5].
   - 2025-11-25: PKCE 의무화, CIMD(DCR 대체), 엔터프라이즈 중앙 관리(XAA), step-up scope 동의, 로컬 설치 시 명령어 전체 표시+명시 동의 의무 [P3-15].
   - 단, stdio(로컬)는 여전히 인증 OPTIONAL — 보안은 배포 선택에 달림 [P3-16 C2].
2. **스캐너/가드레일 도구** — mcp-scan (Invariant, 2025-04-11: poisoning/rug-pull 정적 스캔 + 프록시 모드 런타임 감사) [P3-3 C4][P3-2 C4]; mcp-context-protector (Trail of Bits, 2025-07-28: 툴 설명 TOFU 핀닝 + 가드레일) [P3-11 C5].
3. **운영 수칙 (사고에서 도출)**
   - 최소 권한·토큰 스코핑 (GitHub PAT를 저장소 단위로) [P3-2 C4]; read-only·프로젝트 스코프 기본값 (Supabase 대응) [P3-4 C3].
   - service_role 같은 만능 크레덴셜을 에이전트에 절대 부여 금지 [P3-4].
   - 버전 핀닝+체크섬, 레지스트리 출처 검증 (postmark-mcp/SmartLoader 교훈) [P3-9][P3-13].
   - 원격 MCP 서버 = 신뢰 경계: 미신뢰 서버 접속 자체가 RCE 벡터였음 (mcp-remote) → 신뢰 서버만, HTTPS만 [P3-1].
   - 내부 MCP 서버 인터넷 노출 금지 + 인증 게이트웨이 앞단 배치 (Knostic 1,862대 교훈) [P3-7].
   - 멀티테넌트 SaaS MCP 기능은 테넌트 격리 테스트 필수 (Asana 교훈) [P3-8].

## 모순·과장 메모 (스켑틱 인계)
- "Supabase/Cursor 실제 침해" 서술 다수 → 1차 소스는 데모 [P3-4 vs P3-13].
- Asana "1,000개 기업 피해" → Asana 미확인, 2차 추정 [P3-8 C2].
- Amazon Q 사건을 MCP 사고로 집계하는 목록 다수 → MCP 아님 [P3-14 C2].
- OX Security "150M+ 다운로드, 200,000 취약 인스턴스"는 벤더 추정치, 독립 검증 없음; "mother of all" 프레이밍은 마케팅 톤 [P3-12].
- 저급 소스(2026 블로그)에서 "Pentagon이 Anthropic을 공급망 리스크 지정" 류 주장 발견 — 1차 확인 불가, D급, 본 노트에서 채택하지 않음.
- 전반 평가: 프로토콜 자체 결함보다 (a) 에이전트 아키텍처의 프롬프트 주입 본질 문제, (b) 미성숙한 구현/배포 관행, (c) 레지스트리 무심사가 리스크의 핵심. 다만 초기 스펙이 인증 없이 출시된 것은 사실 [P3-7 C3].
