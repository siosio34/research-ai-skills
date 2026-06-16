# P14 — 글로벌 맥락·2차효과 (Evidence)

관점: 엔비디아 본사 소버린 AI 글로벌 전략 / 대만·일본 비교 / 미국 하이퍼스케일러 capex / 수출규제·지정학 / 환율·금리 / 2차효과·패자.
기준일(accessed): 2026-06-15. recency 우선: 2024H2~2026.6.

신뢰도 티어: A=1차(발표·정부·규제기관·IEA·SEC) / B=주요 외신·증권사·국책연구 / C=일반 언론·해설 / D=블로그·커뮤니티.

---

## [P14-1] 엔비디아 GPU 26만장, AI 인프라 3대 강국 떠오른 대한민국 (전기신문)
- url: https://www.electimes.com/news/articleView.html?idxno=361388
- type: 언론(산업전문지) / published: 2025-11(추정, APEC 직후) / accessed: 2026-06-15
- reliability: B
- why-this-tier: 산업전문지, 전문가 코멘트 포함. 1차 발표를 인용한 2차 해설.
- claims:
  - C1 [fact]: 한국은 26만장 추가 공급으로 기존 약 6만5,000대 + 추가 → 30만대 초과 보유, 영국(10만대+)을 제치고 미국·중국에 이은 엔비디아 GPU 보유 3위국으로 부상.
  - C2 [fact]: 26만장 할당 — 삼성전자 5만, SK그룹 5만, 현대차그룹 5만, 네이버 6만, 정부·기타 5만장.
  - C3 [fact]: 26만장 규모는 약 400MW급 전력 소비.
  - C4 [claim]: "엔비디아 쿠다(CUDA)는 이미 대체 불가" — 독자 라이브러리 시도에도 근본적 종속성 우려(기술 독립 과제).
  - C5 [claim]: 오경석 영남대 교수 — 공공부문 GPU가 AI가 아닌 영상 기능에 쓰인 사례 多, 효율 분배 과제(오경석).
- contradicts: 전력 수치 C3(400MW)는 P14-3의 702~800MW(GB200 기준)와 상이 → 칩 세대/구성 가정 차이로 추정.
- notes: 한국의 "3위" 위상 근거 출처.

## [P14-2] NVIDIA·각국 소버린 AI 딜 비교 (NVIDIA Newsroom 등 검색 종합)
- url: https://nvidianews.nvidia.com/news/saudi-arabia-and-nvidia-to-build-ai-factories-to-power-next-wave-of-intelligence-for-the-age-of-reasoning ; https://www.nvidia.com/en-us/industries/government/global-public-sector/
- type: 1차(엔비디아 발표) / published: 2025 (사우디 딜 2025-05) / accessed: 2026-06-15
- reliability: A
- why-this-tier: 엔비디아 공식 뉴스룸/산업 페이지.
- claims:
  - C6 [fact]: 사우디 — NVIDIA·HUMAIN AI 팩토리, SDAIA에 Blackwell GPU 최대 5,000개 1차 배치. HUMAIN $100B+ 투자 계획, 11개 데이터센터·총 2,200MW·수십만 GPU 비전.
  - C7 [fact]: 한국 — 정부·현대차·삼성·SK·네이버클라우드와 협력, 25만개(quarter-million) 초과 GPU로 AI 인프라 확장.
  - C8 [fact]: 유럽(영국) — CoreWeave·Microsoft·Nscale과 차세대 AI 인프라, 영국에 £2B 투자. Orange·Swisscom·Telefónica·Telenor·Fastweb이 유럽 소버린 AI 팩토리 확장.
  - C9 [fact]: 일본 — NVIDIA 일본 연구센터 개소, 세계 최대 양자 연구 슈퍼컴 호스팅.
- contradicts: 없음.
- notes: 한국 딜(25만+ GPU)은 단일 국가 GPU 할당 규모로 사우디(수십만 비전)·UAE(P14-3)와 동급 최상위권.

