# VERIFY — GPU 26만장 배분·성격 반증 검증 대장

기준일(accessed): 2026-06-15. 임무: "26만 GPU / 5·5·5·5·6 배분 / 14조원($10B)" 주장을 적극 반증.

---

## 판정: **부분확증 (핵심은 사실이나 정밀도·확정성에서 과장 요소 다수)**

- **확증됨**: 총 "26만(260,000)" 숫자는 엔비디아 공식 뉴스룸 **헤드라인**과 한국 정부(과기정통부·정책브리핑)가 함께 쓰는 공식 수치. 1차 출처로 확인됨. 한국 측 합의 배분 **정부5/삼성5/SK5/현대5/네이버6 = 26만**도 정부·주요지에서 일관.
- **과장/부정확 ①(배분 충돌)**: 엔비디아 공식 본문은 각 주체에 **"up to / as many as"** 상한 표기를 쓰며 SK를 **"최대 6만"**, 삼성을 "각 5만씩(apiece)"으로 적는다. 엔비디아 표기를 그대로 더하면 5+5+6+5+6=**27만**으로, 깔끔한 "26만"은 한국 측 합의·언론 정리치다. "SK 5만"은 한국측 수치, 엔비디아 원문은 "SK 최대 6만". → 단일 확정 배분표라는 주장은 **과장**.
- **과장/부정확 ②(성격)**: "발표"는 **법적 구속 계약이 아니다.** 정부 정책브리핑조차 "단계별로 구입할 것", APEC "기술동맹 **선언**"으로 규정. DART에 단일판매·공급계약 공시 부재. 현대차 등 일부는 명시적 **MoU**, 나머지도 "deploy/plan to deploy/도입할 계획" 의향 표현. → "발표=계약"은 **반증**.
- **확증 불가/약함(금액)**: "14조원/$10B·단가 $70,000"는 엔비디아·정부 1차 출처에 **없음.** Korea Herald 등 언론 추산(최대 $10B, 최대 1억원/개)이며 공식이 아님. → **추정치(과장 위험)**.
- **미확인(집행)**: 2026-06 기준 실제 인도·설치 수량 **공개 없음.** 인도는 2026 시작~2030, 정부는 "차질없는 도입 당부" 단계. 전력만 봐도 2030까지 ~500MW 필요로 잡는 등 다년 분할 집행.

---

## [V1-1] NVIDIA 공식 뉴스룸 — Korea Joins AI Industrial Revolution
- url: https://blogs.nvidia.com/blog/korea-ai-apec-ceo-summit/
- type: vendor (1차, 발표 주체 본인)
- published: 2025-10-31 / accessed: 2026-06-15
- reliability: A
- why-this-tier: 발표 주체 엔비디아의 공식 보도. 단 마케팅 톤·상한 표기 주의.
- claims:
  - C1 [fact]: 헤드라인 verbatim "Samsung, SK Group, Hyundai, NAVER and Korea's government to **deploy 260,000** NVIDIA GPUs". Jensen 발언은 "more than a **quarter-million**".
  - C2 [fact]: 배분 원문 — 정부 "deploy **as many as 50,000**… through cloud providers"; Samsung "AI factories with **up to 50,000** GPUs apiece"; SK "AI factory capable of hosting **up to 60,000** GPUs"; Hyundai "AI factory with **50,000** Blackwell GPUs"; NAVER "adding another **60,000**"; LG 수량 미명시.
  - C3 [fact]: 성격 표현 "to deploy / will deploy / plans to deploy / is adding" — 의향·계획. binding 계약·총액·단가 미기재.
- contradicts: 검증대상의 "SK 5만"과 충돌(엔비디아 원문은 SK 최대 6만). 엔비디아 원문 합산은 27만(50+50+60+50+60)이지 26만이 아님.
- notes: ★핵심★ "260,000" 헤드라인 vs 본문 상한치 합 27만 — 즉 "26만"은 반올림/한국측 합의 정리치, 엔비디아 본문은 "최대" 상한.

## [V1-2] 대한민국 정책브리핑 (korea.kr) — 정부 1차 성격
- url: https://www.korea.kr/news/policyNewsView.do?newsId=148954462
- type: gov (정부 공식 채널) / published: 2025-11경 / accessed: 2026-06-15
- reliability: A
- why-this-tier: 정부 공식 정책 해설. 성격 규정의 1차 근거.
- claims:
  - C1 [fact]: "엔비디아로부터 **26만 장**의 최신 GPU 도입", 정부분 "5만 장".
  - C2 [fact]: 성격 verbatim — APEC "기술 동맹 **선언**", "우리가 준비하면서 **단계별로 구입할 것**". 총액·단가 미기재.
