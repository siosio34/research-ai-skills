# Council 적출 — 판정·적용 (Phase 4.5)

리뷰어: grok(primary, 완료) + codex(exhaustive, 백그라운드 웹서치 다수). gemini 미설치.

| # | 유형/심각 | 판정 | 적용 |
|---|---|---|---|
| 1 | factual/high 마이크론 HBM4 물량 미배정·22%는 상한 | **수용** | 차트 figcaption + analysis-3 + 마스터테이블에 "마이크론 인증 O, VR200 물량 미확정(일부 보도 미배정)" 캐비엇. 22%를 '상한 시나리오'로 격하 |
| 2 | missing/high HBM4 스펙 하향·수율 | **수용** | S18(스펙 완화 보도) 전면화 — analysis-3·리스크에 '재스펙·수율' 명시 |
| 3 | logic/high "HBM4 한 줄기" vs 기판 동급 | **수용** | 요약·insight에 계층 명시(1차=HBM4, 2차=패키징/기판) |
| 4 | overclaim/med CPO=Feynman 단정, Rubin Ultra(2027H2) 무시 | **수용(부분)** | "scale-up 광전환은 Rubin Ultra(2027H2)부터 점진→Feynman 확대" 3단으로 완화 |
| 5 | logic/med 내한=단일 인과 | **수용** | "내한 국면과 겹쳐"로 약화, 글로벌 요인 병기. SOX 수치 요검증 표기 |
| 6 | overclaim/med forward 저평가 프레임 | **수용(부분)** | '저평가'→'밸류 논쟁 구간'으로 톤다운 |
| 7 | missing/med 한국수혜=SK+삼성 한정 | **수용** | #1에 흡수(공급 다변화가 한국 프리미엄 깎는 반례 한 줄) |
| 8 | missing/med 10~20MW 정의 불명확 | **수용** | '현재 실가동(건설·계획 제외) 기준' 한정 추가 |
| 9 | factual/med 요검증 7번째 칩(Groq3 LPX) | **수용(헤지)** | "초기 공개 6종, 이후 로드맵 확장"으로 칩 수 단정 회피 |
| 10 | overclaim/low 71% 기준·시점 | **수용(경미)** | "SK 라인 기준" 한정 |

원칙: reviewer의 factual 주장은 lead로만, 원장(S18 등) 우선. 미확인 항목은 .uncertain/단정 회피로 처리(환각 미반영).

## codex 적출 (백그라운드 완료, 5,968 bytes) — 판정·적용
| # | 유형/심각 | 판정 | 적용 |
|---|---|---|---|
| c1 | factual/high NVL144 vs NVL72 | 부분수용 | NVL144는 엔비디아 공식명(GPU 다이 144=72패키지). 카운팅 차이 명시 |
| c2 | factual/high 트랜지스터 336억x2 오류 | **수용** | "336 billion=약 3,360억"으로 정정, x2 삭제 |
| c3 | logic/high 직접공시 정의 vs Bloom 발주 | **수용** | 산일전기·LS ELECTRIC·지엔씨에너지 직접공시→간접/2차 강등 |
| c4 | overclaim/high LG '유일 직접 인증' | **수용** | "협력 보도 확인 후보, 인증 막바지(미완)"로 완화 |
| c5 | overclaim/high 두산 '단독 유력'+직접공시 | **수용** | 두산 직접공시→실적연동, '단독 미확정'으로 |
| c6 | logic/med HBM4 단일 vs BOM 낙수 | **수용** | 요약에 '직접 납품 가시성 기준 1차=HBM4, 2차=BOM' 축 분리 |
| c7 | overclaim/med '한국에 유리하게 설계' 목적론 | **수용** | "한국 위해 설계한 건 아니다" 명시 |
| c8 | factual/med 'Nemotron Alliance' 미확인 고유명 | **수용** | "Nemotron 오픈모델 활용 협력"으로 정정 |
| c9 | overclaim/med 1GW '구상'으로 뭉갬 | **수용** | "공식 발표된 구축 계획, GPU 구매계약 미확인"으로 정밀화 |
| c10 | missing/med TSMC 베이스다이·CoWoS 병목 | **수용** | 리스크에 '대만 패키징 병목' 추가 |

council 최종: grok(10건)+codex(10건) = 2 reviewers, 적용 18건(중복/경미 제외). 환각·미검증 주장은 단정 회피로만 반영.