## [P14-3] 없어서 못 산다는 GPU…한국에 26만장 파는 진짜 속셈 (SBS 스프/Daum)
- url: https://v.daum.net/v/20251114090600718
- type: 언론(심층해설) / published: 2025-11-14 / accessed: 2026-06-15
- reliability: B
- why-this-tier: 심층 분석, 글로벌 비교·전략 정리. 일부 추정 포함.
- claims:
  - C10 [claim]: 엔비디아의 진짜 목표는 한국의 "제조 데이터" 확보 — 피지컬 AI 시대 산업용 모델 학습 자산. 한국은 직원 1만명당 로봇 1,012대(세계평균 162대의 6배+), 삼성·SK 반도체 공정·현대차 자율주행 데이터 보유.
  - C11 [fact]: 배분 — 민간 21만장(네이버 6만, 삼성 5만, SK 5만, 현대차 5만), 공공 5만장(국가 AI컴퓨팅센터).
  - C12 [estimate]: GPU당 5천만원 가정 시 약 13조원 규모.
  - C13 [fact]: 글로벌 GPU 수급 — 미국 압도적 1위(MS만 호퍼 48만장+), 중국 2위(싱가포르 등 우회 경로), 한국 신규 3위, 영국 9월에 6만장 약속, UAE는 미국 데이터센터 투자 대가로 연 최대 50만장 협약.
  - C14 [fact]: GB200 26만장 운영 시 약 702MW, 냉각 포함 약 800MW 필요(원전 1기 1,000MW).
  - C15 [claim]: AI 데이터센터 전력은 1초 내 급등락 반복 → 전력망 변동성 관리가 핵심 과제.
- contradicts: 전력 수치 C14(702~800MW) vs P14-1 C3(400MW).
- notes: UAE 연 50만장(C13)은 한국 일회성 26만장보다 큼 — 한국은 "최상위권이나 1위는 아님". 2차효과(데이터 제공=엔비디아 모델 학습 기여)와 전력 부담 모두 포착.

## [P14-4] Big Tech AI capex 2026 (Tom's Hardware / CNBC / Statista 종합)
- url: https://www.tomshardware.com/tech-industry/big-tech/big-techs-ai-spending-plans-reach-725-billion ; https://www.cnbc.com/2026/04/30/ai-boom-big-tech-capital-expenditures-now-seen-topping-1-trillion-in-2027-.html
- type: 외신(기업 가이던스 인용) / published: 2026 (CNBC 2026-04-30) / accessed: 2026-06-15
- reliability: B
- why-this-tier: 기업 IR 가이던스 인용 외신.
- claims:
  - C16 [fact]: Google·Amazon·Microsoft·Meta 4사 2026 capex 합계 $725B 전망, 2025 기록치 대비 +77%.
  - C17 [fact]: 사별 — Amazon $200B, Alphabet $175~190B, Meta $115~135B, Microsoft $190B(CY2026).
  - C18 [fact]: 4사 2025 capex 약 $388B → 2026 약 +62%. AI 인프라 비중 약 75%($450B).
  - C19 [forecast]: 월가, 2027 AI capex $1조 초과 가능, 2026 추정 $800~900B.
- contradicts: 합계 수치 출처마다 $630B~$725B 편차(가이던스 시점 차이).
- notes: 한국 HBM·후공정 수혜의 상위 수요원. capex 둔화/조정이 한국 수혜의 최대 거시 리스크.

## [P14-5] 미·중 AI칩 수출규제 H200 조건부 허용 (FinTech Weekly, Reuters 인용)
- url: https://www.fintechweekly.com/magazine/articles/us-china-chip-controls-nvidia-h200-conditional-export-policy
- type: 외신(Reuters 인용) / published: 2025-12-08~09 / accessed: 2026-06-15
- reliability: B
- why-this-tier: Reuters 보도 인용, 정책 일자 명시.
- claims:
  - C20 [fact]: 2025-12-08 미국, NVIDIA H200 대중국 수출 조건부 허용 — 매출의 25%를 미 정부에 납부. H200 한정, 최첨단 프로세서는 제외.
  - C21 [fact]: 2025-12-09 중국 규제당국, 국내 H200 접근 제한 검토(Reuters).
  - C22 [history]: 2018 GPU 규제 시작 → 2022 미 상무부 첨단컴퓨팅 통제 → 2023 Entity List 확대 → 2024 NVIDIA 임계치 맞춤칩(H20) 도입 → 2025 중국 국유기업 채택 만류 → 2025-12 정책 전환.
  - C23 [claim]: H200 대중 수출은 미국 내수 대비 "modest". Warren 상원의원은 밀수 기소 동시 발표 시점 우려.
