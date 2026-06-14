# 통합 근거 원장 (ledger) · 20260614-jensen-huang-korea-stocks
전 관점(P1~P7) 소스를 글로벌 S# 로 통합·중복제거. 신뢰도: A 1차/규제·공식스펙, B 주류언론·자기보고 공식, C 커뮤니티/블로그, D 마케팅/미상. [sentiment]은 S-strong/S-weak.

## 충돌 표
| 질문 | A | B | 해소 |
|---|---|---|---|
| 정부 GPU 할당 | 5만(공식 명목, S1/S3) | 1.5만(thelec 본문) / 즉시 1.3만 블랙웰(S2) | NVIDIA 공식 채택: 명목 5만, 즉시 1.3만 |
| SK 물량 | 5만+(S1) | 일부 영문 "up to 60,000" | 5만+ 정설(6만은 네이버와 혼동) |
| HBM3E 2026 고정가 | +20% 인상(S16 계열) | YoY 하락 역설(TrendForce) | 신호 엇갈림 → 보고서서 .uncertain |
| KOSPI 목표 | Macquarie ~6,000 | 실제 >7,800(S31) | 랠리가 셀사이드 추월 |
| 삼성 HBM4 지위 | 인증 통과(S5) | SK에 여전히 추격(S25) | 인증 ≠ 동등물량, 후순위 |

---
## A·1차 / 공식
## [S1] NVIDIA Newsroom — South Korea AI Infrastructure
- url: https://nvidianews.nvidia.com/news/south-korea-ai-infrastructure / type: vendor / published: 2025-10-30 / reliability: A(공식, 수치는 자기프레이밍이라 배분 truth는 B)
- claims: 한국에 GPU 26만+; 정부 5만+(즉시 1.3만 블랙웰), 삼성 5만+, SK 5만+, 현대 5만+($3B 공동투자), 네이버 6만+. (was P1,P5-1,P6-1)
## [S2] NVIDIA Blog — Korea AI APEC CEO Summit
- url: https://blogs.nvidia.com/blog/korea-ai-apec-ceo-summit/ / type: vendor / 2025-10-31 / A
- claims: 정부 ~5만(MSIT, 초기 1.3만 블랙웰), 총 26만+; 클라우드 NHN·카카오·네이버; 연구 LG AI연구원·NC AI·업스테이지·연세대·ETRI. (P1,P5-3)
## [S9] NVIDIA Blog — LG Group AI Factory
- url: https://blogs.nvidia.com/blog/nvidia-and-lg-group-ai-factory/ / type: vendor / 2026-06-07 / A
- claims: M.A.P.(모빌리티/AI인프라/피지컬AI); LG AI연구원 EXAONE을 Blackwell+NeMo+Nemotron+TensorRT-LLM로 고도화; 클로이 홈로봇; DRIVE Hyperion. GPU 1만 수치는 공식블로그에 없음(2차보도)→uncertain. (P5-6)
## [S10] NVIDIA Blog Korea — 두산그룹 피지컬 AI
- url: https://blogs.nvidia.co.kr/blog/nvidia-and-doosan-group-physical-ai/ / type: vendor / 2026-06-09 / A
- claims: 두산로보틱스 Agentic Robot OS(Isaac Sim/Lab, Cosmos, Newton, Jetson Thor); 두산에너빌리티 가스터빈+연료전지로 DC 전력; 두산전자 CCL/PCB 공급. 단계: 계획/탐색. (P5-5)
## [S11] NVIDIA Blog Korea — 현대차·기아 자율주행
- url: https://blogs.nvidia.co.kr/blog/hyundai-motor-kia-autonomous-driving/ / type: vendor / 2026-03-17 / A
- claims: 현대차/기아 DRIVE Hyperion 차세대 AD 확대; L2+ ADAS→장기 L4 로보택시(Motional). 현대오토에버는 미언급(간접). (P5-7)
## [S27] BIS — License Review Policy for Semiconductors to China
- url: https://www.bis.gov/press-release/department-commerce-revises-license-review-policy-semiconductors-exported-china / type: regulator / 2026-01 / A
- claims: H200·MI325X 등 건별 심사(거부추정 아님); Blackwell은 미언급(제외 유지). (P6-5)

