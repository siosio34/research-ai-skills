# P11 — 정량/데이터 (수치 전담) Evidence Ledger

> 모든 수치는 value·unit·date·source·confidence로 검증. 추정/분쟁 수치는 명시. 2025-10 APEC 발표분과 2026-06 방한 후속을 구분.

## [P11-1] Nvidia strikes AI alliance with S.Korea, pledges 260,000 GPUs worth $9.8 billion by 2030 (KED Global)
- url: https://www.kedglobal.com/tech,-media-telecom/newsView/ked202510310020
- type: news / published: 2025-10-31 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 한국경제 영문, 총량·총액·기간을 한 문장에 명시(핵심 금액 산정 근거).
- claims:
  - C1 [fact]: 총 260,000 GPU, 2030년까지 최대 14조원(약 $9.8B) 규모. (verbatim: "260,000 GPUs worth $9.8 billion by 2030")
  - C2 [fact]: 정부 약 5만장, 4대 그룹(삼성·SK·현대·네이버) 합계 21만장.
  - C3 [analysis]: 14조원 = 26만장 × 블렌디드 단가(2025-2030 누적 딜밸류). → 14조÷26만 ≈ 5,380만원/장(~$38K). 단가는 역산 추정치(공식 단가 미공개), Blackwell/Rubin 혼합·SW·서비스 포함 가능성 → 단순 칩단가 아님.

## [P11-2] Korea begins rollout of 10,000 Nvidia GPUs under 260,000-unit plan (Korea Herald)
- url: https://www.koreaherald.com/article/10678398
- type: news / published: 2026-02경 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 기업별 배분을 가장 정밀하게 분해 + 1차 롤아웃 실물 수치.
- claims:
  - C1 [fact]: 배분 — 정부 52,000 / 삼성 50,000 / SK 50,000 / 현대차 50,000 / 네이버클라우드 60,000 = 합계 262,000(헤드라인 "26만"). → 정부분이 5만이 아니라 52,000으로 명시(소스 간 5만~5.2만 편차).
  - C2 [fact]: 1차 배포분 4,336장 = H200 2,296 + B200 2,040. 추가 B200 6,120장은 국가급(소버린 AI 파운데이션) 예약.
  - C3 [fact]: 민간 신청기업은 시장가의 5~10% 부담, 청년창업기업 추가 50% 할인, 대학·공공연구소 무상. → GPU '단가'가 용도별로 다르게 적용됨을 시사(시장가 기준 존재).

## [P11-3] GPU 26만 장과 내년도 AI 예산 (대한민국 정책브리핑) [P4-5 교차]
- url: https://www.korea.kr/news/policyNewsView.do?newsId=148954462
- type: news(정부) / published: 2025-10/11 / accessed: 2026-06-15 / reliability: A
- why-this-tier: 정부 공식 — "26만"을 확정 총량으로 규정, 전세계 최대 규모 주장.
- claims:
  - C1 [fact]: "엔비디아가 확인한 26만 장이라는 확정적 수치는 전세계에서 우리가 가장 큰 규모." → 26만 = 정부+4대 그룹 약정 총합(확정분).

## [P11-4] 엔비디아 '21만대 이상' 블랙웰 GPU / 30만 보유전망 (머니투데이) [P4-4 교차]
- url: https://www.mt.co.kr/industry/2025/10/31/2025103112543473233
- type: news / published: 2025-10-31 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 5개 GPU 수치(26만/25만+/21만/30만)의 의미 분해 — 분쟁 해소 핵심.
- claims:
  - C1 [fact]: 21만 = 4대 기업 약정분만(삼성5+SK5+현대5+네이버6만). 헤드라인 "21만대 이상"=기업분.
  - C2 [fact]: 레이먼드 테(NVIDIA APAC): "한국 보유 GPU가 6만5000대 → 30만 대 이상으로 늘어난다." → 30만 = 국가 총 보유량 미래전망(기존 6.5만 포함, 약정 26만 외 기타분 포함).

## 5개 GPU 수치 의미 정리 (resolved)
| 수치 | 의미 | 출처 |
|---|---|---|
| 26만(260,000) | NVIDIA 공식 약정 총량 = 정부+4대그룹 (확정) | NVIDIA Newsroom / 정책브리핑 [A] |
| 25만+(over a quarter-million) | NVIDIA 공식 보도자료 영문 표현(=26만 동일) | NVIDIA Newsroom [A] |
| 21만(210,000) | 4대 기업 약정분만(정부 5만 제외) | KED/머니투데이 [B] |
| 27만(262,000) | 정부 52,000 적용 시 합산(5만→5.2만 보정) | Korea Herald [B] |
| 30만(300,000+) | 국가 총 보유량 미래 전망(기존 6.5만+약정 등) | 머니투데이/레이먼드 테 [B] |

