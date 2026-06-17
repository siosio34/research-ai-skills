# P6: 한국 반도체 (삼성전자·SK하이닉스) — Evidence Ledger
주제: NVIDIA Vera Rubin DRAM 축소 이슈 — 악재인가 기회인가 / accessed: 2026-06-17 / recency: ON

## [P6-1] The Elec — NVIDIA, LPDDR 품귀로 SOCAMM2 용량 절반 축소
- https://www.thelec.net/news/articleView.html?idxno=11173 / news / published 2026-06-10 / accessed 2026-06-17 / reliability A / 반도체 전문매체, 1차 부품 단위 분석
- claims:
  - C1 [fact]: NVIDIA가 SOCAMM2 모듈 용량을 192GB→96GB로 축소. "수요 약화가 아닌 공급 제약" 반영 (기존 모듈=LPDDR5X 4패키지×12GB die 4단)
  - C2 [fact]: 축소에도 Vera CPU당 여전히 SOCAMM2 모듈 8개 + LPDDR5X 패키지 기판 32개 필요 → 동일 메모리 공급으로 더 많은 서버 지원 가능(기판/모듈 수 불변)
  - C3 [fact]: LPDDR 수요가 스마트폰·노트북을 넘어 AI서버·AI PC로 확대되며 급증, 2025년 중반 이후 재고 급속 소진이 품귀 원인
  - C4 [forecast]: LPDDR6 도입 후 차세대 SOCAMM에서 용량 재증가 예상
- notes: 축소 원인=LPDDR 공급부족 확정. 모듈 개수·기판 불변이 핵심(물량 측면 방어적)

## [P6-2] EBN/Investing — 반도체 급락 부른 '엔비디아 용량 축소'…알고보니 메모리 품귀 탓
- https://kr.investing.com/news/stock-market-news/article-1974421 / news / published 2026-06-06 / accessed 2026-06-17 / reliability B / 국내 경제매체, 증권가 코멘트 인용
- claims:
  - C1 [fact]: 용량 축소 뉴스로 당일(전일) 삼성전자 -6.40%, SK하이닉스 -9.92% 급락
  - C2 [fact]: 메리츠증권 분석 — "192GB 모듈 물량이 반절로 줄어든 대신 96GB 모듈 주문량은 6배 가까이 폭증" → 전체 출하량 증가
  - C3 [forecast]: 전체 수요는 기존 전망 대비 10~20% 상향. 이번 조정은 "시장의 몰이해에 기반한" 매수 기회로 평가
- contradicts: 주가는 악재로 반응(급락)했으나 펀더멘털 해석은 호재. 단기 센티먼트 vs 물량 펀더멘털 괴리
- notes: 96GB 모듈 주문 6배는 핵심 반증 데이터(비트 수요 방어/증가)

## [P6-3] Substack(damnang2) — Vera Rubin DRAM 반토막, 메모리 사이클 끝났나?
- https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the / blog / published ~2026-06 / accessed 2026-06-17 / reliability C / 독립 애널리스트 심층, 1차 비공개 추정 포함
- claims:
  - C1 [fact]: Rubin NVL72 표준 SOCAMM 192GB→96GB → 랙당 CPU측 DRAM 약 54TB→28TB 축소
  - C2 [fact]: HBM4 용량은 20.7TB로 유지되나 대역폭은 약 3배(≈1,580TB/s)로 증가 → GPU hot-data 레인 우선순위 불변
  - C3 [forecast]: SOCAMM 용량당 축소가 더 광범위한 랙 채택을 유발하면 총 비트 수요는 시스템 배치 수에 따라 안정적 유지 가능
  - C4 [forecast]: HBM·SOCAMM·스토리지 간 '경계'가 이익 집중 지점을 결정 → 메모리 체인 전반에 리스크·기회 공존
- notes: 축소 대상=CPU측 LPDDR(SOCAMM2)이며 HBM4 불변 재확인. 백그라운드 사실(HBM4 불변) 교차검증됨