## B·주류/공식자기보고
## [S3] Korea Herald — Korea secures 260,000 Nvidia GPUs
- url: https://www.koreaherald.com/article/10606193 / news / 2025-10-31 / B
- claims: 배분 정부5만/삼성5만/SK5만/현대5만/네이버6만; 현대+정부 ~$3B 피지컬AI 공동투자; SK하이닉스가 NVIDIA HBM3E 대부분 공급. (P1,P6-2)
## [S4] CNN — South Korea Nvidia APEC chicken
- url: https://www.cnn.com/2025/10/31/tech/south-korea-nvidia-apec-chicken-intl-hnk / news / 2025-10-31 / B
- claims: 10-30 깐부치킨 삼성점 치맥(이재용·정의선), 황 제안. (P1)
## [S5] Yahoo Finance(Reuters) — Nvidia certifies Samsung/SK hynix HBM4
- url: https://finance.yahoo.com/sectors/technology/articles/nvidia-certifies-samsung-sk-hynix-133001560.html / news(wire) / 2026-06-05 / B
- claims: 삼성·SK하이닉스·마이크론 3사 Vera Rubin용 HBM4 인증. (P1,P3)
## [S6] Digitimes — Seoul barbecue, R&D center
- url: https://www.digitimes.com/news/a20260606VL200/nvidia-hbm-ceo-jensen-huang-sk-hynix.html / news(전문) / 2026-06-06 / B
- claims: 서울 R&D센터, 신제품 4종, "Everyone loves HBM". (P1)
## [S7] News1 — 젠슨 황 6월 방한 일정
- url: https://www.news1.kr/industry/general-industry/6189828 / news / 2026-06-08 / B
- claims: 6/7 우래옥 정의선 냉면→PC방(장병규·김택진)→KBO 시구→깐부치킨 최태원. (P1)
## [S8] Korea JoongAng Daily — gigawatt for SK/Naver
- url: https://www.koreajoongangdaily.com/business/.../12625215 / news / 2026-06 / B
- claims: SK하이닉스 다년 메모리 공동개발(Vera Rubin/Vera CPU/RTX Spark/Jetson Thor), 황 "SK는 최대 메모리 파트너"; SKT AI팩토리 2027; 네이버 55MW(1H27)→200MW(2028)→기가와트. (P5-2)
## [S13] SK하이닉스 뉴스룸 — Q1 2026 실적
- url: https://news.skhynix.co.kr/q1-2026-business-results/ / vendor / 2026-04 / B
- claims: 1Q26 매출 52.6조(+198%), 영업익 37.6조(OPM 72%), 2026 HBM 완판. (P3)
## [S14] 파이낸셜뉴스 — 방한기간 수혜주 결산
- url: https://www.fnnews.com/news/202606091629355302 / news / 2026-06-09 / B
- claims: 6/1~9 누적 네이버 +9.83%, 두산로보틱스 +9.48% / LG전자 -15.36%, 현대차 -11.62%, SK -5.06%, 삼성 +1.58%(코스피 -4.47%). (P3)
## [S15] 이투데이 — 6/8 검은월요일
- url: https://www.etoday.co.kr/news/view/2591545 / news / 2026-06-08 / B
- claims: 코스피 7,484.41(-8.29%), 코스닥 -9.08%, 양대 서킷브레이커; 삼성 -10.18%(295,500), SK -7.68%(191.1만). (P3)
## [S16] TrendForce — DRAM 계약가
- url: https://www.trendforce.com/presscenter/news/20260105-12860.html / data/news / 2026-01-05 / B
- claims: 1Q26 D램 계약가 QoQ +90~95%(1월 전망 +55~60% 상회), 2Q +58~63%. (P3)
## [S17] Notebookcheck — SK hynix sold out through 2026
- url: https://www.notebookcheck.net/SK-Hynix-sells-out...1151402.0.html / news / 2026 / B
- claims: SK하이닉스 2026 HBM·D램·NAND 전량 완판, 3년 수요>캐파; HBM 시장 $54.6B(+58%, BofA). (P3)
## [S18] 이데일리 — 이주완 피크아웃 경고
- url: https://www.edaily.co.kr/News/Read?newsId=03122566645452856 / news / 2026-05-26 / B
- claims: 이주완 "절벽 앞 가장 위험, 9월 이전 피크아웃"(1Q D램 순물량 전년比 -50%). (P3)
## [S19] CNBC — Korea/Taiwan chip concentration risk
- url: https://www.cnbc.com/2026/05/12/...concentration-risk.html / news / 2026-05-12 / B
- claims: 삼성+SK = 코스피 시총 ~50%, 2026 상승분 최대 70% 쏠림. (P3,P6)
## [S20] 더밀크 — 26만 GPU 전력 분석
- url: https://themiilk.com/articles/a963b18c6 / news(분석) / 2026 / B
- claims: 한국 현 AI 전력수요 10~20MW인데 26만 GPU 가동엔 2.5GW+ 필요("8차로 깔고 2차로 통행"); GPU 3~5년 급속 감가. (P4)
## [S21] 더스쿠프 — SK회장 "활용이 문제"
- url: https://www.thescoop.co.kr/news/articleView.html?idxno=308007 / news / 2026 / B
- claims: 26만 GPU는 구속 구매계약 아닌 우선공급 방침(~14조 추산); 확보보다 활용처가 관건. (P4)
## [S22] Bloomberg — Broadcom outlook disappoints
- url: https://www.bloomberg.com/news/articles/2026-06-03/broadcom-outlook-disappoints / news / 2026-06-03 / B
- claims: AI칩 가이던스 컨센 하회, 주가 -12~14%(25.1 이후 최대), 마이크론 동반 -7%. (P4)
## [S23] CNBC — Michael Burry AI bubble short
- url: https://www.cnbc.com/2025/11/25/michael-burrys-next-big-short.html / news / 2025-11-25 / B
- claims: Burry NVDA 풋 $186.6M; Oracle/Meta GPU 내용연수 연장으로 감가 $176B 과소계상→이익 과대 주장; 닷컴 광케이블 비유. (P4)
## [S24] New Atlas — DeepMind Hassabis bubble warning
- url: https://newatlas.com/ai-humanoids/ai-bubble-google-deepmind/ / news / 2026 / B
- claims: Hassabis 일부 AI 밸류 "과도, 조정 가능"; JP모건 2030 capex $5조 vs 필요매출 $650B(현 $50B). (P4)
## [S25] 딜사이트 — 삼성 HBM4 SK 추격
- url: https://dealsite.co.kr/articles/155817 / news / 2026 / B
- claims: HBM4 6세대까지 SK 우세 전망; 삼성은 HBM4E(7세대)서야 반전 거론. 인증≠동등물량. (P4)
## [S26] FnGuide — 레인보우/두산로보틱스 밸류
- url: https://comp.fnguide.com/SVO2/ASP/SVD_Main.asp?gicode=A277810 / data / 2026 / B
- claims: 레인보우 PER 10,808·PBR 114배(적자), 1Q26 영업손실 15.7억; 두산로보틱스 PER -127.7(적자). (P3,P4)
## [S28] Korea Herald — Trump OKs H200 to China
- url: https://www.koreaherald.com/article/10632836 / news / 2025-12 / B
- claims: 12-09 H200 중국 수출 승인(매출 25% 美 정부); H200당 HBM3E 6모듈, 삼성+SK가 글로벌 HBM ~80%; Blackwell·Rubin은 제외 유지. (P6-6)
## [S29] 한국일보 — 과기정통부 2026 AI 예산
- url: https://www.hankookilbo.com/News/Read/A2025090110530002054 / news / 2025-09-01 / B
- claims: MSIT 2026 AI 예산 5.1조(전체 10.1조의 절반), GPU 구매 2.1조; 누적 3.7만→2030 5만 목표 조기. (P6-3)
## [S30] ZDNet Korea — 2조 AI 고속도로·국산칩 의무 폐지
- url: https://zdnet.co.kr/view/?no=20260312182846 / news(전문) / 2026-03-12 / B
- claims: ~2조 국가 GPU 확충; 국가AI컴퓨팅센터 민간 >70%; 국산 AI칩 50% 의무 폐지(친 NVIDIA, 국산칩 스타트업엔 부정적). (P6-4)
## [S31] Seoul Economic Daily(EN) — KOSPI defies foreign selling
- url: https://en.sedaily.com/markets/2026/05/23/kospi-defies-foreign-selling / news / 2026-05-23 / B
- claims: 외국인 12거래일 45.91조 순매도(역대 최대 규모) but 개인 +44.31조 흡수; KOSPI +4.78%(→7,847.71); 시총 YTD +84.6%. ETF가 대형주 기계적 매수압력. (P6-13,P7)
## [S32] Tom's Hardware — NVIDIA $100B OpenAI antitrust
- url: https://www.tomshardware.com/.../nvidias-usd100-billion-investment-in-openai-raises-big-antitrust-concerns / news / 2025-09-23 / B
- claims: NVIDIA OpenAI $100B 순환구조(고객에 투자→그 돈으로 자사칩 구매); EU 경쟁당국 순환지출 우려; 수요 미달 시 손실 증폭. (P6-11,P4)
## [S33] UPI/Winbuzzer — AI DC 특별법
- url: https://winbuzzer.com/2026/05/11/ / news / 2026-05-11 / B
- claims: AI데이터센터 특별법 본회의 통과(~2027.2 시행), 인허가 간소화; 단 LNG 직접 PPA 조항 제외 → 전력공급 난제 미해결. (P6-12)
## [S35] TrendForce — SK hynix 442억 TC본더 한미 발주
- url: https://www.trendforce.com/news/2026/06/09/news-sk-hynix-reportedly-places-44-2bn-won-tc-bonder-order-with-hanmi / news / 2026-06-09 / B
- claims: SK하이닉스 HBM4용 TC본더 442억 한미반도체 발주, HBM4 램프업. (P2,P3)
## [S39] 한국투자증권 — 이수페타시스 리포트
- url: https://m.truefriend.com/main/research/research/StrategyDetail.jsp?id=152878 / vendor(브로커) / 2026-03 / B
- claims: 이수페타시스 목표 18만(상향); 2025 매출 1.09조(+30%), 영업익 2,047억; NVIDIA 등 매출 의존 40%+. (P2,P3)
## [S40] 뉴스핌 — 코리아써키트 FC-BGA
- url: https://www.newspim.com/news/view/20251205000170 / news / 2025-12-05 / B
- claims: 코리아써키트 Broadcom 투자 FC-BGA 누적 912억 공급+AI ASIC 퀄, Vera Rubin SOCAMM2 기판. (P2)
## [S41] 아주경제 — 일진전기 캐나다 DC 변압기
- url: https://www.ajunews.com/view/20260406085649554 / news / 2026-04-06 / B
- claims: 일진전기 캐나다 DC 245kV 변압기 21대(~1,200억), 美동부 4,318억 장기계약. (P2)
## [S42] 네이트/뉴스 — 하루 천당 하루 지옥
- url: https://news.nate.com/view/20260609n11792 / news / 2026-06-09 / B / [sentiment] S-strong
- claims: [sentiment] 6/8 급등→6/9 급락, 개미 정서 환희→공포 급반전; 추격매수. (P7-1)
## [S43] 파이낸셜뉴스 — 깐부주 반토막 곡소리
- url: https://www.fnnews.com/news/202606120603313734 / news / 2026-06-12 / B / [sentiment] S-strong
- claims: [sentiment] "젠슨 황 아닌 실적 봤어야" 후회; [fact] LG전자 고점 438,000→226,000(-42.4%); 개인 순매수 LG전자 2.389조·두산로보틱스 5,921억(쏠림=낙폭 큰 종목). (P7-2)
## [S44] 머니투데이 — 불나방 개미
- url: https://www.mt.co.kr/stock/2026/06/04/2026060414211582758 / news / 2026-06-04 / B / [sentiment] S-strong
- claims: [sentiment] 방한 전부터 "불나방" 추격매수→하루 -14%. FOMO 선반영. (P7-4)
## [S45] 경향(Bloomberg Shuli Ren) — 위험할 정도로 낙관
- url: https://www.khan.co.kr/en/article/202606091119007 / opinion / 2026-06-09 / B / [sentiment] S-weak
- claims: [sentiment] 황의 "싸게 살 기회" 발언이 "위험할 정도로 낙관적", 개인 오도 우려; 7월말 실적 전까지 심리 의존 변동성. (P7-6)
## [S46] 뉴스1/다음 — LG전자 6/1 상한가
- url: https://www.news1.kr/finance/general-stock/6181826 / news / 2026-06-01 / B / [sentiment] S-strong
- claims: [fact] 6/1 LG전자 +29.86%(380,500) 상한가, LG그룹주 동반; YTD +300%; [sentiment] "제2 깐부회동" 광기. (P7-11)

