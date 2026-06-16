# 00-brief — 엔비디아 젠슨 황 방한의 배경·발언·한국 산업에 대한 의미

## Locked inputs
- topic: 엔비디아 젠슨 황 방한(내한)의 배경·발언·한국 산업에 대한 의미
- language: 한국어 (고정)
- depth: deep (고정) — 13 perspectives + skeptic + verifiers + gap loop
- audience: 반도체/AI 산업 실무자·투자자·정책 담당
- recency: ON (tech/market/news) — 최근 12~18개월, 모든 주장 날짜 명기. 2025-10 APEC 방한과 2026-06 방한을 구분.
- length: long-form, no cap

## 확장 키워드
- 젠슨 황 / Jensen Huang / 황런쉰 / NVIDIA CEO
- 방한 / 내한 / Korea visit / APEC 경주 2025 / GTC 타이베이 2026 후 방한 2026-06
- HBM / 고대역폭메모리 / HBM4 / 삼성전자 / SK하이닉스 / 슈퍼을 / More HBM
- 소버린 AI / sovereign AI / AI 팩토리 / AI factory / 블랙웰 / Blackwell / 베라루빈 Vera Rubin
- GPU 26만장 / 25만 GPU / 한국 인프라·기술 발전 AI 이니셔티브
- 현대차 / 정의선 / 자율주행 / 로보틱스 / 두산 / 네이버클라우드 / LG
- 코스피 / 수혜주 / AI 버블 / 공급망 종속 / R&D 센터

## 핵심 질문 (key questions)
1. 방한은 언제·누구를 만나·무엇을 합의했나 (팩트/타임라인, 2025 vs 2026 구분)?
2. 황이 실제로 한 발언의 핵심 메시지는 무엇인가 (원문/키노트 기준)?
3. HBM·메모리 산업에 어떤 의미인가 (삼성·SK하이닉스 '슈퍼을' 격상이 실제인가)?
4. AI 인프라/소버린 AI/AI 팩토리 측면의 의미와 GPU 공급 규모의 정확한 수치는?
5. 로보틱스·자율주행·R&D 등 칩 너머 협력의 실체는?
6. 한국 증시·거시·수혜주에 미친 영향은 (측정 가능한가)?
7. 리스크·비판: 엔비디아 의존 심화·AI 버블·공급망 종속의 근거는?
8. 글로벌 맥락에서 한국 방문의 상대적 위상은 (대만/일본 대비)?

## Topic-type 판정
- catalog-shaped 아님(사건·분석 토픽). 단, "한국 산업 의미"에 수혜 기업·공급망이 포함 → 전담 entity-sweep 대신 P3/P6/P13에 공급망·수혜주 enumeration 흡수.
- video 1차기록 강함(키노트·인터뷰·기자회견) → yt-dlp transcript 적극 사용(P2, P5).

## Perspectives (13)
- P1 사건·타임라인·팩트체크 — 방한 일정/회동 대상/합의 항목, 2025-10 vs 2026-06 구분, 수치 검증
- P2 발언 분석(영상 1차기록) — 황의 키노트/기자회견/인터뷰 원문, yt-dlp transcript
- P3 HBM·메모리 — 삼성·SK하이닉스, More HBM, 슈퍼을 격상의 실체, HBM4 공급
- P4 AI 인프라·소버린 AI·AI 팩토리 — GPU 공급 규모, 데이터센터, 정부 이니셔티브
- P5 로보틱스·자율주행·모빌리티 — 현대차·두산, 피지컬 AI (영상 보조)
- P6 거시·증시·수혜주 — 코스피, 시총, 수혜주 enumeration, 측정 가능성
- P7 정책·정부·소버린 AI 거버넌스 — 한국 정부 AI 3대 강국, 규제·통상
- P8 리스크·비판·회의론(skeptic-aligned) — AI 버블, 의존 심화, 공급망 종속
- P9 글로벌 비교·맥락 — 대만/일본/미국 대비 한국 방문 위상, APEC 연속성
- P10 R&D 센터·인재·생태계 — 한국 R&D 거점, 채용, 스타트업
- P11 정량/데이터(수치 전담) — GPU 수량·투자금액·HBM 시장규모·점유율, 모든 숫자 검증
- P12 센티먼트 — 한국 대중·투자자·업계 반응 (X/커뮤니티/언론 논조)
- P13 2차효과·누가 잃나 — 경쟁사(인텔·AMD·구글TPU), 전력/인프라 부담, 소외층

## Diversity 설계
- 반대/하방 전담: P8(회의론), P13(2차효과/패자)
- 비교/아날로그: P9(글로벌·APEC 연속성)
- 시간지평 분리: P1(단기 이벤트) vs P3/P4(구조적)
- 정량 전담: P11
- 센티먼트: P12 (reflexive 시장 토픽 → 필수)

## Entity-sweep plan
- 별도 sweep 에이전트 생략, P6에 수혜주/공급망 enumeration(연결강도 사다리: 직접합의/공시 → 실적연동 → 간접/2차 → 테마) 흡수.

## Live signals
- Grok→X 센티먼트: P12에 시도(가능 시), 불가 시 언론 논조로 대체·skip 기록.
- Polymarket: 해당 resolvable 시장 거의 없음 → skip 기록 예정.

## Gather lanes
- 외부 CLI(codex/gemini/grok) 탐지 후 가능하면 P1(팩트)·P11(정량)·P8(skeptic) 교차. 불가 시 single-model 기록.
