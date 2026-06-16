# P8 — 소버린 AI·수요측 한국 수혜주 (Evidence Ledger)

기준일: 2026-06-15 / 관점: 수요측(클라우드·통신·SW), 소버린 AI, 젠슨 황 내한 발표의 구속력

## Sources

- **S-P8-01** NVIDIA Newsroom, "NVIDIA, South Korea Government and Industrial Giants Build AI Infrastructure and Ecosystem" (2025-10-30). 1차/기업 보도자료. https://nvidianews.nvidia.com/news/south-korea-ai-infrastructure
- **S-P8-02** NVIDIA Newsroom, "SK Telecom and NVIDIA Build AI Infrastructure to Power Korea's AI Innovation" (2025-10). 1차. https://nvidianews.nvidia.com/news/sk-telecom-ai-infrastructure
- **S-P8-03** 다음/연합 "젠슨 황 깜짝 선물은 GPU 26만장…한국 AI 주권국가될 것" (2025-10-31). 주요언론. https://v.daum.net/v/20251031222015844
- **S-P8-04** 서울경제 "과기2차관 엔비디아 베라루빈 GPU 한국 우선 공급키로" (2026-01-13). 정부 발표/주요언론. https://www.sedaily.com/NewsView/2K7AD9TGJL
- **S-P8-05** 바이라인네트워크 "정부 GPU 1만3000장 공급사 네이버·NHN·카카오" (2025-07-28). 언론. https://byline.network/2025/07/28-498/ (HTTP403, 검색 스니펫 인용)
- **S-P8-06** 더밀크 "GPU 26만장, 고철로 만들지 않으려면: 정부가 먼저 수요 만들라" (2025-11). 분석언론. https://themiilk.com/articles/a963b18c6
- **S-P8-07** NVIDIA Blog Korea, 네이버/SK 인프라(DSX 55MW→GW, SKT RTX PRO 6000 2,000장 초기) (2025-10). 1차. https://blogs.nvidia.co.kr/blog/naver-ai-infrastructure/ , /sk-group-ai-factory/
- **S-P8-08** 더스쿠프 "GPU 26만장 받았으니 단숨에 AI 강국? 참 허황된 이야기" (2025-11). 분석언론. https://www.thescoop.co.kr/news/articleView.html?idxno=308007

## Findings — (1) 실제 발표된 물량·DC·파트너십 + 구속력

- 2025-10-30 APEC CEO 서밋(경주) 발표: 총 **26만+ GPU(블랙웰)**, 약 14조원 규모 "한국 AI 인프라·생태계 이니셔티브". [S-P8-01, S-P8-03]
  - 정부(과기정통부) 5만+ — 국가AI컴퓨팅센터 및 NHN클라우드·카카오·네이버클라우드 통해 배치 [S-P8-01]
  - 삼성전자 5만+(반도체 AI팩토리), SK그룹 5만+(AI팩토리), 현대차그룹 5만(약 $3B 투자), 네이버클라우드 6만+ [S-P8-01]
- **구속력**: NVIDIA 보도자료는 전부 미래형/의도("plans to deploy", "is building/designing", "will result in", forward-looking disclaimer). 계약 아닌 이니셔티브·파트너십. [S-P8-01, S-P8-02]
- SKT: 초기 RTX PRO 6000 블랙웰 **2,000장**, 첫 AI팩토리 **2027년** 가동 목표, NVIDIA Cloud Partner, 정부 소버린 AI 파운데이션 모델 사업 참여(A.X K1). [S-P8-02, S-P8-07]
- 네이버: NVIDIA DSX 플랫폼 **55MW→GW급** 확장 계획. [S-P8-07]
- 베라루빈: 과기2차관(류제명) 2026-01-13 "GB300 조기공급 + 2027년 양산 베라루빈 한국 우선공급" 발언 — 정부 구두 확인이나 물량·계약 미명시. [S-P8-04]

## Findings — (2) 수요측 수혜주 실제 노출도

- **정부 GPU 1.46조원 사업(13,136장, B200·H200)**: 네이버클라우드·NHN클라우드·카카오 3사 낙찰(2025-07). 실계약·예산 집행된 건. NHN클라우드 5년 외부공급 매출 약 3,000억원 전망. [S-P8-05, web]
- **통신3사**: SKT(GPUaaS 2025-08-05 가동, 국가 파운데이션 모델 지원)가 가장 직접 노출. KT·LGU+는 AI-RAN(ETRI·연세대 공동) 등 기술협력 위주로 노출도 낮음. [S-P8-02, web]
- **클라우드/SW**: 네이버클라우드(6만+ 자체+정부분), NHN클라우드, 카카오가 정부사업 수혜 핵심. 삼성SDS·LG CNS는 언론에서 SI 수혜주로 거론되나 NVIDIA 발표 본문엔 미포함. [web]

## Findings — (3) 발표 ≠ 계약 (실수요 리스크)

- 26만 GPU = 약 2.5GW 전력 필요. 현 한국 AI 소비 10~20MW에 불과 → **수요 공백**. [S-P8-06]
- 대부분 한국 기업이 美 클라우드 사용 → 자체 GPU 인프라 실수요 불확실. 정부가 "first customer" 돼야. 미실현 시 GPU 급속 감가·"고철" 위험. [S-P8-06, S-P8-08]
- MOU/이니셔티브는 법적 구속력 없음, 노력의무 수준. 일부 물량은 최신칩 아닐 수 있음. [web, S-P8-03]
