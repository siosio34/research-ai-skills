# P12 — 센티먼트 (Evidence Ledger)

Perspective: 젠슨 황 방한에 대해 관련 군중(한국 대중·개미투자자·산업계·국제 관찰자)이 **실제로 무엇을 느꼈는가**를 1급 객체로 포착. 센티먼트는 "사람들이 X를 느꼈다"는 사실일 뿐, "X가 참"이라는 증거로 세탁하지 않음. 감정의 대표성(S-strong/S-weak)을 별도 채점. All entries accessed 2026-06-15.

LIVE SIGNAL 상태: grok→X(트위터) 1차 수집 시도함(`grok -p` 헤드리스). 결과는 본 파일 하단 [P12-X] 항목에 기록(성공 시 dated posts, 실패/무응답 시 SKIP 명시). 1차 X 신호 미확보 구간은 한국 언론 논조 + 커뮤니티 요약으로 대체.

대표성 채점 범례: A/B/C/D = 매체 신뢰도. 센티먼트 항목은 추가로 **S-strong**(다수·반복 관측된 군중 정서, 대표성 높음) / **S-weak**(일화적·소수·편향 가능)로 표기. manipulation flag = 동원/봇/이해관계 정황.

---

## [P12-1] 유퀴즈부터 치킨 113박스까지…한국 달군 '젠슨 황 효과' (벤처스퀘어)
- url: https://www.venturesquare.net/1090608
- type: sentiment|news / published: 2026-06-11 / accessed: 2026-06-15 / reliability: B (S-strong — 대중적 화제의 다채널 반복 관측을 요약)
- why-this-tier: 스타트업·테크 전문매체의 방한 종합 정리. 개별 화제(음식·복장·영상 조회수)가 다수 채널에서 반복 관측된 정서를 집약 → 대중 셀럽화 정서의 대표성 높음.
- claims:
  - C1 [sentiment]: 황의 동선 전체가 연예인급 화제 — 방문 장소·먹은 음식·가죽재킷까지 연일 화제 (verbatim: "방문한 장소와 먹은 음식, 입은 가죽 재킷까지 연일 화제가 됐다")
  - C2 [sentiment]: 대중이 그를 셀럽/인플루언서로 소비 (verbatim: "웬만한 연예인이나 인플루언서 못지않은 화제를 만들어냈다")
  - C3 [sentiment]: '치맥' 코드가 친근감 정서를 증폭 (verbatim: "치맥보다 좋은 건 없다"), 치킨 113박스·삼겹살이 화제어로 소비됨
  - C4 [sentiment]: golden 댄스 영상 1,100만 조회 — 디지털 팬덤 규모 지표 (verbatim: "골든(Golden) 댄스 영상은 온라인 조회수 1100만 회를 기록했고")
  - C5 [sentiment]: 발언 하나하나가 스타트업 커뮤니티를 통해 빠르게 확산 (verbatim: "그의 발언 하나하나가 스타트업 커뮤니티를 통해 빠르게 공유됐다")

## [P12-2] [VS기획] 젠슨 황 방한으로 본 한국 AI 산업의 현재…스타트업·자본시장은 무엇을 준비해야 하나 (벤처스퀘어)
- url: https://www.venturesquare.net/1090495
- type: sentiment|news / published: 2026-06-11 / accessed: 2026-06-15 / reliability: B (S-weak — 업계·자본시장 정서를 매체가 종합한 분석, 군중 직접 표본 아님)
- why-this-tier: 산업/투자자 정서를 "기대 vs 우려" 양면으로 정리한 기획. 다만 군중 직접 인용이 아닌 매체 종합 → S-weak.
- claims:
  - C1 [sentiment]: 방한 후 데이터센터·클라우드·피지컬 AI 투자 기대감 확대 (verbatim: "엔비디아 방한 이후 데이터센터·클라우드·피지컬 AI 투자 기대감 확대")
  - C2 [sentiment]: 동시에 기술 종속(CUDA 의존) 과제를 안게 됐다는 구조적 우려 (verbatim: "기술 종속이라는 과제를 안게 된다")
  - C3 [sentiment]: 핵심 불안 — "수혜자를 넘어 주도권을 가질 수 있나" (verbatim: "한국이 마주한 질문…수혜자를 넘어 주도권을 가질 수 있을까")

