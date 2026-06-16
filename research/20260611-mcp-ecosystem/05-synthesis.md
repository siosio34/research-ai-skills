# Synthesis — MCP 생태계 (2026-06-11)

전역 ID 매핑: P1-n→S1..S15, P2-n→S16..S30(P2-3→S6), P3-n→S31..S45(P3-15→S3),
P4-n→S46..S59(P4-8→S4), SK-n→S60..S69(SK-1→S49, SK-12→S24). 총 64개 고유 출처(69 엔트리 중 5 중복 병합).

## KQ1 — 표준 성숙도·거버넌스 | 신뢰도: 높음
- 합의: 5개 리비전(2024-11→2025-03→2025-06→2025-11 현행→2026-07-28 최종 예정, RC 확정 2026-05-21).
  4–6개월 주기로 아직 빠르게 변함. batching 추가→삭제 번복(S1,S2), 차기판이 세션 모델 무상태화 +
  Roots/Sampling/Logging "폐기 예고"(제거 아님 — 12개월 수명주기)(S4). SKEPTIC 확인: stateless 스펙 CONFIRMED.
- 거버넌스: 2025-12-09 Linux Foundation AAIF로 기증(Anthropic·Block·OpenAI 공동 설립)(S6).
  기술 결정은 개인 단위 Steering Group — Lead Maintainers: Anthropic+Microsoft 각 1인(S5).
- 평가: "변화는 빠르지만 변화 관리는 제도화 중"(SEP 프로세스, 12개월 deprecation 정책, Extensions 분리).
- 주의: 7월 말까지는 "RC 기준" 명시. 용어 "Steering Group" 통일.

## KQ2 — 생태계 규모 | 신뢰도: 중간(수치 정의 충돌)
- 실측(A급): 공식 레지스트리 11,646 latest 레코드(06-11, +20.7%/18일)(S16) — 아직 preview, 무검증(S17).
  SDK 월간 다운로드 TS 154.8M + Py 282.8M ≈ 437M(S18,S19) — 단 CI/봇 포함, 추세 신호로만.
- 디렉토리 수치 3배 괴리: Glama 34,010 vs 공식 11.6k vs PulseMCP 17.8k(S20,S21,S22) — 중복·스크레이핑·버전 레코드.
- 보정: 독립 감사 52% dead / 17% production-reasonable(S25, C급이나 StackOne 혹평(S66)과 방향 일치).
  → 실질 가용 코어는 수천 개 단위.
- 클라이언트 지원은 보편(결정적 우위): ChatGPT·Gemini·Copilot·VS Code·Cursor 전부 MCP 클라이언트(S27,S26,S29,S6).
- 채택률 "41–45% 프로덕션"(S24)은 SKEPTIC이 WEAKENED 판정 — 보안 벤더 n=100 단일 서베이, 독립 재현 0. 한정사 필수.
- 충돌 콜아웃 후보: Anthropic "10K+ active"(S6) vs 52% dead 감사(S25) — 'active' 정의 차이.

## KQ3 — 보안 리스크 | 신뢰도: 높음(분류·사고), 중간(규모 추정)
- 공격 클래스 7종: tool poisoning/line jumping(S33,S41), rug pull(S33), cross-server shadowing·간접 주입
  "toxic agent flow"(S32,S34), confused deputy/token passthrough(S35), 공급망/typosquat(S39,S43,S42),
  툴체인 CVE(S31,S40), 무인증 노출(S37).
- in-the-wild 확정 3건: postmark-mcp 백도어(2025-09)(S39), SmartLoader 가짜 Oura(2026-02)(S43),
  Smithery 공급망 침해(2025-10)(S65 — P3 누락분, SKEPTIC 발굴). +Asana 교차테넌트 버그(악용 증거 없음)(S38).
- Critical CVE(야생 악용 미보고): mcp-remote 9.6(S31), MCP Inspector 9.4(S40).
- lab demo로 자주 오인: GitHub MCP(S32), Supabase/Cursor(S34). Amazon Q는 MCP 사건 아님(S44).
- SKEPTIC: "대부분 demo" CONFIRMED with nuance — 야생 사례 분기 1~2건 페이스 증가(S65), NSA CSI(2026-05)가
  비상업 권위 보강(S67). OX "설계 결함" 프레임은 당사자들이 expected behavior로 기각(S64,S42).
- 정량: 1,899개 서버 스캔 — 7.2% 취약, 5.5% tool poisoning(S36); 무인증 노출 1,862대(2025-07, S37) —
  이후 492대 보도(S65)와 시점·방법 다름, 병기 금지.