- contradicts: 없음(보완: AI Diffusion Rule 2025-01 도입·2025-04 강화는 Wikipedia/Built In 검색 결과).
- notes: 대중 수출 재개는 엔비디아 글로벌 GPU 물량을 한국·동맹국에서 중국으로 분산시킬 잠재 변수(공급 경쟁). 지정학 변수.

## [P14-6] 2026 원/달러 환율 전망 (KB the think)
- url: https://kbthink.com/investment/issues/2026-krw-usd-outlook.html
- type: 증권/은행 리서치 / published: 2025-12 / accessed: 2026-06-15
- reliability: B
- why-this-tier: KB 자체 리서치, 다만 명시적 목표 환율은 미제시.
- claims:
  - C24 [fact]: 2025-12 원/달러 월평균 1,470원대, 장중 최고 1,479.9원(12-12) — 1998-03 이후 월평균 최고.
  - C25 [fact]: 고환율 원인 — 해외투자 급증(국민연금 771조원·개인 306조원), 한미금리차(미 3.75~4.00% vs 한 2.5%), 대미 투자금 연 200억달러, AI 버블 우려發 달러 안전자산 수요.
  - C26 [forecast]: 2026 시나리오 — (약세 달러) KIEP는 원화 강세 전망 vs (강세 달러) "1,400~1,500원 뉴노멀" 견해. 미 금리인하·WGBI 편입 시 외국인 채권자금 유입으로 환율 하락 가능.
- contradicts: 약세/강세 시나리오 자체가 상충(컨센서스 부재).
- notes: 고환율은 GPU·장비 수입원가↑(데이터센터·소버린AI 비용 상승)이나, 수출주(HBM·반도체)에는 원화환산 매출 우호. 환율은 수혜주 내 수입형 vs 수출형 종목에 비대칭 영향.

## [P14-7] 1~11월 누적 반도체 수출 사상 최고 + 11월 무역수지 (산업통상부)
- url: https://www.motir.go.kr/kor/article/ATCL8764a1224/155119019/view ; https://eiec.kdi.re.kr/policy/materialView.do?num=275598
- type: 1차(정부 보도자료)·KDI / published: 2025-12(11월 동향) / accessed: 2026-06-15
- reliability: A
- why-this-tier: 정부 공식 수출입 동향.
- claims:
  - C27 [fact]: 2025-11 수출 610.4억달러(+8.4% YoY), 수입 513억달러(+1.2%), 무역수지 +97.3억달러 흑자.
  - C28 [fact]: 2025-11 반도체 수출 172.6억달러(+38.6% YoY) — D램·낸드 고정가 상승, DDR5·HBM 고부가 수요 견조.
  - C29 [fact]: 대중 수출 +6.3%, 3개월 연속 110억달러 초과.
  - C30 [forecast]: 2026 AI 중심 투자·수요로 반도체 수출 +70.4% 전망.
- contradicts: 없음.
- notes: GPU 수입에 따른 무역수지 악화 우려는 현재 반도체 수출 흑자가 압도(2차효과: 순효과는 흑자 기여). 단, GPU·장비 수입 증가분은 자본재 수입으로 별도 모니터링 필요.