## [P12-3] "韓 반도체 주식 과열…젠슨 황 투자 조언 삼가야" 전문가 경고 (미주중앙일보)
- url: https://www.koreadaily.com/article/20260609023025357
- type: sentiment|news / published: 2026-06-09 / accessed: 2026-06-15 / reliability: B (S-weak — 특정 칼럼니스트 1인 견해, 군중 아님 / 단 비판 정서의 권위 있는 대변)
- why-this-tier: 블룸버그 칼럼니스트 Shuli Ren 인용. 군중 표본은 아니나 "과열·거품 경계" 비판 정서를 외부 권위가 명료히 대변 → 비판 여론의 앵커.
- claims:
  - C1 [sentiment]: 한·대만 증시가 과열 신호 (verbatim: "한국과 대만 모두 반도체 수출 급증의 수혜를 입었지만, 양국의 주식 시장은 과열된 모습을 보이기 시작했다")
  - C2 [sentiment]: 황의 "저가매수" 발언은 위험할 정도로 낙관적 — 개미 투기·레버리지 부추길 우려 (verbatim 취지: "지나친 낙관론이 아니라 구체적인 방향 제시"가 필요, "dangerously optimistic" buy-the-dip)
  - manipulation flag: 없음. 단 단일 칼럼니스트 견해이므로 군중 대표성으로 일반화 금지.

## [P12-4] 위클리 PICK 3 — 젠슨 황 방한 (오피니언뉴스)
- url: http://www.opinionnews.co.kr/news/articleView.html?idxno=139919
- type: sentiment|news / published: 2026-06-13 / accessed: 2026-06-15 / reliability: B (S-weak — 매체 종합 논조)
- why-this-tier: 산업계 기대와 종속 우려를 한 기사에서 병치 → 양가 정서 요약에 유용.
- claims:
  - C1 [sentiment]: 업계 기대 — 방한으로 한국 AI 기업 글로벌 경쟁력 제고 전망 (verbatim: "업계에서는 그의 이번 방한으로 한국 AI 기업들의 글로벌 무대 경쟁력이 한층 높아질 것으로 기대하고 있습니다")
  - C2 [sentiment]: 동시에 종속 우려 병존 (verbatim: "다만 일각에서는 한국의 반도체와 소프트웨어 산업이 엔비디아의 생태계에 지나치게 종속될 수 있다는 우려도 제기됩니다")

## [P12-5] "젠슨 황 '삼쏘' 뉴스 떴을때, 팔아야했나" 동맹주 개미들 '희망고문'에 갇힌 주말 [개미의 세계] (파이낸셜뉴스)
- url: https://www.fnnews.com/news/202606051449046955
- type: sentiment|news / published: 2026-06-05 / accessed: 2026-06-15 / reliability: B (S-strong — 개미 투자자 정서를 직접 다룬 시리즈 기사, 커뮤니티 정서 반영도 높음)
- why-this-tier: '개미의 세계' 시리즈로 리테일 투자자 심리를 직접 주제화. 후회·FOMO·심리적 감금 등 개미 정서의 생생한 대표.
- claims:
  - C1 [sentiment]: 개미들의 매도 타이밍 후회 (verbatim: "젠슨 황 '삼쏘' 뉴스 떴을때, 팔아야했나")
  - C2 [sentiment]: 손절 회피 심리(처분효과) (verbatim: "팔지 않으면 손해가 아니다")
  - C3 [sentiment]: "소문에 사고 뉴스에 팔아라" 격언으로 본 기대-실망 사이클 (verbatim: "소문에 사고 뉴스에 팔아라")
  - C4 [sentiment]: 방한 동선을 주말 내내 단서 삼아 거래 못 하고 갇힌 '희망고문' 상태 (취지: "심리적 감금 상태")

## [P12-6] "젠슨 황, 일본 패싱" 닛케이 보도에…"한심하다, 또 잃어버린 30년" 비관 (파이낸셜뉴스)
- url: https://www.fnnews.com/news/202606142152297287
- type: sentiment|news / published: 2026-06-15 / accessed: 2026-06-15 / reliability: B (S-strong for 日 반응 / S-weak for 韓 자부심 — 한국 측 정서는 대비용 맥락)
- why-this-tier: 국제 관찰자(일본) 정서를 대조군으로 포착. 한국의 '삼쏘' 환대 vs 일본 패싱 → 한국 내 은근한 자부심 정서의 거울.
- claims:
  - C1 [sentiment, 日]: 일본 내 자조·비관 — "한심하다, 잃어버린 30년" (verbatim: "너무 한심하다. 잃어버린 30년과 같은 상황을 만들었다")
  - C2 [sentiment, 日 닛케이]: 황이 찾아갈 만한 매력적 기업이 일본에 있는지 자성 (verbatim: "황 CEO가 직접 시간을 내 찾아갈 정도로 매력적인 기업이 일본에 얼마나 있는지 돌아봐야 한다")
  - C3 [sentiment, 韓]: 첫날 홍대 '삼쏘(삼겹살+소주)' 회동 사진이 한국 환대의 상징으로 소비 (verbatim: "최태원 SK그룹 회장과 구광모 LG그룹 회장, 이해진 네이버 이사회 의장 등 국내 주요 기업 총수들과 삼소(삼겹살과 소주) 회동한 사진")
  - 주의: 한국 측 '자부심'은 일본 매체 프레임을 통한 간접 추론. 한국 군중의 직접 표본 아님 → S-weak로 다룰 것.

