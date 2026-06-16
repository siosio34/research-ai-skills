# P9 — 밸류에이션·수급 (quant/data) 증거

> 관점: 핵심 수혜 후보의 정량 데이터(이벤트 전후 주가, YTD/1년 수익률, 거래량, 외인/기관 수급, PER/PBR/시총, 컨센서스)로 "선반영" 여부를 정량 판단.
> 기준일(accessed): 2026-06-15. 모든 수치는 출처+날짜와 함께.
>
> **중대 주의(데이터 한계):** 젠슨 황 한국 방문은 **두 차례**다. ① **2025-10-30~11-01 경주 APEC**(브리프의 주제, "GPU 26만장" 발표) ② **2026-06초 재방한**("8개월 만의 방한", 6/8 전후 "검은 월요일" 조정). 본 증거는 두 이벤트의 정량 데이터를 모두 수집하되 **반드시 어느 이벤트인지 구분**한다. 일부 2차 매체(블로그/주가예측 사이트)는 신뢰도 C~D이며, 1차 거래소·증권사·IR 수치로 교차검증되지 않은 값은 notes에 명기.

---

## [P9-1] [APEC 2025]엔비디아, 한국에 GPU 26만장 푼다 — 매일일보 / 전자신문
- url: https://www.m-i.kr/news/articleView.html?idxno=1297953 ; https://www.etnews.com/20251031000207
- type: news (이벤트 1차 보도)
- published: 2025-10-31 ; accessed: 2026-06-15
- reliability: B (전국 일간/전자신문, 발표 사실 보도. 종목 수치는 아님)
- why-this-tier: 이벤트 팩트(GPU 26만장, 주체)는 명확하나 본 관점의 핵심인 종목별 정량은 미포함.
- claims:
  - C1 [fact]: 2025-10-31~11-01 경주 APEC 정상회의에서 엔비디아가 한국에 **GPU 26만장** 공급 발표. 공공+민간 공동 구축. (이벤트1 기준선)
  - C2 [fact]: 수령 주체로 삼성·SK·현대차·네이버 등 거론. 이재용·최태원·정의선·이해진 + 대통령 접견.
- contradicts: 없음
- notes: 이것이 "이벤트1"의 정량 분석 기준일(t0 ≈ 2025-10-30~11-03).

## [P9-2] 젠슨 황 방한 수혜주 주가 — 시사저널e
- url: https://www.sisajournal-e.com/news/articleView.html?idxno=416471
- type: news (증권/종목)
- published: 2026-06 초(이벤트2 국면) ; accessed: 2026-06-15
- reliability: B (증권 전문 매체, 종가/등락 수치 명기)
- why-this-tier: 종목별 종가·등락을 날짜와 함께 제시. 단 절대수준이 이벤트2(2026-06) 국면 값으로 보임 → 이벤트 귀속 주의.
- claims:
  - C1 [fact]: **삼성전자** 전일 종가 105,200원 → 장중 신고가 105,800원 → 익일 종가 103,900원(전일대비 +3,400원). (주의: 이 절대수준은 액면분할 전·또는 2025년 국면 값으로 추정 — 2026-06 삼성은 32만원대[P9-7]와 불일치. 매체 내 시점 혼재 가능 → C신뢰)
  - C2 [fact]: **SK하이닉스** 전일 535,000원 → 익일 567,000원(+9,000원 보도), **시총 400조원 첫 돌파**, 신용등급 AA/긍정적 상향.
  - C3 [fact]: 코스닥 광통신주 상한가 — 빛과전자 +29.97%, 에이스테크 +29.88%(이틀 연속 상한가), 이노인스트루먼트 +29.83%.
- contradicts: P9-7(삼성 2026-06 = 32만원대)와 절대수준 불일치 → 본 기사 삼성 수치는 이벤트1(2025년) 국면 또는 표기오류로 간주.
- notes: SK하이닉스 시총 400조 첫 돌파는 이벤트1(2025-11) 직후 마일스톤으로 정합. 567,000원은 2025-11-03 장중 60만 고가[P9-9]와 정합.

