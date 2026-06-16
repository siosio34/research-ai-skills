# deep-research-report 개선 제안 — 다른 리서치 스킬에서 배운 것

> **상태(2026-06-15): P0 3건 스킬에 반영 완료.**
> - P0-1 엔티티 스윕 → `SKILL.md` Phase 0 step 4 + Phase 1 "Entity-sweep subagents" + `references/html-report.md` "Entity master table".
> - P0-2 JSONL 원장 + 미인용율 게이트 → `SKILL.md` Phase 3 step 1·1a + `references/evidence-ledger.md` "JSONL ledger option".
> - P0-3 수집단계 멀티모델 lane → `SKILL.md` Phase 1 "Multi-model gather lanes" + `references/html-report.md` 방법론 푸터(`gather-lanes:` 기록).
> P1·P2는 미반영(요청 시 진행).


작성 2026-06-15. 이번 엔비디아 수혜주 run에서 실제로 겪은 약점 + 다른 5개 리서치 스킬
(`multi-model-deep-research`, `korea-idea-validator`, `last30days`, `app-review-insights`,
`lazyweb-design-research`)을 대조해 도출. 우선순위 P0(큰 효과·낮은 비용) → P2.

---

## 이번 run에서 실제로 드러난 약점 (제안의 근거)
1. **동적 데이터 벽** — P9/GAP 정량 관점이 KRX·FnGuide·DART 원문(JS 렌더)에 WebFetch로 못 들어가
   2차 집계 매체에 의존, 주가·시총·PER에 ±오차. "선반영" 판단의 토대가 약해짐.
2. **모은 자료의 절반을 안 씀** — 172개 중 89개가 본문 미인용(orphan). 폭은 넓혔는데 논증에 안 붙음.
3. **종목(엔티티) 커버리지 누락** — 관점은 '각도'라서 후보 종목을 전수 훑지 않음. 1차 정리가
   No-Skill(30종목)보다 종목 카탈로그가 빈약 → 확장 5개 run을 따로 돌려 90+ 스크리닝해야 했음.
4. **센티먼트가 1차 신호 확보 실패** — P13이 Grok→X 네이티브 도구 미노출로 언론 보도(2차)로 후퇴.
5. **인과 과장이 초안에 침투** — "6월 급락 주범=매크로", "26만 vs 27만" 같은 과단정이 초안에 들어가
   Phase 4.5 외부 council(codex·grok)에서야 잡힘.
6. **수집 단계가 단일 모델** — 14개 관점 전부 같은 모델(claude). 모델 다양성은 review에서만 작동.

---

## P0 — 큰 효과, 지금 바로 넣을 만함

### P0-1. 엔티티 전수 스윕(entity sweep) 패스 추가  ← 이번 run의 #3
"수혜주/경쟁제품/대안/벤더 목록"처럼 **카탈로그형 토픽**에서는 관점(각도) 분해만으로 누락이 생긴다.
- **수정**: Phase 0에 토픽 유형 분기 추가. 토픽이 "X 수혜주", "Y 대안 비교", "Z 벤더 지도"류면
  관점 팬아웃과 별도로 **엔티티 스윕 전담 서브에이전트 1~2개**를 의무 배치 — 카테고리별로
  후보 엔티티를 전수 나열하고 각각 [직접근거/실적/간접/테마] 등급. 산출물은 보고서의
  "마스터 테이블"로 직결(이번에 사후 추가한 표 2를 처음부터 만들게).
- **차용**: `app-review-insights`의 "전수 수집 후 통계 먼저"; `lazyweb`의 "경쟁사 먼저 식별".

### P0-2. 증거 원장을 JSONL로  ← 이번 run의 #2
markdown 원장은 통합 때 정규식 파싱이 필요하고 dedup·커버리지 측정이 어렵다.
- **수정**: `evidence/*.md` 대신(또는 병행) `evidence.jsonl` 한 줄=한 소스 객체
  (id,url,tier,type,published,claims[],used_by[]). 통합 스크립트가 URL dedup·글로벌 번호·
  **커버리지 지표("수집 N개 중 본문 인용 M개, 미인용 K개")**를 자동 출력.
- **새 게이트**: 미인용율이 높으면(예: >40%) "폭만 넓히고 안 썼다"는 신호 → Phase 4에서 미인용
  소스를 본문에 흡수하거나 의식적으로 버리고 그 이유를 로그. (이번 run은 89/172=52%였음.)
- **차용**: `multi-model-deep-research`의 `evidence.jsonl` 계약.

### P0-3. 수집 단계 모델 다양화(멀티모델 lane)  ← 이번 run의 #5,#6
council을 review에만 쓰지 말고 **수집부터** 모델을 섞는다.
- **수정**: 핵심 관점 일부(특히 회의론·정량·이벤트 팩트체크)를 codex/gemini lane으로도 병렬 수행하고
  교차 비교. 서로 다른 모델은 다르게 틀리므로 "6월 급락 인과", "26만/27만" 같은 과단정을 초안 이전에
  걸러낸다. CLI 없으면 degraded 모드로 명시 강등.