## [P11-5] 반도체: 2026~2027 HBM Update (한국투자증권 리서치)
- url: https://truefriend.com/main/research/research/StrategyDetail.jsp?jkGubun=6&id=152650
- type: data(증권리서치) / published: 2026 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 581억$ 시장규모 수치의 1차 한글 출처(브로커리지 리서치).
- claims:
  - C1 [data]: 2026 글로벌 HBM 시장 규모 581억$(≈58.1B), 메모리반도체 전체 5,632억$ 전망. → 브리프의 "581억$" 검증됨(증권 추정치).

## [P11-6] BofA / SK하이닉스 뉴스룸 2026 전망 (SK hynix Newsroom)
- url: https://news.skhynix.com/2026-market-outlook-focus-on-the-hbm-led-memory-supercycle/
- type: vendor(블로그·인용) / published: 2026 / accessed: 2026-06-15 / reliability: B
- why-this-tier: HBM 시장규모 분쟁 해소 — 기관별 추정치 편차 명시.
- claims:
  - C1 [data]: BofA 추정 2026 HBM 시장 $54.6B(전년比 +58%). → 581억$(한투)와 546억$(BofA) 편차 존재 → 기관별 방법론 차이, "약 $55~58B" 레인지로 제시 권장.
  - C2 [data]: 2026 HBM3E ≈ 출하량 2/3, HBM4 ≈ 1/3(비중 점증). 일부 애널리스트는 매출기준 HBM4 55%/HBM3E 45% 전망(분쟁).
  - C3 [data]: SK하이닉스 HBM 점유 — 2Q25 출하 62%, 3Q25 매출 57%. Goldman 2026 50%+ 전망. UBS: Rubin HBM4 ~70%.

## [P11-7] TrendForce: 2026 HBM 비트 점유율 (포쓰저널/TrendForce 인용) [P3-6 교차]
- url: https://www.4th.kr/news/articleView.html?idxno=2107631
- type: data(TrendForce 인용) / published: 2026 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 3사 2026 점유율 분쟁의 1차 데이터(TrendForce 출처 명시).
- claims:
  - C1 [data]: TrendForce 2026 HBM 비트 점유율 — SK 50% / 삼성 28% / 마이크론 22%. (2025: SK 59% / 삼성 20% / 마이크론 20%).
  - C2 [note]: 단, P3-10(TradingKey)은 SK ~53%/삼성 ~38%/마이크론 ~9% 추정, 한투(P11-5 계열)는 2025 SK 61%/삼성 18%/마이크론 22% → 기관별·연도별 편차 큼. 비트 vs 매출 vs 출하 기준 혼재. confidence MED.

## [P11-8] Vera Rubin HBM4 공급 점유 추정 (초이스스탁/UBS·카운터포인트 인용)
- url: https://choicestock.co.kr/stock/news_view/136414
- type: data(애널리스트 인용) / published: 2026-05 / accessed: 2026-06-15 / reliability: C
- why-this-tier: 브리프의 "SK 60-70%? 삼성 25-30%?" 검증.
- claims:
  - C1 [data]: UBS — Vera Rubin HBM4 SK하이닉스 점유 ~70%(시장컨센서스 50~54% 상회). → SK 60~70% 주장은 UBS發 상단치.
  - C2 [data]: Counterpoint — 삼성 HBM4 본격화 시 2026 연간 점유 30%+ 가능. → 삼성 25~30% 주장 근거.
  - C3 [analysis]: TrendForce — "어느 한 업체도 Rubin 전체 수요 단독 충족 불가" → NVIDIA 3사 모두 포함 가능성. Rubin HBM4 분배는 미확정 추정치, confidence LOW~MED.

## [P11-9] 코스피 사상 최고 8476.15 (서울신문/거래소) [P6-1 교차]
- url: https://www.seoul.co.kr/news/economy/2026/05/29/20260529500225
- type: news(거래소 종가) / published: 2026-05-29 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 거래소 종가 1차 수치.
- claims:
  - C1 [fact]: 코스피 5/29 종가 8476.15, +290.86p(+3.55%), 마감 기준 사상 최고. 삼성전자 +5.84%(317,000원), SK하이닉스 +1.92%(2,333,000원).
  - C2 [fact]: 코스피 6/1 종가 8,788.38, +312.23p(+3.68%), 거래대금 80.3조원(세종의소리/P6-2).

## [P11-10] 삼전닉스 시총 비중 50%+ (더스쿠프/서울경제 종합) [P6-3 교차]
- url: https://www.thescoop.co.kr/news/articleView.html?idxno=310365
- type: news / published: 2026-06 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 시총 쏠림 핵심 지표(거시 리스크).
- claims:
  - C1 [fact]: 5/29 기준 삼성전자+SK하이닉스 코스피 시총 비중 50.7%(사상 첫 절반 초과). 양사 시총 합 3,500조원+(타 시점 50.3%).
  - C2 [fact]: 삼성전자+삼성전자우 합산 시총 2,015.75조원(첫 2,000조 돌파, 5/29).
  - C3 [fact]: 6/1~5 코스피 일간 평균 변동률 3.9%(3월 미-이란 전쟁 3.7% 상회).
  - C4 [fact]: 6/5 삼성전자 -6.40%(329,000원), SK하이닉스 -9.92%(2,070,000원) — 차익실현 급락(P6-4).