## [P9-3] 젠슨 황 수혜주 차익실현 — 다음/증시키워드
- url: https://v.daum.net/v/20260608075905608
- type: news (증시 데일리)
- published: 2026-06-08 ; accessed: 2026-06-15
- reliability: B (데일리 시황, 등락률·수급 명기)
- why-this-tier: 이벤트2 국면(2026-06)의 정확한 일간 등락률과 KOSPI 외인/기관 순매도 금액 제공.
- claims:
  - C1 [fact]: 2026-06-05 종가 기준 — **삼성전자 -6.40%, 329,000원**(장중 325,000원); **SK하이닉스 -9.92%, 2,070,000원(207만)**; **LG전자 -7.62%, 122,900원**; **네이버 -4.49%**.
  - C2 [fact]: 하락 원인 — 美 브로드컴 부진 실적으로 AI 인프라주 투심 위축 + 원/달러 1500원대 중반 급등.
  - C3 [fact]: 2026-06-05 유가증권시장 **외국인 -3조5,391억, 기관 -9,398억, 개인 +4조2,211억** 순매수/매도. 전기전자 업종 외인·기관 매도 집중.
- contradicts: 없음 (이벤트2 국면 조정)
- notes: SK하이닉스 207만 = 미분할 기준. 삼성 329,000원 = 2026-06 실제 수준([P9-7] 정합).

## [P9-4] 엔비디아 젠슨 황 방한 소식에 주가 들썩 — 조세일보
- url: https://m.joseilbo.com/news/view.htm?newsid=569327
- type: news (종목 등락 나열)
- published: 2026-06(이벤트2) ; accessed: 2026-06-15
- reliability: C (등락률·종가 제시하나 매체 내 날짜 "2월 10일" 표기와 가격 수준 불일치 → 파싱/표기 신뢰 낮음)
- why-this-tier: 이벤트2 국면 종목별 등락 폭넓게 제공하나 일자 표기 불명확.
- claims:
  - C1 [fact]: (2026-06 국면 추정) **SK하이닉스 +1.65% → 2,324,000원(232만)**; **네이버 +4.79% → 284,500원**; **삼성전자 +1.45% → 375,000원**; **LG전자 +15.38% → 140,300원**; **레인보우로보틱스 +15.48% → 1,862,000원**.
  - C2 [fact]: 협력 분야로 HBM 칩셋·클라우드·데이터센터 GPU 지목(LG·네이버·삼성·SK·두산 협력).
- contradicts: 삼성 375,000원 vs [P9-3] 329,000원(6/5) — 동일 국면 내 시점 차이거나 표기오류. 레인보우 186만 vs [P9-10] 6/12 65.4만 → **대폭 불일치(주의: 레인보우 수치 매우 의심스러움, 액면분할/표기오류 가능)**.
  - notes: 일자·일부 절대수준 신뢰 낮아 **방향성(상승/하락) 위주로만** 사용 권고. 레인보우 186만은 채택 보류.

## [P9-5] SK하이닉스 2026 선행 PER 첫 삼성전자 추월 — 스톡플러스
- url: https://newsroom.stockplus.com/breaking-news/16174
- type: news/data
- published: 2026 상반기 ; accessed: 2026-06-15
- reliability: B
- claims:
  - C1 [fact]: **SK하이닉스 2026E 선행 PER 6.79배**로 **삼성전자 6.77배** 첫 추월. (메모리 슈퍼사이클 이익 급증 반영 → 선행 PER은 오히려 낮음)
- contradicts: 후행/현재 PER은 별개(아래 P9-6 참조).
- notes: "선반영" 판단 핵심 — 주가 급등에도 선행 PER이 한 자릿수면 이익 추정 동반 상승 의미(밸류 부담 제한적).

