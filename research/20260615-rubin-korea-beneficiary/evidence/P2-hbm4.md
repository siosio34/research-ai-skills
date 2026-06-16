# Evidence Ledger — P2: HBM4 경쟁구도 (SK하이닉스 vs 삼성 vs 마이크론)

기준일 2026-06-15. 신뢰도: A(1차/전문지·IR·증권) / B(메이저언론) / C(블로그·추정).

---

## E1
- id: E1
- url: https://www.mt.co.kr/industry/2026/06/05/2026060515111684507
- type: 메이저언론(머니투데이)
- published: 2026-06-05
- reliability: B+
- why-tier: 젠슨 황 내한 발언 직접 인용, 일차 발언 소스
- claims:
  - C1 [fact] 젠슨 황: "(삼성·SK하이닉스·마이크론) 세 공급사 모두 자격 심사를 통과했고 현재 HBM4를 생산 중" (2026-06-05 입국 발언)
  - C2 [fact] 젠슨 황: "모두 베라 루빈 공급을 위해 경쟁하고 있다"
- notes: 배분 비율·수율·스택 명세는 미언급. 3사 동시 퀄 통과만 확정.

## E2
- id: E2
- url: https://www.betanews.net/article/view/beta202605180091
- type: 메이저언론(베타뉴스)
- published: 2026-05-18
- reliability: B
- why-tier: 삼성 HBM4 양산·수주 종합, 다수 정량치 집약
- claims:
  - C1 [fact] 삼성 HBM4 첫 출하 2026-02-23
  - C2 [fact] 삼성 HBM4 속도 11.7Gbps(JEDEC 8.0 대비 +46%), 최대 13Gbps 튜닝; stack당 최대 3.3TB/s
  - C3 [fact] 라인업: 12단 24~36GB, 16단 48GB 준비
  - C4 [fact] 삼성 Vera Rubin 퀄 통과, 양산공급 2026-06 개시
  - C5 [fact] AMD MI400(MI455X)向 primary supplier 지정 (GPU당 332GB)
  - C6 [fact] 삼성 HBM4 수율 ~60%(2026-05; 2025 Q4 50%에서 상승); 1c D램 핫테스트 80%, 2026 목표 85%
  - C7 [fact] 평택 P4 가동 2개월 앞당김; 캐파 6만 wpm(2025말)→20만 wpm(2026 하반기) 약 3배
  - C8 [forecast] 2026 HBM 매출 전년比 3배+; 점유율 2026 28~30%+(카운터포인트)
  - C9 [forecast] SK하이닉스 Vera Rubin 초도 물량 ~70%(UBS); 2027 양사 점유율 수렴 전망(UBS)
- notes: SK 독주 균열의 핵심 정량 근거. 삼성 1c+4nm 로직 적용으로 SK 1b 대비 우위 주장.

## E3
- id: E3
- url: https://www.koreaherald.com/article/10645471
- type: 메이저언론(코리아헤럴드)
- published: 2026 상반기
- reliability: B+
- why-tier: 16단 전환 기술난이도·일정 정리
- claims:
  - C1 [fact] 16단 HBM 웨이퍼 두께 ~30㎛ vs 12단 ~50㎛; 패키지 두께 상한 775㎛(JEDEC)
  - C2 [forecast] 16단 납품 목표 Q4 2026(탐색단계); 성능평가 Q3 2026 시작 예상
  - C3 [fact] 12단 HBM4 본격 상용화 2026 초; Rubin 출시 2026 하반기; Rubin당 HBM4 8스택
  - C4 [forecast] 2026 HBM3E 비중 66%(2025 87%에서 하락)
  - C5 [sentiment] "12→16단 전환은 8→12단보다 기술적으로 훨씬 어렵다"; 공정 자체 변경 필요
- notes: 16단이 차세대 골든타임의 핵심 변별점.