## [P12-7] 日 건너뛴 젠슨 황 행보에…안에서 번지는 'AI 소외론' (서울경제)
- url: https://www.sedaily.com/article/20055535
- type: sentiment|news / published: 2026-06-14 / accessed: 2026-06-15 / reliability: B (S-weak — 일본 내부 정서, 한국 토픽엔 대조 맥락)
- why-this-tier: 제목의 'AI 소외론'은 **일본 내부**의 소외 불안을 가리킴(한국 아님). 비교 맥락으로만 사용 — 한국 정서로 오독 금지.
- claims:
  - C1 [sentiment, 日]: 반도체 약화된 일본이 글로벌 AI 주류 합류 가능한지 의문 (verbatim: "반도체 산업이 약화된 일본이 글로벌 AI 생태계에서 주류로 합류할 수 있을지 의문")
  - C2 [sentiment, 日]: 일본 기업 대부분 엔비디아와 직접 전략 협력 못 맺음 (verbatim: "경쟁력을 갖추고 있는 것으로 평가받는 일본의 반도체 기업 대부분은 엔비디아와 직접적인 전략적 협력 관계를 맺지 못하고 있다")
  - C3 [sentiment, 日]: 하청 수준이라는 자조 (verbatim: "일본이 핵심 파트너가 아닌 하청 수준에 머물러 있다는 자조 섞인 진단")

## [P12-8] 젠슨 황, 유재석 만난다…방한 중 '유퀴즈' 출연 (MBC뉴스)
- url: https://imnews.imbc.com/news/2026/society/article/6826972_36918.html
- type: sentiment|news / published: 2026-06-02 / accessed: 2026-06-15 / reliability: B (S-strong — 셀럽화의 결정적 증거: 예능 출연 자체)
- why-this-tier: 글로벌 빅테크 CEO가 한국 대표 예능(유퀴즈)에 출연한다는 사실 자체가 셀럽화 정서의 강한 객관 지표. 방송사 1차 보도.
- claims:
  - C1 [sentiment]: 황의 유퀴즈 출연 — CEO를 예능 셀럽으로 소비하는 대중 정서의 결정적 표지 (사실: 6/10 방송 tvN 유 퀴즈 온 더 블럭 346회 출연; "가장 친한 총수" 질문에 "난 모두와 친하다" 답)
  - C2 [sentiment]: 방한 첫 일정으로 T1 베이스캠프 방문, 페이커 만남 — "두 유 노 페이커?" 팬심 인증으로 e스포츠 팬덤 정서 자극

## [P12-9] 젠슨 황의 방한과 AI 버블에 대해 알아야 할 사항은? (TradingKey)
- url: https://www.tradingkey.com/kr/analysis/stocks/us-stocks/261965400-nvda-qcom-ai-samsung-skhynix-dram-mu-hbm4-tradingkey
- type: sentiment|analysis / published: 2026-06 / accessed: 2026-06-15 / reliability: C (S-weak — 투자정보 매체, 이해관계 가능 / 군중 아님)
- why-this-tier: 투자자 대상 매체의 '거품이냐 실적이냐' 논조. 투자자 정서의 한 축(거품 회의 vs 펀더멘털 옹호) 포착. 매체 성격상 낙관 편향 가능 → C/S-weak.
- claims:
  - C1 [sentiment]: 거품 논란에도 실제 데이터·매출이 뒷받침한다는 옹호 정서 (취지: 밸류에이션이 2000년 닷컴버블보다 낮다)
  - C2 [sentiment]: 단, AI 버블은 섹터 전체가 아닌 '투자 포지셔닝·일부 테마주' 문제라는 선별적 경계 (취지: 테마주 과열 한정론)
  - manipulation flag: 투자정보 매체 — 종목 관심 유도 동기 가능. 낙관 진술 대표성 과대평가 금지.

## [P12-X] LIVE SIGNAL — grok→X(트위터) 1차 수집 결과 ✅ RAN
- url: grok/X query (`grok -p "Search X for 젠슨 황 방한 reaction, dated posts + engagement, 4 buckets"`)
- type: social / accessed: 2026-06-15 / reliability: C~D (S-weak~S-strong는 게시물별 차등 — 아래 주석) / grok 헤드리스 라이브 수집(2026-06-15 retrieved), 실제 X 포스트 URL·날짜·engagement 동반
- STATUS: **성공(RAN)**. grok이 2025-10 APEC·2026-06 방한 양쪽에서 15개 dated X 포스트를 4버킷으로 반환. engagement는 공개 페이지 표시값(일부 미디어 계정은 view만 표시).
- 대표성 주의: 단건 X 포스트는 본질적으로 일화적(S-weak). 단, **반복·고-engagement 패턴**(밈 확산, 셀럽화)은 S-strong에 근접. 봇/홍보 계정 가능성 carry. 정서를 사실로 세탁 금지.

