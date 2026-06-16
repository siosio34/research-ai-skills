# research-ai-skills

AI 에이전트용 리서치 스킬 모음.

## deep-research-report

키워드/주제를 받아 다관점 딥 리서치를 수행하고, 근거가 인용된 장문 HTML
보고서를 생성하는 Claude Code 스킬. `.claude/skills/deep-research-report/`.

```
사용법 (Claude Code에서):
  /deep-research-report <주제> [언어] [depth: quick|standard|deep] [독자] [분량]
  또는 자연어로: "X에 대해 깊게 리서치해서 보고서 만들어줘"
```

설계 원칙 — 단일 컨텍스트의 토큰 한계를 우회한다:

- **파일이 상태다**: 모든 중간 산출물(브리프, 근거 원장, 관점별 노트,
  종합)은 `research/<run>/`에 파일로 누적된다. 대화가 잘려도 이어서 진행.
- **압축 경계**: 원문 소스는 서브에이전트 컨텍스트 안에만 존재. 경계를
  넘는 것은 근거 원장 엔트리(verbatim 인용 포함)와 250단어 요약뿐.
- **Evidence ledger**: 출처마다 신뢰도 등급(A–D), 주장(claim) 단위 기록,
  상충 표시. 원장에 없는 사실은 보고서에 인용 불가.
- **회의론자 패스**: 반대 근거·리스크·과장 보정 전담 라운드.
- **Council 리뷰(옵션)**: 로컬에 설치·인증된 다른 모델 CLI(codex/grok/gemini)로
  교차 공격 리뷰 — API 키 불필요. 외부 지적은 원장 대조 후 살아남은 것만 반영.
- **리서치 후 아웃라인**: 목차는 계획이 아니라 발견된 것에서 나온다(STORM).
- **결정적 검증**: `scripts/validate_report.py`가 섹션·앵커·인용 무결성·
  분량·플레이스홀더를 기계적으로 검사.
- **자연스러움 패스(한국어)**: Phase 4.6에서 보고서 산문의 "AI 티"(번역투·
  결산 관용구·접속사 남발·리듬 균일성)를 제거 — 아래 humanize-korean 룰셋을
  HTML 안전 in-place로 적용(태그·`[S#]` 인용·수치·고유명사 불변), Phase 5 재검증.

구조:

```
.claude/skills/deep-research-report/
  SKILL.md                       # 오케스트레이션 파이프라인 (Phase 0–5, +4.5/4.6)
  references/evidence-ledger.md  # 원장 포맷, 신뢰도 루브릭, 통합 규칙
  references/html-report.md      # 섹션별 콘텐츠 규칙, 인용/불확실성 마크업
  references/council-review.md   # 교차 모델 리뷰: CLI 탐지, 프롬프트, 판정 규칙
  references/humanize-pass.md    # 한국어 자연스러움 패스 — HTML 안전 규칙, 인용 보존
  assets/report-template.html    # 스타일 포함 HTML 골격
  scripts/validate_report.py     # 보고서 구조 검증기 (stdlib only)
```

참고한 구현: GPT Researcher(소스 큐레이션 기준), langchain
open_deep_research(supervisor→병렬 researcher→압축), dzhng/deep-research
(breadth/depth 재귀), STORM(관점 기반 질문 생성, 리서치 후 아웃라인,
polish 단계), wshuyi/deep-research(파일 기반 fact-card 원장).

## humanize-korean (vendored)

AI가 쓴 한글 텍스트의 "AI 티"(번역투·영어 인용 과다·기계적 병렬·관용구·
피동 남용·접속사 남발·리듬 균일성·이모지/불릿 과다 — 10대 카테고리 40+ 패턴)를
탐지·분류해 내용은 그대로 두고 문체만 자연스럽게 윤문하는 별도 스킬.
[epoko77-ai/im-not-ai](https://github.com/epoko77-ai/im-not-ai)(MIT)를 프로젝트에
포함(vendored)했다. `.claude/skills/humanize-korean/`(+ `humanize`, `humanize-redo`)
와 에이전트 12종 `.claude/agents/*.md`.

```
독립 실행 (임의의 한글 텍스트):
  /humanize-korean <텍스트>            # fast monolith (≤5,000자, 2~3분)
  /humanize-korean <텍스트> --strict   # 5인 파이프라인 (정밀·장문)

deep-research-report 연동:
  한국어 보고서는 Phase 4.6에서 자동 적용 (references/humanize-pass.md).
  HTML·인용을 보존하는 in-place 어댑터로 호출되며, 원 스킬과 달리
  report.html 구조를 깨지 않는다. --no-humanize 로 생략.
```

라이선스: MIT © 2026 epoko77-ai (`.claude/skills/humanize-korean/LICENSE`).