## [P11-11] 현대차 30억$ + 새만금 9조원 (코리아헤럴드·프레시안·이데일리 종합) [P1/P4 교차]
- url: https://www.pressian.com/pages/articles/2026060817293566096
- type: news / published: 2026-06-08 / accessed: 2026-06-15 / reliability: B
- why-this-tier: $3B(NVIDIA 공동투자)와 9조원(새만금, 전북도 협약)을 구분 — 금액 혼동 방지.
- claims:
  - C1 [fact]: 현대차그룹-NVIDIA 약 30억$(≈4조2,843억원) 공동투자: NVIDIA AI Technology Center + 현대차 Physical AI Application Center 설립. (2025-10 발표분)
  - C2 [fact]: 현대차그룹, 2026-03 전북특별자치도와 새만금 총 9조원 투자협약(AI데이터센터·로봇클러스터·수전해·태양광·AI수소시티). → NVIDIA $3B과 별개 항목.
  - C3 [analysis]: 황(2026-06-08 현대차 본사): "새만금은 'AI밸리'가 될 것" — NVIDIA 데이터센터 참여 의향 표명(서명 아님).

## [P11-12] SK AI팩토리 / 네이버 AI팩토리 전력·규모 (NVIDIA 블로그·뉴스핌) [P4-7/P6-7 교차]
- url: https://blogs.nvidia.co.kr/blog/sk-group-ai-factory/
- type: vendor / published: 2025-10-31 / accessed: 2026-06-15 / reliability: A
- why-this-tier: AI팩토리 GPU수·전력·완공시점 1차 사양.
- claims:
  - C1 [fact]: SK AI팩토리 5만+ GPU(국내 최대), 1단계 2027년 말 완공. SKT 초기 RTX PRO 6000 Blackwell 2천+. 2026-06 후속: GW급으로 확대 논의(NVIDIA DSX, P4-8).
  - C2 [fact]: SK — 2027 울산 100MW 하이퍼스케일 데이터센터(P1-4).
  - C3 [fact]: 네이버 — 데이터센터 55MW+ 확장, 2030년까지 1GW급 AI팩토리 구축. 증권가 AI팩토리 사업가치 11.1조원 반영(P6-6).

## [P11-13] 1차 GPU 예산 1조4,600억원 (정책브리핑) [P4-6 교차]
- url: https://www.korea.kr/news/policyNewsView.do?newsId=148956932
- type: news(정부) / published: 2026-02경 / accessed: 2026-06-15 / reliability: A
- why-this-tier: 정부 1차 확보 GPU 예산·물량 공식.
- claims:
  - C1 [fact]: 1차 추경 H200 3,056장 + B200 10,080장 = 1만3천여 장, 1조4,600억원. 2026-02부터 클라우드 3사 순차 배분.
  - C2 [analysis]: 정부분 단가 역산: 1조4,600억 ÷ 13,136장 ≈ 1.11억원/장(~$78K). → H200/B200 고가 + 인프라 포함 추정. P11-2 1차 4,336장과 집계 기준 다름(추경 확보분 vs 실배포분) → 혼동 주의.

## [P11-14] 회동 기업 수 9곳+ (헤럴드경제/AI타임스/나무위키 종합) [P1 교차]
- url: https://biz.heraldcorp.com/article/10766589
- type: news / published: 2026-06 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 2026 방한 회동 기업 수·구성.
- claims:
  - C1 [fact]: 2026-06 방한 회동 국내 기업 9곳+ — 삼성전자·SK하이닉스·SKT·현대차그룹·LG전자·네이버·크래프톤·NC AI 등 + 스타트업(업스테이지·프렌들리AI·트웰브랩스·파일러·노타).
  - C2 [fact]: 배경훈 부총리 회동서 "GPU 26만장 차질없이 도입" 재확인.

## 분쟁·추정 수치 요약 (resolution log)
- GPU 26만 vs 21만 vs 30만: 26만=확정 약정 총량(정부+4사), 21만=기업분만, 30만=국가 미래 총보유 전망, 25만+=영문 동일표현, 27만=정부 5.2만 보정 합산. RESOLVED.
- HBM 2026 시장규모: 한투 $58.1B vs BofA $54.6B → "약 $55~58B" 레인지. MED.
- 2026 HBM 점유율: TrendForce SK50/삼성28/마이크론22(비트) vs 한투 2025 SK61/삼성18/마이크론22 vs TradingKey SK53/삼성38/마이크론9 → 기준·연도·기관별 편차. SK 1위는 일관, 정확 %는 MED.
- Vera Rubin HBM4: SK ~70%(UBS, 컨센 50~54% 상회) / 삼성 30%+(Counterpoint) → 모두 추정. LOW~MED.
- GPU 단가: 14조÷26만 ≈ 5,380만원(~$38K) 블렌디드 vs 정부 1차 1.11억원/장 → 집계기준·세대·용도 상이. 모두 역산 추정, 공식 단가 미공개. LOW.