## E4
- id: E4
- url: https://news.skhynix.co.kr/2026-market-outlook/
- type: 1차(SK하이닉스 IR/뉴스룸)
- published: 2026 초
- reliability: A
- why-tier: 발행사 IR 직접, 시장규모·수요 전망
- claims:
  - C1 [forecast] 2026 글로벌 반도체 ~$9,750억(+25%); 메모리 +30%대, $4,400억+
  - C2 [forecast] 2026 HBM 시장 $546억(+58% YoY, BofA)
  - C3 [forecast] 2026 HBM3E 비중 ~2/3, HBM4 점진 확대
  - C4 [fact] SK 점유율 2025 Q2 62%(출하)/Q3 57%(매출); 2026~27 50%+ 유지, Rubin HBM4 ~70%
  - C5 [forecast] BofA: SK DRAM 매출 +51%/ASP +33%, NAND +45%/ASP +26%
- notes: 발행사 자료라 낙관 편향 가능. 수요 정량 baseline으로 사용.

## E5
- id: E5
- url: https://www.trendforce.com/news/2026/02/13/news-nvidia-may-relax-hbm4-specs-as-samsung-and-sk-hynix-reportedly-face-capacity-yield-limits/
- type: 1차(TrendForce)
- published: 2026-02-13
- reliability: A
- why-tier: 시장조사기관, 수율·스펙완화 핵심
- claims:
  - C1 [fact] 엔비디아 HBM4 스펙 완화 검토: 11.7Gbps + 차하위 10.6Gbps 동시 조달 검토(공급안정)
  - C2 [sentiment] "작년보다 더 심각한 메모리 공급부족"
  - C3 [fact] 삼성 1c DRAM 수율 ~60%(2026-02); 캐파 6~7만 wpm(2025말); NVIDIA向 퀄 완료 선도
  - C4 [fact] SK NVIDIA HBM4 배분 ~60% 확보; 초기 신뢰성평가서 11Gbps급 달성 난항
- notes: SK가 11Gbps급(최상위) 난항 — 삼성 추격의 기술적 틈. 원소스 ZDNet.

## E6
- id: E6
- url: https://dealsite.co.kr/articles/159434
- type: 전문지(딜사이트)
- published: 2026 (하반기 추정)
- reliability: A-
- why-tier: 최상위급 HBM4 납품·가격·실적 전망
- claims:
  - C1 [fact] SK 최상위 11.7Gbps HBM4 공급여부 "연말께 결정"; 현재 재설계 중
  - C2 [fact] 차상위 10.6Gbps는 상대적 안정 — 올해는 차상위만 납품 가능성; 최상위는 내년 재진입
  - C3 [fact] SK HBM4: 10nm급 5세대(1c) D램 코어 + TSMC 12nm 베이스다이
  - C4 [forecast] SK 2026 영업이익 177조원 전망(전년比 +275%, KB증권)
- notes: SK 최상위 난항이 삼성에 기회. 177조 수치는 KB증권 단일 추정 — 교차검증 필요.

## E7
- id: E7
- url: 검색종합(딜사이트 152153 / tradingkey 등)
- type: 전문지 종합
- published: 2026
- reliability: B+
- why-tier: HBM4 가격 프리미엄 핵심 정량
- claims:
  - C1 [fact] SK-엔비디아 HBM4 공급가 ~500달러 중반대 vs HBM3E 12단 ~300달러 중반 → +50%↑
  - C2 [fact] SK HBM4 베이스다이 TSMC 생산으로 총원가 +30% but 가격프리미엄으로 상당부분 상쇄
  - C3 [fact] 삼성 내부 목표: SK와 동일 HBM4 12단 가격
  - C4 [forecast] HBM4E가 HBM 매출 40% 차지 시 양사 영업이익률 70%대 가능
- notes: 가격은 협상 진행형. 500달러대 vs 300달러대 = +50~67% 프리미엄.

## E8
- id: E8
- url: https://zdnet.co.kr/view/?no=20260414110036
- type: 전문지(ZDNet Korea)
- published: 2026-04-14
- reliability: A-
- why-tier: SK 물량 하향·Rubin 차질 — 모순/놀라운 점
- claims:
  - C1 [fact] SK 2026 엔비디아向 HBM4 물량 당초比 20~30% 하향 추진
  - C2 [fact] 당초 HBM4 ~60억 Gb → 20~30% 적은 수준 논의; HBM3E는 당초 80억 Gb 초과 관측
  - C3 [fact] TrendForce: Rubin GPU 출하비중 29%→22%, Blackwell 61%→71% 상향
  - C4 [sentiment] Rubin HBM4 검증 외 네트워크 인터커넥트·전력·액냉 최적화 등 과제 잔존