## [P9-6] SK하이닉스 종합 지표 — 다음금융/와이즈리포트/톱스타뉴스
- url: https://m.finance.daum.net/quotes/A000660/home ; https://comp.wisereport.co.kr/company/c1010001.aspx?cmp_cd=000660 ; https://www.topstarnews.net/news/articleView.html?idxno=16092055
- type: data (시세/지표 집계)
- published: 2026-05~06 ; accessed: 2026-06-15
- reliability: B (시세 데이터, 단 톱스타뉴스는 자동집계)
- claims:
  - C1 [fact]: 2026-06-12 SK하이닉스 종가 **2,150,000원(215만)대** 마감.
  - C2 [fact]: 2026-06-12 기준 (후행)PER **20.77배**, 동일업종 PER 21.23배와 유사.
  - C3 [fact]: 2026E BPS 448,465원에 PBR **4.0배** 적용 수준.
  - C4 [fact]: 2026-05-28 외국인 지분율 **51.65%**. 2026년 들어 주가-외인보유수 상관 약화, 주가 상승에도 외인 보유주식수 감소(역행).
  - C5 [fact]: 2026-05-28 SK하이닉스 +2.05%, 외국인·기관 수급 동반(단 거래소 외인 순매도 보도도 병존 → P9-3 참조).
- contradicts: C2(현재 PER 20.8배) vs P9-5(선행 PER 6.8배) — 시점/기준(후행 vs 2026E) 차이로 정합.
- notes: PBR 4.0배는 역사적으로 높은 편(반도체 사이클 고점 신호 가능). 외인 보유수 감소 = 추가 수급 부담.

## [P9-7] 삼성전자 종합 지표 — MBC/머니투데이/유진·하나·KB 리포트
- url: https://imnews.imbc.com/replay/2026/nwdesk/article/6826849_37004.html ; https://www.mt.co.kr/stock/2026/05/31/2026052918022396095 ; https://www.eugenefn.com/common/files/amail//20260130_005930_sophie.yim_114.pdf
- type: news + 증권사 리포트
- published: 2026-01~06 ; accessed: 2026-06-15
- reliability: A~B (증권사 리포트 A, 시황 뉴스 B)
- claims:
  - C1 [fact]: 2026-06-12 삼성전자 종가 **322,500원**. 시가총액 **2,000조원(2천조) 돌파**.
  - C2 [fact]: 밸류 — 2026E PER **7.3배**, PBR **2.1배**(2026-06 추정). 2025년 말 리포트 기준 2026E PER 9.5배·PBR 1.4배.
  - C3 [fact]: 목표주가 — 유진투자증권 210,000원(2026-01-30, 상향, 분할 전 기준); KB증권 450,000→530,000원 상향; FnGuide 2026E 영업이익 컨센서스 약 351.6조원(주의: 수치 과대 가능, 검증요).
  - C4 [fact]: 2026-05-31 자사주 매입 + **HBM4E 세계 첫 출하**로 주가 고공행진.
- contradicts: 목표가 210,000원(1월) vs 현재가 322,500원(6월) → 1월 이후 급등으로 목표가 추월, 컨센서스 상향 추세.
- notes: 영업이익 컨센 351.6조원은 비현실적(삼성 사상최대도 ~50조대) → **WebFetch 요약 오류로 판단, 채택 배제**. PER/PBR/주가는 정합.

## [P9-8] SK하이닉스 2025년 연간 수익률 + 액면분할 논의 — 매거진한경/뉴스웍스/CEO매거진
- url: https://magazine.hankyung.com/business/article/202601016775b ; https://www.newsworks.co.kr/news/articleView.html?idxno=840631 ; https://www.ceomagazine.co.kr/ko-kr/articles/34902
- type: news
- published: 2026-01~03 ; accessed: 2026-06-15
- reliability: B
- claims:
  - C1 [fact]: SK하이닉스 2025-01 약 170,000원대 시작 → 2025년 말 **651,000원, 연간 +280%**.
  - C2 [fact]: 2026년 들어 액면분할(10:1 유력, 현 액면가 5,000원) 논의 활발하나 **미실행**. 2026-03-24 SEC에 ADR 상장 F-1 비공개 제출(연내 NYSE 목표).
- contradicts: 없음
- notes: **분할 미실행 확정** → 215만/232만 등은 모두 미분할 절대가. 2025년 +280%는 이벤트1 전후 급등의 정량 핵심.