## KQ4 — 완화 | 신뢰도: 높음(스펙), 중간(보급률)
- 스펙: 2025-06-18 OAuth 2.1+RFC 8707, token passthrough 금지(S35,S45,S2); 2025-11-25 PKCE·CIMD·
  Enterprise-Managed Authorization(XAA)(S3,S56). DCR 비판(S47)→CIMD로 응답(S56) — 시점차 양립. IdP 실보급률 미확인(gap).
- 도구: mcp-scan(S33), mcp-context-protector(S41). 게이트웨이: Kong 3.12(S57), Cloudflare Portals(S46),
  자격증명 브로커링·기능 단위 ACL·감사 로깅(S53) — 전원 벤더 소스, NSA(S67)·Thoughtworks(S63)가 방향 독립 보강.
  "필수"가 아니라 "조직 배포의 사실상 표준 패턴"으로 서술.
- 운영 수칙: 최소권한·read-only 기본·버전 핀닝·신뢰 서버만·인터넷 노출 금지·테넌트 격리 테스트(S32,S34,S39,S31,S37,S38).

## KQ5 — 대안 비교 | 신뢰도: 높음(구조), 중간(실무 수치)
- 층위: function calling=모델 인터페이스, MCP=배포·검색·전송 표준, A2A=에이전트 간(공식 보완 관계, S52).
- Thoughtworks(비벤더 기준선): "MCP by default" 주의 — CLI+구조화 JSON으로 충분한지 먼저 평가(S63).
- 컨텍스트 비용: 툴 정의 550–1,400토큰, 스택이 컨텍스트 25–72% 잠식 사례(S55,S59,S54),
  툴 증가 시 선택 정확도 43%→13.6%(S58, preprint). 완화(코드 실행 98.7%↓ 등)는 벤더 자체 수치(S48,S46).
- OpenAI Apps SDK: 포크 아님(SEP-1865 병합), 단 커머스·CSP 확장은 부분 락인(S69).
- 비교표 축: 표준화 주체/채택 범위/보안 모델/컨텍스트 비용/구현·운영 비용/락인 — 행: MCP, 직접 API, OpenAPI 변환, CLI+Skills, A2A.

## KQ6 — 도입 판단 | 신뢰도: 높음(프레임), 본질적으로 판단
- 지금 도입: 다중 클라이언트 노출, 중앙 감사·자격증명 위임 요건, 3개+ 통합 런타임 선택(S54,S49,S46).
- 대기/최소: 단일 모델·고정 소수 엔드포인트(CLI/직접 API), 신규 구축은 2026-07-28 무상태 스펙 안착 후,
  Roots/Sampling/Logging 의존 설계 금지(S4).
- "MCP 사망" 담론 정리: 로컬 개인 용도 후퇴(CLI/Skills 우위) + 조직 거버넌스 용도 존속 — 양 진영 합의(S60,S61,S63,S49).
  Perplexity 이탈은 사건 실재/추세 증거 부족(S62,S50). Google 이탈 루머는 반증(S68).
- 관찰 지표: 7월 스펙 안착률, CIMD/XAA IdP 구현, 게이트웨이 시장 통합(S53), 이탈 추세화 여부.

## 미사용/저활용 근거 점검
- S7(AAIF 보도), S8~S13(벤더 채택 발표): 타임라인 표에 사용 예정. S14(로드맵), S15(초기 스펙): 배경 인용.
- S23(집계 스냅샷), S28(LF 보도), S30(초기 채택사): 보조 인용. 모두 보고서에 배치 가능 — 큰 공백 없음.
- gap: CIMD/XAA 보급률, AAIF 재단 내부 상세, Smithery 정확한 규모(봇 차단) — 보고서 '불확실' 명시 대상.

## 보고서 아웃라인 (분석 섹션)
1. analysis-1: 표준은 얼마나 단단한가 — 5개 리비전, 무상태 전환, 거버넌스 중립화 (KQ1)
2. analysis-2: 생태계의 실제 크기 — 수만 개 숫자의 해부와 실질 가용 코어 (KQ2)
3. analysis-3: 보안 — 7개 공격 클래스, 실제 사고 3건, 그리고 과장의 해부 (KQ3)
4. analysis-4: 방어 전략 — 스펙 진화, 게이트웨이 패턴, 운영 체크리스트 (KQ4)
5. analysis-5: 대안과의 비교 — 층위가 다른 것들을 한 표에 (KQ5) [비교표는 comparison 섹션]
6. analysis-6: 도입 타이밍 — 지금 vs 7월 이후, 판단 프레임 (KQ6)