- contradicts: 검증대상의 "확정 계약·발표 즉시 14조" 함의를 반증 — 정부 스스로 단계적 구매로 규정.
- notes: 구속 계약이 아니라 다년 분할 구매 의향임을 정부가 인정.

## [V1-3] 과기정통부 발표 전달 — '소버린 AI'에 GPU 5만 (보안뉴스)
- url: https://m.boannews.com/html/detail.html?idx=140097
- type: news(정부 발표 전달) / 2025-10-31 / accessed 2026-06-15 / reliability: B
- why-this-tier: 정부 발표 2차 전달. 정부분 5만·26만 합산 확인.
- claims: C1 정부 5만개 도입 추진. C2 공공·민간 합산 26만 이상. C3 클라우드 파트너 Blackwell 1.3만 초기.
- contradicts: 없음. notes: 정부분 5만은 V1-1과 정합.

## [V1-4] Korea Herald — Korea secures 260,000 Nvidia GPUs
- url: https://www.koreaherald.com/article/10606193
- type: news / 2025-11경 / accessed 2026-06-15 / reliability: B
- why-this-tier: 영문 주요지. 배분·성격 교차.
- claims:
  - C1 [fact]: "Nvidia **will supply** 260,000". 배분 정부5/삼성5/SK5/현대5/네이버6만.
  - C2 [fact]: NAVER Cloud 부분은 **MoU**로 언급, 나머지는 "will deploy/will establish" 미래형. **총액·단가·인도일정 미기재**(이 기사엔 없음).
  - C3 [fact]: 설치량 65,000 → 300,000+ 전망.
- contradicts: "$10B/14조"가 이 기사에 없음 — 금액은 별도 추산임을 시사.
- notes: SK를 5만으로 적는 한국측 정리치 채택. 성격은 supply 계획.

## [V1-5] How 260,000 chips could redefine Korea's AI (Korea Herald, P1-6 기존)
- url: https://www.koreaherald.com/article/10606845
- type: news / 2025-11초 / accessed 2026-06-15 / reliability: B
- claims: C1 딜규모 "**최대** $10B", 단가 "**최대** 1억원($70,000)". C2 인도 2026 시작~2030. C3 binding/MOU 성격 미명시("plan to secure").
- contradicts: "14조/$10B 확정"을 약화 — "최대(up to)" 추산이며 단가도 상한 가정.
- notes: ★금액 주장의 유일한 출처가 언론의 "최대" 추산. 26만×$70,000≈$18.2B이 아니라 $10B로 적는 것 자체가 단가·물량 가정의 불확실성 방증.

## [V1-6] 헤럴드경제 — 배경훈 부총리·젠슨 황 면담 (집행 상태)
- url: https://biz.heraldcorp.com/article/10766420
- type: news / 2026-06-08 / accessed 2026-06-15 / reliability: B
- claims: C1 2026-06-08 면담. C2 "약속한 26만장 도입"의 "**차질없는 도입 당부**"(이행 중·완료 아님). C3 차세대 Vera Rubin AI팩토리 연내 추진 요청.
- contradicts: "이미 26만 인도됨" 함의를 반증.
- notes: ★2026-06 기준 실제 인도·설치 수량 비공개. 당부·요청 단계.

## [V1-7] 전력 관점 집행 분할 — GPU 26만 가동 전력 (YTN/매하경)
- url: https://m.science.ytn.co.kr/program/view_today.php?s_mcd=0082&key=202601131101017390
- type: news / 2026-01 / accessed 2026-06-15 / reliability: C
- claims: C1 26만장 2030까지 들어와도 ~500MW 필요, 12차 전력수급계획에 반영 추진.
- contradicts: 없음. notes: 정부도 2030까지 다년 유입 전제 — 즉시 집행 아님.

---

## 미확보/갭
- 엔비디아 뉴스룸·정부 어디에도 **총액·단가 공식 수치 없음** → 14조/$10B는 전부 언론 추산.
- DART 단일판매·공급계약 공시 **부재 추정**(binding 아님 정황).
- 2026-06 실제 인도·설치 수량 **미공개**.