## [P9-9] SK하이닉스 2025-11 고가 + 시총 비중 — 나무위키/매일신문
- url: https://namu.wiki/w/SK하이닉스 ; https://www.imaeil.com/page/view/2026051510015016878
- type: wiki/news
- published: 2025-11~2026-05 ; accessed: 2026-06-15
- reliability: C (나무위키) / B (매일신문)
- claims:
  - C1 [fact]: **2025-11-03 장중 600,000원** 당시 최고가 경신(이벤트1 직후 피크).
  - C2 [fact]: 2025년 말 SK하이닉스 시총 비중 도약(반도체 내 66.8% 언급). 2026-05 삼성 vs SK하이닉스 코스피 시총 1위 격전.
- contradicts: 없음
- notes: 이벤트1 t0(10/30) 약 535,000원 → 11/03 60만 고가 → 연말 65.1만 → 2026-06 215만. 이벤트1 직후 단기 +6~12%, 이후 구조적 추가 +230%대.

## [P9-10] 이수페타시스 종합 지표 — 톱스타뉴스/주달/인베스팅/민심뉴스
- url: https://www.topstarnews.net/news/articleView.html?idxno=16057387 ; https://www.judal.co.kr/?view=stockAI&shareToken=b05e1ryQSfJRiyhl ; https://www.investing.com/equities/isupetasys ; https://www.minsimnews.com/news/articleView.html?idxno=41272
- type: data/news
- published: 2026-04~05 ; accessed: 2026-06-15
- reliability: C~B (주달=AI분석 C, 인베스팅 B)
- claims:
  - C1 [fact]: 2026-05-08 이수페타시스 **141,400원**. 52주 레인지 **36,800~165,000원**. 시총 약 **9.4조원(9조3,963억)**.
  - C2 [fact]: PER **37.19배**, PBR **13배**. EPS 2025 2,257원 → 2026E 3,598원.
  - C3 [fact]: 12개월 평균 목표주가 **175,000원**(최고 270,000·최저 114,000). 1년 전 적정 목표가 평균 55,392원 → 2026-05-10 167,500원.
  - C4 [fact]: 매출의 **40%+ 가 엔비디아**향(서버 PCB/MLB 핵심 공급사).
  - C5 [fact]: 2026-04-23 **-6.26% 급락**(외인·기관 수급 엇갈림, 변동성 확대).
- contradicts: 없음
- notes: 52주 저점 36,800 → 고점 165,000 ≈ **+348% 1년 변동폭**. PBR 13배·PER 37배 = 고밸류(선반영 강함). 한 블로그는 "2,858원→156,600원" 장기 수익률 언급(검증 불가, 액면 기준 상이 가능).

## [P9-11] 한미반도체 지표 — 와이즈리포트/주달/원포캐스트/한경유레카
- url: https://comp.wisereport.co.kr/company/c1010001.aspx?cmp_cd=042700 ; https://www.judal.co.kr/?view=stockAI&shareToken=D8jjZROYXdg0En3M ; https://wonforecast.com/hanmi-semiconductor ; https://eureka.hankyung.com/insight/detail/16656
- type: data/news (일부 주가예측 D)
- published: 2026-05~06 ; accessed: 2026-06-15
- reliability: C (예측사이트 D, 와이즈 B)
- claims:
  - C1 [fact]: HBM TC본더 세계 1위. 삼성·SK하이닉스·마이크론 공급.
  - C2 [estimate]: 2026-06 주가 예측 범위 392,160~527,605원, 평균 463,266원(원포캐스트, **예측치 — D, 사실 아님**).
- contradicts: 없음
- notes: **한미반도체는 실제 시총/PER/현재가 1차 수치 확보 실패** — open follow-up. SK하이닉스 발주 사이클 따라 변동성 큼(한경 "엔비디아에 따라 달라진다"). 세대일보 영상은 "한미 급락 vs 이수페타시스 폭등" 디커플링 시사.