## [P14-8] AI 데이터센터 전력비용 누가 부담하나 — 美 애리조나 논쟁 (뉴스핌)
- url: https://www.newspim.com/news/view/20260605000553
- type: 언론(외신 정리) / published: 2026-06-05 / accessed: 2026-06-15
- reliability: B
- why-this-tier: 최신 사례 보도, 수치 명확.
- claims:
  - C31 [fact]: 애리조나 APS 제안 — 데이터센터 전기료 45% 인상, 가정 14.5% 인상.
  - C32 [fact]: APS 신규 전력연결 요청 4,000MW+, 대기 1만9,000MW(현 최대수요의 2배).
  - C33 [fact]: 2020~2025 가정 전기료 미 전체 +32%, 애리조나 +26%.
  - C34 [claim]: 시사점 — 한국도 비수혜 주체(일반 가정·중소기업)의 전기료 부담 증가 관리 필요.
- contradicts: 없음.
- notes: "누가 손해 보나"의 핵심 — 데이터센터 전력 인프라 비용의 가정·중소기업 전가. 패자 식별.

## [P14-9] IEA Electricity 2026 / Energy and AI (IEA)
- url: https://www.iea.org/reports/electricity-2026/executive-summary ; https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai
- type: 1차(IEA) / published: Electricity 2026(2026 초)·Energy and AI(2025) / accessed: 2026-06-15
- reliability: A
- why-this-tier: IEA 1차 데이터.
- claims:
  - C35 [fact]: 데이터센터 전력소비 2024 약 415TWh(글로벌 전력의 ~1.5%) → 2025 485TWh → 2030 950TWh(~3%)로 약 2배.
  - C36 [fact]: 가속 서버(AI 주도) 전력소비 Base Case 연 30% 성장, AI 데이터센터 전력은 동기간 3배.
  - C37 [fact]: 일본+한국 합산이 현재 글로벌 데이터센터 전력수요의 약 5%, 향후도 유지 전망.
  - C38 [fact]: 글로벌 전력수요 2026~2030 연평균 +3.6% 성장.
- contradicts: 없음.
- notes: 한국의 데이터센터 전력 규모는 글로벌에서 (일본 포함) ~5%로 제한적 — 한국 수혜는 글로벌 AI 인프라 사이클의 한 축이나 미국·중국 대비 소규모.

## [P14-10] 코스피 AI 반도체 쏠림·양극화 (파이낸셜뉴스 등)
- url: https://www.fnnews.com/news/202605311819152292 ; https://v.daum.net/v/20260602162705210
- type: 언론·증권가 전망 / published: 2026-05-31~06-02 / accessed: 2026-06-15
- reliability: B
- why-this-tier: 최신 시장 데이터·증권가 코멘트.
- claims:
  - C39 [fact]: 삼성전자·SK하이닉스 2종목의 코스피 내 이익 비중 71%, 코스피 전체 거래대금의 약 74% 집중.
  - C40 [fact]: AI 반도체 밸류체인이 코스피 시총 1~5위 싹쓸이.
  - C41 [claim]: "반도체만 오르는 장세" 장기화 시 변동성 확대 경고(비수혜 내수·소외주 양극화).
- contradicts: 증권가는 다수 "상승세 지속" 전망(쏠림에도 강세).
- notes: 2차효과/패자 — AI 수혜 쏠림의 이면은 비반도체 내수·중소형주 소외. 지수는 올라도 체감 양극화.

---

### 교차검증·상충 요약
- 전력 수치 상충: 26만장 운영 전력 = 400MW(P14-1 C3) vs 702~800MW(P14-3 C14). 칩 세대(GB200 vs 혼합)·냉각 포함 여부 차이로 추정. 본문은 레인지(400~800MW)로 제시 권고.
- 환율 방향 컨센서스 부재(P14-6): 강세/약세 시나리오 병존 → 수혜주 영향도 종목별 비대칭(수출형 우호, 수입형 부담)으로 분리 서술 필요.
- 한국 글로벌 위상: "GPU 보유 3위"(P14-1)는 맞으나, 단일 딜 규모로는 UAE 연 50만장(P14-3 C13)·사우디 수십만 비전(P14-2)이 더 큼 → "최상위권이나 단일 1위는 아님"으로 정밀화.
