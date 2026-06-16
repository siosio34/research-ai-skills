# 실험 프롬프트 — deep-research-report 스킬 A/B 비교 + 대회용 증명 앱

> 사용법: 새 세션에서 이 파일을 그대로 실행 지시한다.
> 예) "research/_experiment-prompt.md 를 읽고 처음부터 끝까지 실행해."
> 이 프롬프트는 자체완결이다. 이전 대화 맥락에 의존하지 않는다.

## 목적
동일 주제에 대해 (A) 스킬 미사용 단일 답변과 (B) deep-research-report 스킬
실행 결과를 같은 조건에서 비교하여, 소요시간·글자수·인용수·출처 다양성·차트수 등
다차원 메트릭으로 스킬의 효과를 "정직하게" 증명하는, **Vercel 배포용 React 앱**
(comparison-app)을 만든다. 대회 제출용이므로 차별화 지표를 잘 보이게 하되,
심사에서 방어 가능해야 한다.

## 주제 (TOPIC) — 둘 중 하나, 기본값 첫 번째
TOPIC = "엔비디아 젠슨 황 방한(내한)의 배경·발언·한국 산업에 대한 의미"
# 대안: "엔비디아 베라 루빈(Vera Rubin) 차세대 데이터센터/플랫폼"
# 내한 주제는 신규 yt-dlp 영상 자막 기능을, 베라 루빈은 정량 차트/수치를 잘 보여줌.

## 공정성·정직성 규칙 (최우선 — 모든 단계에 적용)
- A와 B는 같은 주제·같은 언어(한국어)·같은 날 실행한다.
- 측정 가능한 메트릭은 실제로 측정해 기록한다. 측정 불가/추정치는 "추정" 또는
  "측정불가"로 라벨링하고 측정 방법을 방법론에 남긴다. 어떤 숫자도 지어내지 않는다.
  앱 UI의 모든 수치는 metrics.json에서만 온다(하드코딩 금지).
- 결과가 스킬에 불리하게 나와도(토큰·시간이 큼 등) 그대로 보고한다. 불리한 지표를
  삭제하지 말고 2차 티어로 내린다. 체리피킹은 심사 감점 요인이다.
- "차별화를 잘 보이게"는 위계·시각화로 하는 것이지, 숫자 부풀리기가 아니다.

## 작업 디렉토리
research/_experiment-<YYYYMMDD>-<slug>/ 를 만들고 모든 중간 산출물과 metrics.json을
여기 저장한다(컨텍스트가 압축돼도 파일에서 복구 가능하게).

---

## PHASE 0 — 환경 기록
- `git rev-parse --short HEAD`로 현재 스킬 버전을, `date`로 실험 시작 시각을 기록.
- metrics.json 초기화: {topic, skill_version, date, baseline:{}, skill:{}, qualitative:[]}.

## PHASE A — 베이스라인 (스킬 "미사용")
- /deep-research-report 를 절대 호출하지 말 것. 서브에이전트·증거 렛저·다단계
  파이프라인 없이, 한 번의 컨텍스트에서 이 주제에 대한 한국어 분석 답변을 쓴다.
  웹 검색은 평소처럼 몇 번 정도만 허용(파이프라인 없음). 이게 "안 썼을 때"다.
- `date +%s`로 시작/종료를 찍어 소요시간(초)을 기록. 결과를 baseline.md로 저장.
- 측정(실측): 글자수(`wc -m`, 공백 제외 한글 자 포함), 인용수(본문 출처 링크/각주),
  출처수, 출처 type 종류수, 도구 호출수(웹검색/페치).
  토큰은 단일 답변이므로 출력토큰≈(글자수/3.5)로 "추정"만 기록 + "정확치는 이 단계
  직후 /cost 로 확인" 주석.
- metrics.json의 baseline 채우기.

## PHASE B — 스킬 "사용"
- 같은 TOPIC으로 /deep-research-report 를 실제로 끝까지 실행한다(신규 yt-dlp 영상 자막
  포함, 전 단계: fan-out → skeptic → consolidate → gap loop → write → council →
  humanize → validate).
- `date +%s`로 시작/종료 → 소요시간(초).
- 측정(가능한 것 전부 실측):
  - report.html 글자수: validate_report.py의 자(字)/어절 출력값 사용
  - S# 인용수, references 출처수, evidence/ledger.md 출처수
  - 출처 type 종류수와 분포(news/paper/vendor/data/video…), tier A/B 비율
  - 차트 수, perspective 수, uncertainty callout 수, 비디오 transcript 사용수(type: video)
  - 서브에이전트 수, 각 Agent 결과의 subagent_tokens 합계(=측정된 토큰),
    총 웹 fetch 수, gap-loop 라운드 수, council/gather-lane 실행 여부
- metrics.json의 skill 채우기.