## C·보강(uncertain 처리)
## [S12] photoncap — "nvidia did not come to korea to sell"
- url: https://photoncap.net/p/nvidia-did-not-come-to-korea-to-sell / blog / 2026-06 / C
- claims: 6월 방문은 2025 APEC 발표의 '재무대화', 진짜 신규는 HBM4 인증+서울 R&D센터. (P1) → 해석, .uncertain
## [S34] Seoulz — Korea DC power grid crisis
- url: https://www.seoulz.com/korea-data-center-power/ / blog / 2026 / C
- claims: 수도권 DC 17/33(52%) 지연/취소(NIMBY); 송전 확충 절반 이상 지연; KEPCO 부채 제약. (P6-8) → C, .uncertain
## [S36] 핀포인트뉴스 — 덕산하이메탈 솔더볼
- url: https://www.pinpointnews.co.kr/news/articleView.html?idxno=431067 / news / 2026 / C
- claims: 마이크로솔더볼 세계 ~70%, HBM/FC-BGA, SK·삼성 납품. (P2)
## [S37] 그린포스트 — 피에스케이 디스컴
- url: https://www.greened.kr/news/articleView.html?idxno=324689 / news / 2026 / C
- claims: 국내 유일 HBM 디스컴 장비, 삼성·SK·마이크론 3사. (P2)
## [S38] 디일렉 — 테크윙 큐브프로버
- url: https://www.thelec.kr/news/articleView.html?idxno=44954 / news(전문) / 2025-09 / B
- claims: 큐브프로버 HBM 다이검사, 삼성·SK 퀄 통과, 마이크론 진행. (P2)