## [P9-12] 전력 인프라 3사(HD현대일렉트릭·LS일렉트릭·효성중공업·두산에너빌리티) — 인베스팅/알파스퀘어/EKN/인베스트조선/산업뉴스
- url: https://kr.investing.com/equities/hyundai-electric-energy-systems-consensus-estimates ; https://alphasquare.co.kr/home/theme-factor?theme-id=44 ; https://m.ekn.kr/view.php?key=20251015020135948 ; https://www.investchosun.com/site/data/html_dir/2026/04/27/2026042780117.html ; https://www.industrynews.co.kr/news/articleView.html?idxno=82096
- type: data/news
- published: 2025-10~2026-06 ; accessed: 2026-06-15
- reliability: B (인베스팅·인베스트조선 B, 알파스퀘어 자동집계 C)
- claims:
  - C1 [fact]: **HD현대일렉트릭** — 2026-06-12 시총 약 **9조4,984억원**(코스피 46위). 52주 레인지 **366,500~1,430,000원**. 애널 20인 평균 목표주가 1,393,186원(최고 1,630,000·최저 588,727), 상승여력 +40%.
  - C2 [fact]: **LS일렉트릭** — 2026-06-12 종가 **222,500원**, YTD **+100%**(2026-02 별도 보도 +108%), 2026E PER **약 41배**. 목표가 교보 240,000·DS 780,000(주의: DS 780,000은 분할 전/표기 의심)·일부 250,000원.
  - C3 [fact]: **효성중공업** — 1,375,000원 → 1,607,000원 **+16.9%**, 사상 최고가 경신(2025 하반기 랠리).
  - C4 [fact]: **두산에너빌리티** — 美 빅테크와 380MW급 가스터빈 2기 공급계약(AI 전력시장 진입). 2026-06 주가 예측 범위 75,057~106,900원(원포캐스트=D).
  - C5 [fact]: HD현대일렉트릭 2025-09 텍사스 2,778억원, 2026-01 765kV 변압기 986억원 수주. 데이터센터 전력 447TWh(2025)→565TWh(2026E).
  - C6 [fact]: 2025-10 전력 인프라株 동반 랠리(두산·LS·효성·HD현대). 2026-1Q K전력 빅3 나란히 최대 실적.
- contradicts: 없음
- notes: HD현대일렉트릭 52주 +290%(36.6만→143만). LS PER 41배·YTD+100% = 고밸류. 전력주는 이벤트1·2와 직접 연동보다 **AI capex 구조 테마**로 통합 상승. 두산·효성 정확 시총/PER 1차 수치 미확보 — follow-up.

## [P9-13] 네이버 / 레인보우로보틱스 지표 — 뉴스핌/밸류딥다이브/톱스타/중앙이코노미
- url: https://www.newspim.com/news/view/20260609000067 ; https://valuedeepdive.com/naver-stock-price-ai-commerce-analysis/ ; https://www.topstarnews.net/news/articleView.html?idxno=16076913 ; https://www.joongangenews.com/news/articleView.html?idxno=525597 ; https://comp.wisereport.co.kr/company/c1010001.aspx?cmp_cd=277810
- type: news/data
- published: 2026-06 ; accessed: 2026-06-15
- reliability: B~C
- claims:
  - C1 [fact]: **네이버** — 2026-06-09 목표주가 320,000원 상향("AI 팩토리 가치 반영"). 2026-06 주가 약 234,000원대. 2026E 매출 134조 전망(주의: 과대 가능, 검증요).
  - C2 [fact]: **레인보우로보틱스** — 2026-06-01 장중 797,000원(+13.53%); 2026-06-12 장중 654,000원(+8.10%). 시총 2026-06-01 약 15조3,841억 → 2026-06-12 약 12조7,069억. **PER 10,000배 이상**(2026-06-12 10,218.75배 — 사실상 이익 미미, 극단 밸류).
- contradicts: P9-4의 레인보우 1,862,000원(186만)과 **대불일치** → P9-4 레인보우 수치 폐기, **본 항목(65.4만~79.7만) 채택**.
- notes: 네이버 매출 134조는 비현실(2025 실제 ~10조대) → WebFetch 요약 오류, 배제. 레인보우 PER 1만배+ = 펀더멘털 무관 테마 밸류(피지컬AI 기대 선반영 극심).