## PHASE C — metrics.json 데이터 계약 + 차별화 점수
1) 모든 측정값을 {value, measured:true|false, note?} 형태로 확정한다. 스키마:
```
{
  "topic":"...", "skill_version":"<git rev>", "date":"YYYY-MM-DD",
  "baseline": { "runtime_sec":{}, "chars":{}, "chars_nospace":{}, "citations":{},
                "sources":{}, "source_types":[], "tool_calls":{},
                "est_output_tokens":{value, measured:false, note} },
  "skill": { "runtime_sec":{}, "chars":{}, "chars_nospace":{}, "citations":{},
             "references":{}, "ledger_sources":{},
             "source_type_dist":{"news":n,"paper":n,"vendor":n,"data":n,"video":n,...},
             "tier_ab_ratio":{}, "charts":{}, "perspectives":{}, "uncertainty_callouts":{},
             "video_transcripts":{}, "subagents":{}, "subagent_tokens_total":{value,measured:true},
             "web_fetches":{}, "gap_rounds":{}, "council":"...", "gather_lanes":"..." },
  "qualitative": [ {"question":"...","baseline_answer":"...","skill_answer":"...",
                    "skill_citations":["S3","S11"]} ],   // 핵심 질문 3개
  "differentiators": { "lead":[], "secondary":[] }
}
```
2) 각 메트릭의 우위 배수(B/A) 또는 Δ를 구해 내림차순 정렬 → differentiators에 저장.
   - 측정값(measured:true)만 lead 후보. 분모 0이면 "∞배" 금지 → "0 → N (신규 확보)".
   - 파생 효율 지표도 계산(정직하고 스킬에 유리):
     · 검증가능성 = [S#] 달린 문장 / 전체 주장 문장 비율
     · 출처 type 커버리지(가짓수), tier A(1차출처) 비율
     · 산출 효율 = 인용 1건당 토큰, 출처 1건당 토큰
   - 상위 4~5개 = lead[], 나머지 = secondary[].

## PHASE D — 디자인 & 빌드 (taste 스킬 + Vercel 배포용 앱)
1) 디자인 방향: 먼저 `design-taste-frontend` 스킬을 호출해 디자인 방향(레이아웃·
   타입스케일·팔레트·모션 원칙)을 잡는다. 목표 = "AI 티 안 나고 가시성 높은, 절제된
   에디토리얼/데이터 저널리즘 룩".
2) 앱 위치/스택: research/_experiment-.../comparison-app/ 에 새 앱 생성(기존 report-app은
   건드리지 않음). 검증된 동일 스택을 따른다:
   - Vite + React 19 + TypeScript + Tailwind v4
   - framer-motion, recharts(차트), lucide-react(아이콘)
   - 추가 설치: gsap(+ScrollTrigger), shadcn/ui(Vite 모드)
   - Vercel 정적 배포(Next.js 불필요). output: dist.
3) 데이터: comparison-app/src/data/metrics.json 에 PHASE C 파일을 복사하고 TS 타입을
   만들어 import. UI의 모든 숫자는 이 파일에서만. measured:false엔 shadcn Badge로 "추정",
   true엔 "측정".
4) 화면 구성 — "차별화 우선" 정보 위계(단일 스크롤리텔링 페이지):
   - 히어로: 가장 큰 우위 배수 1개를 초대형 숫자로(count-up) + 주제 + 한 줄 결론.
     예) "출처 다양성 ‧ 1종 → 7종".
   - 리드 지표 섹션(풀블리드, 한 화면 한 메시지): lead[] 4~5개를 큰 카드로 상단.
     스크롤 진입 시 count-up + 막대 grow. 우위=강조색, 비용=중립색으로 색 인코딩.
   - "다채로움" 차트: 출처 type 분포(A vs B) + 핵심 배수 다이버징 차트(recharts).
     모든 수치 출처는 캡션에 명시.
   - 효율 지표 섹션: 검증가능성·tier A 비율·인용당 토큰 등 파생 지표. 토큰을
     "많이 씀"이 아니라 "검증된 산출로 잘 바꿈"으로 보여준다.
   - 정성 비교: 핵심 질문 3개 A답 vs B답 좌우 카드, B는 [S#] 표기.
   - 비용 트레이드오프(약점 슬라이드 아님 → "투자 대비 산출/ROI" 프레임): 절대값
     (총 토큰·총 시간)은 표에 그대로 두되 효율 지표와 나란히 맥락화.
   - 전체 지표 표: secondary[] 포함 모든 메트릭을 하단 표로. 숨기지 않는다.
   - 방법론 푸터: 측정 방법, 추정/측정불가 항목, 스킬 버전·실험일시·baseline 정의.
5) 모션 규율("적당히" = 의미 있는 곳만):
   - GSAP ScrollTrigger: 섹션 진입 reveal, 차트 막대 grow-on-scroll, 숫자 count-up.
   - framer-motion: 카드 hover/stagger 등 마이크로 인터랙션.
   - 전부 은은하게(과한 패럴랙스·바운스 금지). prefers-reduced-motion 존중(감소 모드엔
     애니메이션 끄고 최종 상태). 모션이 가독성을 해치지 않게.
6) 안티-슬롭 자가검증(taste 스킬 기준): 제너릭 그라데이션 히어로/이모지 불릿/균일한
   카드 나열/의미 없는 글래스모피즘 금지. 진짜 타입 위계, 비대칭 여백, 절제된 팔레트,
   목적 있는 모션만.
7) 방어가능성 가드(심사 대비):
   - 리드로 강조한 모든 수치는 호버/클릭 시 "어떻게 측정했는지"가 보이게(툴팁 또는
     방법론 앵커). 심사위원이 근거를 즉시 확인 가능해야 함.
   - 불리/동률 지표 삭제 금지(secondary 티어로). 추정치는 리드 통계에서 빼거나 "추정"
     배지를 크게. 토큰 우위 주장은 측정된 subagent_tokens 한정.
   - 배수 표기는 정직하게: 0 분모는 "신규 확보", 소수 차이는 배수 대신 Δ.
8) 빌드 게이트: `cd comparison-app && npm install && npm run build` 가 에러 없이
   통과해야 한다(타입·린트 포함). 통과할 때까지 수정.

## PHASE E — 배포 안내 & 보고
- 자동 배포하지 말 것. 빌드 산출물 경로와 함께 Vercel 배포 방법만 안내(`vercel` CLI 또는
  깃 푸시 후 Vercel 임포트; 정적 SPA, output: dist).
- 사용자 보고: comparison-app 경로, 빌드 성공 여부, 핵심 결과 표(3~5줄), 가장 큰 격차
  메트릭, 로컬 미리보기 명령(`npm run dev`), 배포 다음 단계.
```