## [P6-4] Investing/UBS 노트 — UBS "삼성, 2027년까지 HBM 점유율 SK하이닉스와 동등 도달"
- https://kr.investing.com/news/stock-market-news/article-1943201 / news(IB note 인용) / published 2026-05-13 / accessed 2026-06-17 / reliability A / 글로벌 IB(UBS) 추정치
- claims:
  - C1 [forecast]: 2027년 HBM 비트 점유율 — 삼성 ~40%, SK하이닉스 ~40%, 마이크론 ~20% (삼성 동등 도달)
  - C2 [forecast]: 삼성 HBM 출하 2026년 97억Gb(+124% YoY)→2027년 230억Gb(+137%); SK하이닉스 2026년 177억Gb→2027년 231억Gb(하향 조정)
  - C3 [forecast]: 2027년 HBM ASP(HBM4·HBM3E) 전년比 +30%
- contradicts: 별도 UBS 코멘트(P6-7) — Rubin용 HBM4는 SK하이닉스 ~70% 점유 전망. 전체 HBM(40/40)과 Rubin 전용 HBM4(70/?)는 다른 척도
- notes: 삼성의 가파른 추격(2026→2027 출하 +137%) + SK 출하 전망 하향이 핵심

## [P6-5] TrendForce — SK하이닉스, 1c DRAM·Rubin 최적화 192GB SOCAMM2 양산 개시
- https://www.trendforce.com/news/2026/04/20/news-sk-hynix-starts-mass-production-of-192gb-socamm2-tapping-1c-dram-and-nvidia-rubin-optimization/ / data / published 2026-04-20 / accessed 2026-06-17 / reliability A / 메모리 전문 리서치
- claims:
  - C1 [fact]: SK하이닉스 192GB SOCAMM2 양산 개시, 6세대(1c) LPDDR5X 적용. RDIMM 대비 대역폭 2배 이상·에너지효율 75%↑
  - C2 [fact]: 3사 구도 — 삼성: 저온솔더(LTS)로 워피지 해결; 마이크론: 3월 256GB 샘플 출하(약 33% 고용량); SK: CSP 지원받아 양산 램프
  - C3 [fact]: SOCAMM2는 HBM(고대역폭)과 DDR5(고용량) 사이 포지션
- notes: 한국 2사 모두 192GB 양산 진입. 마이크론 256GB로 용량 선두

## [P6-6] TrendForce — 삼성 SOCAMM2 워피지 해결, 양산 타이밍 우위 가능
- https://www.trendforce.com/news/2026/04/08/news-samsung-reportedly-solves-socamm2-warpage-issues-potentially-gains-edge-over-micron-sk-hynix-in-mass-production-timeline/ / data / published 2026-04-08 / accessed 2026-06-17 / reliability A
- claims:
  - C1 [fact]: 삼성, 저온솔더(LTS)로 솔더 공정온도 260°C↑→150°C↓ 낮춰 워피지(열팽창 미스매치) 해결. 듀얼타워→싱글타워 구조 변경 + EMC 최적화
  - C2 [forecast]: 192GB SOCAMM2 양산 타이밍 선도 가능, NVIDIA 수요의 약 50% 확보 가능 전망(애널리스트 추정)
  - C3 [fact]: SK하이닉스 6세대(1c) DRAM 전환 중, 마이크론 256GB 샘플 선출하
- contradicts: 마이크론은 용량(256GB) 선두, 삼성은 양산 타이밍·물량 우위 — 척도별 선두가 다름
- notes: 삼성의 SOCAMM2 반전 카드. NVIDIA 물량 ~50% 추정은 [forecast]

## [P6-7] 글로벌이코노믹/UBS — Rubin용 HBM4 SK하이닉스 ~70% 점유 전망
- https://www.g-enews.com/article/Global-Biz/2026/05/202605051248019123fbbec65dfb_1 / news(UBS 인용) / published 2026-05-05 / accessed 2026-06-17 / reliability B / 국내매체, UBS 노트 인용
- claims:
  - C1 [forecast]: UBS — NVIDIA Rubin용 HBM4 시장에서 SK하이닉스 약 70% 점유 전망(시장 컨센서스 50~54% 상회)
  - C2 [fact]: SK하이닉스, TSMC '원팀'으로 5nm 베이스다이 + 어드밴스드 MR-MUF 패키징
  - C3 [forecast]: 2026 HBM 시장규모 546억$(2025년 346억$ 대비 +58%)
