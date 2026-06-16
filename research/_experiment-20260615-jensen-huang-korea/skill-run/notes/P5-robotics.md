# P5 — 로보틱스·자율주행·모빌리티 Notes

learnings:
- "칩을 넘어 로봇으로"의 실체는 두 층위로 갈린다. (1) **확정된 인프라 계약**: 2025-10-31 경주(APEC 계기) 발표된 현대차-NVIDIA 블랙웰 GPU 5만 개 + 약 30억 달러 투자 + 시설 3종(현대차 Physical AI Application Center, NVIDIA AI Technology Center, 지역 데이터센터)은 정부 MOU까지 동반된 구속력 있는 계약 [P5-1, P5-2]. (2) **6월 방한의 추가분은 대부분 비전 공유**: 2026-06-08 정의선-Huang 양재 회동은 새만금 'AI 밸리' 구상 논의·협력 방향 합의일 뿐, 신규 투자규모·일정은 미발표 [P5-3].
- 현대차 협력의 기술 스택은 명확: 자율주행=DRIVE AGX Thor(안전인증 DriveOS), 스마트팩토리=Omniverse 디지털트윈, 로보틱스=Isaac Sim 검증·모션플래닝, 모델학습=DGX. 5만 GPU로 '통합 AI 모델'(차량 내 AI·자율주행·생산효율·로보틱스)을 공동 개발·검증·실증한다는 게 협력의 골자 [P5-1, P5-2].
- 휴머노이드(보스턴다이내믹스 아틀라스)는 NVIDIA 발표문에는 없는 별도 트랙이지만, 실제로는 NVIDIA(컴퓨트: Jetson Thor)·구글 딥마인드(두뇌: Gemini Robotics)·보스턴다이내믹스(몸체)·현대 공장(수요처)의 4각 분업 구조. 아틀라스는 2028 조지아 공장 투입, 연 3만 대 생산능력 목표 [P5-7, P5-8].
- 두산은 현대차와 별개의 또 다른 한국 피지컬 AI 축. 두산로보틱스가 Isaac Sim/Lab·Cosmos·Newton·Jetson Thor로 'Agentic Robot OS'를 만들고, 디팔레타이징·정밀 샌딩에 적용. 두산에너빌리티(전력: SMR·터빈·연료전지)와 전자BG(소재: CCL)까지 그룹 차원 수직 결합 — NVIDIA의 '제조+전력+소재' 한국 허브 서사의 전형 [P5-5, P5-6].
- 자율주행은 E2E→VLA(Vision-Language-Action) 패러다임 전환이 핵심. NVIDIA AlphaMayo(CES 2026)는 인과추론으로 블랙박스 문제를 완화. 단 현대차의 AlphaMayo 채택은 미확정이고 자체 Atria AI(200여 대, 2026 하반기 광주)와 병행 [P5-9].

why NVIDIA frames Korea as physical-AI/manufacturing hub:
- Huang의 프레이밍 — "반도체에 팹이 필요했듯 AI엔 AI 팹이 필요하다", "로봇은 AI 팩토리를, 인간은 클라우드를 필요로 한다" [P5-4]. 한국의 강점(세계적 제조 데이터·자동차/조선/중공업 생산 현장)을 NVIDIA 컴퓨트와 결합하면 임바디드 AI의 학습·실증 데이터 거점이 된다는 논리. 현대(모빌리티+휴머노이드)·두산(산업로봇+전력+소재)이 이 서사의 실물 근거.

firm commitments (구속력/구체성 높음):
- 현대차-NVIDIA 5만 블랙웰 GPU, 약 30억 달러, 시설 3종, 정부 MOU (2025-10-31, 경주) [P5-1, P5-2].
- 블랙웰 GPU 5만 개는 2025-10 이미 구매 완료, 새만금 9조 원 단계적 투자 [P5-9].
- DRIVE AGX Thor·Omniverse·Isaac Sim 채택은 발표문에 제품명까지 명시 [P5-1].

aspirational / MOU-level (목표·논의 수준):
- 6월 방한의 새만금 AI 밸리 추가 협력 — 투자규모·일정 미발표 [P5-3, P5-4].
- 두산 로봇 솔루션 2027·산업용 휴머노이드 2028 '목표', 제품 출시 확정일 없음 [P5-5, P5-6].
- 현대 아틀라스 2028 공장 투입·연 3만 대 — 계획 [P5-7, P5-8].
- 현대차 AlphaMayo 채택 여부 미확정 [P5-9].

open follow-ups:
- 6월 방한에서 '논의'된 새만금 AI 밸리에 NVIDIA가 지분/투자로 직접 참여하는지 — 현재는 GPU 공급자 + 비전 파트너 수준만 확인됨.
- 두산-NVIDIA 협력의 구속력 문서(계약 vs LOI/MOU) 원문 미확인.
- 현대차 자율주행에서 NVIDIA AlphaMayo vs 자체 Atria AI의 최종 채택 구도.
- 5만 GPU AI 팩토리의 물리적 위치·가동 시점(새만금 vs 기존 데이터센터) 구체 일정.

KEY QUESTION 답:
Q5 (칩 너머 협력의 실체): **실체는 인프라 계약 1건 + 다층 비전 협약의 혼합.** 확정된 것은 현대차-NVIDIA의 5만 블랙웰 GPU·30억 달러·시설 3종(정부 MOU 동반, 2025-10). 그 위에 자율주행(DRIVE AGX Thor/VLA), 스마트팩토리(Omniverse), 산업로봇(Isaac Sim), 휴머노이드(아틀라스+Jetson Thor+Gemini Robotics), 두산 그룹 수직결합이 얹힌다. 다만 6월 방한 추가분(새만금 AI 밸리, 두산 로봇 상용 일정, 아틀라스 양산)은 대부분 목표·논의 수준이다. NVIDIA의 역할은 '몸체·두뇌'가 아니라 그 아래 컴퓨트/플랫폼 레이어(GPU·Isaac·Omniverse·Drive·Jetson) 공급자이며, 한국 제조업을 임바디드 AI 학습·실증 데이터 허브로 묶으려는 서사가 본질.