- notes: 핵심 모순 — Rubin 초도 램프업 지연으로 2026 HBM4 물량 자체가 줄고 HBM3E가 메움.

## E9
- id: E9
- url: https://www.businesspost.co.kr/BP?command=article_view&num=425506
- type: 전문지(비즈니스포스트)
- published: 2026 초
- reliability: A-
- why-tier: 16단 기술사양·일정 상세
- claims:
  - C1 [fact] HBM4 16단 64GB vs 12단 36GB; 웨이퍼 30㎛ vs 50㎛
  - C2 [fact] AMD MI450: HBM4 432GB(32GB×12) vs Rubin 288GB(+50%)
  - C3 [forecast] 루빈 울트라 2027 출시, HBM4 16단 12개 탑재 예상; HBM4E 20단까지
  - C4 [sentiment] 16단 박형화로 절단·연마 파손위험·휨 현상 증가
- notes: 차세대 변별점 = 16단/HBM4E 골든타임.

## E10
- id: E10
- url: https://zdnet.co.kr/view/?no=20260608150728 (+ biz.heraldcorp 10766689)
- type: 전문지(ZDNet/헤럴드경제)
- published: 2026-06-08
- reliability: A-
- why-tier: 소재·장비 수혜 정량(TC본더)
- claims:
  - C1 [fact] 한미반도체-SK하이닉스 442억원 HBM4용 TC본더 공급계약(2026-06-08)
  - C2 [fact] 한미 HBM TC본더 시장점유율 ~70%
  - C3 [forecast] 한미 2026 매출 8,010억/영익 4,015억 (보수) ~ 매출 1.08조/영익 5,645억(+64%/+52%, 낙관)
- notes: 장비 수혜 직접연동. 추정치 편차 큼.

## E11
- id: E11
- url: https://finance.yahoo.com/sectors/technology/articles/nvidia-certifies-samsung-sk-hynix-133001560.html (Investing.com 원소스)
- type: 메이저언론/통신
- published: 2026-06-05
- reliability: B+
- why-tier: 3사 퀄 통과 영문 교차확인 + 배분 추정
- claims:
  - C1 [fact] NVIDIA 2026-06-05 삼성·SK·마이크론 Vera Rubin HBM4 공급 인증 확정(젠슨 황)
  - C2 [forecast] 애널리스트 추정: SK ~60-70%, 삼성 ~25-30%, 마이크론 잔여
  - C3 [fact] 삼성 1c 수율 ~60%, 후공정 포함 실효수율 더 하락; 양산 전 웨이퍼 수율 70%+ 필요
- notes: E1 교차검증. 배분 컨센서스 SK 60-70 / 삼성 25-30 / 마이크론 ~10.

## E12
- id: E12
- url: https://www.4th.kr/news/articleView.html?idxno=2107631 / korea.counterpointresearch.com
- type: 전문지/카운터포인트
- published: 2026
- reliability: B+
- why-tier: 연간 HBM 점유율 컨센서스
- claims:
  - C1 [forecast] 2026 HBM 점유율: SK 50% · 삼성 28% · 마이크론 22% (3강 균형화)
- notes: 2025(SK 60%+) 대비 SK 하락·삼성 반등 = 독주 균열의 점유율 증거.

## E13
- id: E13
- url: https://www.epnc.co.kr/news/articleView.html?idxno=326440
- type: 전문지(EPNC)
- published: 2026
- reliability: B+
- why-tier: 삼성 퀄 '최고 평가'·계약 윤곽
- claims:
  - C1 [fact] 삼성 HBM4 엔비디아 퀄 '최고 평가'; 2026 1분기 첫 공급계약 윤곽
  - C2 [fact] 삼성 1c D램 + 4nm 로직 베이스다이; 11.7Gbps 경쟁사 대비 빠름
- notes: 삼성 기술 우위 주장 보강. 발화 주체 삼성측 편향 가능.