- **차용**: `multi-model-deep-research`의 3모델 병렬 lane + mandatory healthcheck.

---

## P1 — 분명한 개선, 약간의 설계 필요

### P1-1. 1차 데이터 커넥터(스크립트) 도입  ← 이번 run의 #1
WebFetch로 못 뚫는 동적 소스를 스크립트로 친다.
- **수정**: `scripts/`에 토픽군별 fetch 추가 — 한국 주식이면 DART OpenAPI(공시·재무),
  시세/지표 API; 거시면 FRED/ECOS; 에너지면 IEA/EIA. 정량 관점이 이 스크립트를 먼저 돌려
  A급 1차 수치를 확보한 뒤 서술. 못 구하면 "1차 실패, 2차 유지"를 표준 문구로.
- **차용**: `last30days`(플랫폼별 스크립트 fetch), `app-review-insights`(API fetch→stats),
  `lazyweb`(전용 DB+웹 혼합).

### P1-2. 역할 분리 council + 피어 랭킹(Karpathy llm-council)  ← 이번 run의 #5
지금 council은 "이 보고서를 공격하라" 단일 프롬프트. 더 구조화하면 더 잡는다.
- **수정**: Phase 4.5를 3단계로 — ① 역할별 독립 1차 의견(예: 회의적 투자자·정량 검증가·
  도메인 전문가·반대 시나리오), ② 익명 피어 랭킹, ③ chair 종합. 가능하면 역할마다 다른 모델.
- **차용**: `korea-idea-validator` Stage 4(llm-council 8역할 + chair).

### P1-3. 증거 클래스에 'assumption'·'judgment' 명시 분리  ← 전반
지금 fact/sentiment/forecast 3종. council 의견·페르소나·추정이 사실로 새는 걸 막는 칸이 없다.
- **수정**: 클래스에 `[assumption]`(그럴듯하나 미검증)·`[judgment]`(모델/council 판단) 추가하고
  보고서에서 시각적으로 구분(이미 .uncertain/.conflict 있음 → .assumption 콜아웃 추가).
- **차용**: `korea-idea-validator`의 5개 증거 클래스 가시 분리.

### P1-4. 질문별 수용 기준(acceptance) + 게이트  ← 수렴 품질
지금 gap loop는 전역 "dry"로 멈춤. 질문마다 "무엇이 있으면 답된 것"이 없다.
- **수정**: Phase 0의 key question마다 `acceptance_evidence`(예: "1차 출처 2개 이상 + 반대 근거 1개")를
  적고, Phase 3에서 미충족 질문은 명시 게이트로 표시 → 그 질문만 타깃 재팬아웃. 전역 dry보다
  누락을 정확히 가리킴.
- **차용**: `multi-model-deep-research`의 subquestion DAG + `acceptance_evidence`,
  `korea-idea-validator`의 단계 게이트.

---

## P2 — 토픽 따라 선택 적용

### P2-1. 멀티플랫폼 센티먼트 스크립트  ← 이번 run의 #4
- **수정**: 시장/소비자/정치 토픽에서 Reddit·X·YouTube·HN·종토방 등 스크립트 수집 + 인게이지먼트
  가중. Grok 미가용 시의 1차 신호 공백을 메움. 표본(N·플랫폼·기간) 메타 필수, 조작 플래그.
- **차용**: `last30days` 전체.

### P2-2. 통계 먼저, 원문 나중(quant pre-pass)
- **수정**: 정량 토픽에서 코퍼스 통계(분포·추세·상위 인용)를 먼저 계산하고 그 다음 표본 정독 →
  체리피킹 감소, 인용 대표성↑. 모든 인용에 메타(날짜·출처·등급) 부착 강제.
- **차용**: `app-review-insights`(stats-first + 인용 귀속 규율).

### P2-3. 페르소나 패널(합성 수요 검증)
- **수정**: 소비자/제품 토픽에서 합성 페르소나 패널로 수요·반발을 구조화(반드시 synthetic 표기).
  주식 토픽엔 부적합하나 제품·서비스 리서치에 유효.
- **차용**: `korea-idea-validator` Stage 3(Nemotron-Personas-Korea).

---

## 한 줄 요약
이번 run의 결론적 교훈은 셋이다 — (1) **카탈로그형 토픽엔 엔티티 전수 스윕이 관점 분해만큼 중요**하고
(P0-1), (2) **모델 다양성을 review가 아니라 수집부터** 써야 과단정을 초안 전에 거르며(P0-3),
(3) **동적 1차 데이터는 WebFetch가 아니라 스크립트 커넥터**로 쳐야 정량의 토대가 단단해진다(P1-1).
나머지(JSONL 원장·역할분리 council·acceptance 게이트)는 이미 좋은 파이프라인을 더 측정가능·재현가능하게 만든다.