### (1) 국민적 반응·셀럽화 [theme T1]
  - C1 [sentiment, S-strong]: 깐부치킨 치맥회동이 즉각 밈화 (2025-10-30 @genius_ming, 67L/243RT, verbatim: "젠슨황 이재용 정의선 깐부치킨 치맥회동 중ㅋㅋㅋ"; @YTN24 2025-10-30 "젠슨 황이 '치맥' 제안 … '깐부' 의미 담아 선택")
  - C2 [sentiment, S-strong]: T1·페이커 방문이 폭발적 반향 — "Jensen Huang Buff" (2026-06-05 @T1LoL, **4,100L/18,000RT** — 고-engagement, 팬덤 정서 강력 대표)
  - C3 [sentiment, S-weak]: 유퀴즈+시구 동시 소화에 "바쁘시네" 친근 조롱 (2026-06-02 @berrytop9, 11L/22RT, verbatim: "황사장님 시구도 하시랴, 예능도 출연하시랴 바쁘시네")
  - C4 [sentiment, S-weak/홍보주의]: NVIDIA 공식계정이 예능 출연을 직접 프로모션 (2026-06-10 @NVIDIAKorea, 66L) — manipulation flag: 기업 1차 계정, 셀럽화 정서를 기업이 능동 조성
  - C5 [sentiment, S-strong-일상침투]: 치맥 밈이 일반 가정 대화로 침투 (2026-06-07 @sun_dolphin_, verbatim: "엄마가 젠슨황 또 깐부치킨 먹었다고 우리도 먹어보자고 함ㅋㅋㅋ") — 셀럽 소비가 식생활 모방으로 확산된 일화

### (2) 투자자 기대 vs 거품 경계 [theme T2]
  - C6 [sentiment, S-weak]: 개미 호재 흥분 — HBM4 3사 인증 (2026-06-05 @travel_invest, 1L, "🚀 … HBM4 모두 인증 완료! 🔥")
  - C7 [sentiment, S-weak]: 호재-악재 정면충돌 인지 (2026-06-05 @marketradar_kr, 2L/2RT, verbatim: "'HBM 더 만들어달라' 외친 날, 코스피는 왜 -1.60%로 밀렸나")
  - C8 [sentiment, 중간]: 엔비디아 'Catch-22' 과열 딜레마 분석 공유 (2025-11-14 @GuteslaX, 36L/33RT, verbatim: "실적이 너무 좋으면 … GPU 투자 과열 우려가 커질 수 있다")

### (3) 산업계·반도체 반응 [theme T3]
  - C9 [sentiment, S-weak]: 황-최태원 부스 회동 화제 ("아름답다") (2026-06-02 @ohmahahm, 50L/44RT)
  - C10 [sentiment, 중간]: 메모리 투자자 낙관 — "내년은 HBM의 해" (2026-06-02 @Liberty0918, 138L/90RT, verbatim: "올해가 낸드의 해였다면, 내년은 HBM의 해가 될 것 … 삼성 vs SK하이닉스 vs 마이크론")

### (4) 비판적 여론 — 과열·거품·종속 [theme T4]
  - C11 [sentiment, 중간/매체]: "BTS 공연 같았지만" 종속·플랜B 부재 경고 (2026-06-10 @BusinessPostKR, engagement 미표시, verbatim: "한국 AI인프라가 엔비디아 기술에 과도하게 종속될 수 있다는 경고 … 우리는 플랜B가 있을까?")
  - C12 [sentiment, 중간]: 'national event/chimaek' 화려함 vs 실제 새 시그널은 피지컬 AI라는 냉정 분석 (2026-06-10 @PhotonCap, 31L/10RT, "turned into a national event … but the signal that was actually new is the physical AI")
  - C13 [sentiment, 중간]: vendor lock-in·탈NVIDIA 동기 역설 지적 (2026-06-01 @Tesla_Teslaway, 84L/82RT, verbatim: "NVIDIA가 CPU까지 먹으면 고객의 탈NVIDIA 동기는 오히려 커질수가 있음")

### grok 요약 패턴(참고, 2차 해석)
- 2025 APEC: 치맥·깐부치킨 밈 → GPU 26만장·HBM 뉴스 / 2026 방한: T1·유퀴즈·시구 대중문화 확산 + HBM4 인증 호재 / 투자자: 랠리 기대 vs 환율·차익실현·과열 경계 / 비판: 화려함 뒤 종속·재연출(re-staging)·lock-in 우려.
- 채점 주의: grok 자체 요약은 2차 합성 — 1차 포스트(C1~C13)만 증거로 사용, 요약표는 맥락 참고용.
