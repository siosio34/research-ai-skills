# SKEPTIC evidence ledger

기준일 2026-06-11. 반대 근거·COI 감사·스트레스 테스트 전용.

## [SK-1] Hacker News — "MCP is dead; long live MCP" 스레드 (295pt, 205댓글)
- url: https://news.ycombinator.com/item?id=47380270
- type: forum
- published: 2026-03 (게시 "87 days ago" 기준 ≈ 2026-03-16)
- accessed: 2026-06-11
- reliability: C
- why-this-tier: 실무자 커뮤니티 토론 — 개별 주장 검증 불가하나 실무 정서의 대표 표본 (고참여 스레드)
- claims:
  - C1: 반-MCP 핵심 논거 3축 — 컨텍스트 비대 ("MCP loads all tools immediately. CLI does not"), 불필요한 프로토콜 (verbatim: "re-invented SOAP, badly" / OpenAPI·REST로 충분), 사후 땜질 보안 (verbatim: "They had no security at all until several versions later when they hastily bolted on OAuth").
  - C2: 친-MCP 반론 — 원클릭 원격 통합(Supabase/Stripe), 모바일·웹 등 CLI 불가 환경, 조직 차원 텔레메트리·자격증명 중앙화.
  - C3: "Google이 Workspace CLI에서 MCP를 뺐다"는 후퇴 루머가 돌았으나 스레드 내 확증 없음 (SK-10에서 반박됨).
- contradicts: P4-9 C3 (게이트웨이 필수론 — 스레드 다수는 CLI로 충분하다는 입장)
- notes: Eric Holmes "MCP is dead. Long live the CLI"가 HN 1위, Pieter Levels "LLMs.txt만큼 쓸모없다" 발언 등 인플루언서 반-MCP 발언이 2026 상반기 반복 — 단 전부 개인·로컬 사용 맥락

## [SK-2] Charles Chen — "MCP is Dead; Long Live MCP!"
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

## [SK-3] Milvus Blog (Cheney Zhang) — "Is MCP Dead? MCP vs CLI vs Agent Skills"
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

## [SK-4] Perplexity 이탈 보도 클러스터 (2차 보도 다수, 1차 미확보)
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

## [SK-5] Thoughtworks Technology Radar — MCP 관련 2개 항목 (Hold/Caution)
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

## [SK-6] OX Security — MCP stdio "supply chain" 권고문 (스캐너 벤더)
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

## [SK-7] AuthZed — "A Timeline of MCP Security Breaches"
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

## [SK-8] StackOne CTO (Guillaume Lebedel) — "MCP: What's Working, What's Broken"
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

## [SK-9] NSA AISC — CSI "MCP: Security Design Considerations" (U/OO/6030316-26)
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

## [SK-10] Google Gemini CLI → Antigravity 전환 — "Google MCP 후퇴" 루머 검증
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

## [SK-11] OpenAI Apps SDK ↔ MCP Apps 수렴 (분기 우려 검증)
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

## [SK-12] Stacklok 41–45% 수치의 독립 검증 시도 — 실패 기록
- url: https://stacklok.com/wp-content/uploads/2026/01/State-of-MCP-in-Software-2026_FINAL.pdf (검증 대상; 재인용처: digitalapplied.com, zuplo.com/mcp-report 등)
- type: data (vendor survey) + 검증 메모
- published: 2026-01
- accessed: 2026-06-11
- reliability: B (수치 존재), **C~D (수치의 일반화 가능성)**
- why-this-tier: 코호트당 n=100(software/finserv/retail 각 100명), 표본 추출 방법·응답률 미공개, 발행사가 MCP 보안 플랫폼 판매사 — 그리고 **독립 재현·유사 서베이가 전무**
- claims:
  - C1: 웹 검색 범위에서 41–45%를 인용하는 모든 2차 소스(digitalapplied, mcpmanager, zuplo 등)가 Stacklok 단일 출처로 회귀 — 독립 확인 0건.
  - C2: 동 서베이의 "최대 blocker는 보안" 결론은 발행사 제품(보안 플랫폼) 판매 논리와 정확히 일치 — 이중 COI.
  - C3: 일부 애그리게이터(digitalapplied)는 "파일럿→프로덕션 전환율 38% vs 22%", "프로덕션 서버 1,300대" 등 출처 불명 수치를 추가 유통 — 인용 금지 권고.
- contradicts: P2-10의 reliability B 판정 (본 감사 결과 '존재 B / 일반화 C~D'로 강등 권고)
- notes: 보고서에는 "n=100 단일 벤더 서베이에 따르면" 한정사 필수; '41%'를 업계 사실로 승격 금지