- notes: Rubin 전용 HBM4는 SK하이닉스 압도. 전체 HBM(P6-4)과 구분 필요

## [P6-8] SK증권 — 삼성 50만원·SK하이닉스 300만원 목표가 / 실적 상향
- https://news.bizwatch.co.kr/article/market/2026/05/07/0003 / news / published 2026-05-07 / accessed 2026-06-17 / reliability B / 증권사 리포트 인용
- claims:
  - C1 [forecast]: SK증권 목표가 — 삼성전자 50만원, SK하이닉스 300만원(국내 최고치 경신). 같은 날 미래에셋 SK하이닉스 270만원 상향
  - C2 [forecast]: 2026 영업이익 전망 상향 — 삼성 약 +3%, SK하이닉스 +4%; 2027 — 삼성 +18%, SK +15%
  - C3 [forecast]: HBM4 수율 안정+차세대 가속기 출시 맞물리는 2026 하반기 영업이익 모멘텀 재강화. 단, 신규 HBM4 공급 시 단가 하락·점유율 경쟁 격화는 하반기 기대치 제한 변수
- notes: (영업이익 단위 원문이 과장돼 보임 — 추세/방향만 채택, 수치 절대값은 보수적으로)

## [P6-9] TrendForce — 마이크론 256GB SOCAMM2 샘플, 업계 최대 용량
- https://www.trendforce.com/news/2026/03/04/news-socamm-war-heats-up-micron-ships-256gb-socamm2-samples-topping-industry-capacity/ / data / published 2026-03-04 / accessed 2026-06-17 / reliability A
- claims:
  - C1 [fact]: 마이크론 256GB SOCAMM2 샘플 출하 — 삼성·SK 192GB 대비 약 33% 고용량
- notes: 용량 선두=마이크론. 한국 2사는 양산/물량으로 대응

## [P6-10] 시사저널e — 격화된 HBM4 경쟁, '속공'으로 SK하이닉스 추격하는 삼성
- https://www.sisajournal-e.com/news/articleView.html?idxno=418878 / news / published ~2026-03 / accessed 2026-06-17 / reliability B
- claims:
  - C1 [fact]: 삼성전자 세계 최초 HBM4 양산 출하(JEDEC 초과 성능 목표, 11.7Gbps 최상위 포함)
  - C2 [fact]: SK하이닉스는 수율 안정 기반 선두 유지, 삼성은 '최초/속공'으로 추격 구도
- notes: HBM4에서 삼성=속도, SK=수율·점유율 선두

## [P6-11] TechPowerUp/SK하이닉스 — SOCAMM·HBM은 공급부족 영향서 제외(추가 증설)
- (검색 인용) techpowerup SK hynix tight supply through 2028 / data / published ~2026 / accessed 2026-06-17 / reliability B
- claims:
  - C1 [fact]: SK하이닉스 — HBM·SOCAMM 등 최선단 메모리는 일반 DRAM 품귀와 별개로 추가 증설 대상, 타이트 공급 영향에서 제외
  - C2 [forecast]: 메모리 타이트 공급 2028년까지 지속 전망
- notes: 품귀가 오히려 한국 2사 프리미엄 제품엔 가격·믹스 호재

## [P6-12] SK하이닉스 Newsroom — 2026 시장전망 "HBM 슈퍼사이클"
- https://news.skhynix.co.kr/2026-market-outlook/ / vendor / published 2026-01 / accessed 2026-06-17 / reliability B / 1차 IR성 자료(자사 낙관 편향)
- claims:
  - C1 [forecast]: SK하이닉스 — 2026년 HBM 주도 메모리 슈퍼사이클 지속, HBM 시장 리더십 유지 전망
- notes: 벤더 자료 편향 감안. 방향성만 채택
