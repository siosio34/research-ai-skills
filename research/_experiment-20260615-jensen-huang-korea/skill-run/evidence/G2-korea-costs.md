# G2 — 한국 2차효과 비용 (Evidence Ledger)

Gap: 황 방한이 상징하는 AI/HBM 붐의 한국 특정(Korea-specific) 2차효과 비용 정량화.
초점: ① 범용 메모리 가격 급등 ② 한국 전력 부담·전기요금 ③ 수도권 집중·송전망.
주의: 선행 에이전트가 "전기요금 76%" 헤드라인을 미국 PJM 데이터로 플래그함 → 본 작업은 한국 1차 출처로 대체/검증.

---

## [G2-1] Counterpoint Research — Memory Price Tracker (Jan 2026)
- url: https://korea.counterpointresearch.com/memory-price-tracker-january-2026/
- type: 시장조사기관(분석사) 공식 트래커 / published: 2026-01 / accessed: 2026-06-16
- reliability: B (전문 시장조사기관 1차 트래커, 가격 시계열 자체 산출. 글로벌 계약가 기준)
- why-this-tier: Counterpoint은 메모리/스마트폰 전문 시장조사기관으로 업계 표준 인용원. 자체 가격 트래커는 1차 데이터에 준하나 추정·전망 포함 → A 아닌 B.
- claims:
  - C1 (계약가, 글로벌): "메모리 가격은 2025년 4분기에 40~50% 급등할 것으로 예상" / "2026년 1분기에도 추가로 40~50% 상승" / "2026년 2분기에는 약 20% 추가 상승할 것으로 전망". [분기별 계약가 상승률 — 글로벌 기준]
  - C2 (서버 D램, 글로벌): "2025년 3분기 255달러였던 64GB RDIMM 가격은 2025년 4분기에 450달러로 급등했으며, 2026년 3월에는 700달러에 이를 것으로 예상된다." ($255→$450→$700)
  - C3: 올해 가격이 Gb당 1.95달러까지 상승 가능 = 2018년 고점(Gb당 1.00달러)의 거의 2배. "하이퍼 불(Hyper-Bull)" 국면.

## [G2-2] Counterpoint Research — Memory price surge & smartphone BOM
- url: https://korea.counterpointresearch.com/memory-price-surge-triggers-shifts-in-smarphone-bom-structure/
- type: 시장조사기관 분석 리포트 / published: 2026 Q1경 / accessed: 2026-06-16
- reliability: B
- why-this-tier: 위와 동일 기관, 다운스트림(스마트폰 제조) 원가 영향 정량.
- claims:
  - C1 (글로벌 계약가, QoQ): "디램(DRAM) 가격은 전분기 대비 50% 이상 상승" / "낸드 플래시(NAND Flash) 가격은 전분기 대비 90% 이상 상승" (2026 1분기).
  - C2 (보급형 스마트폰 <$200): "6GB LPDDR4X + 128GB eMMC 메모리 구성 기준, 2026년 1분기 총 BOM 비용이 전분기 대비 25% 상승". 메모리가 총 BOM의 43%.
  - C3 (프리미엄 $800+): "BoM 비용이 2026년 2분기까지 $100~$150 상승할 전망".
  - C4 (소매가 전망): "보급형 스마트폰은 약 $30의 가격 인상, 일부 프리미엄 플래그십은 $150~$200의 가격 인상이 있을 것으로 전망" (2026).
  - 참고: 한국 제조사(삼성·LG)/글로벌 공통 영향 — Korea 특정 분리 안 됨(글로벌).

## [G2-3] Counterpoint Research — Advanced memory prices double on Nvidia pivot
- url: https://korea.counterpointresearch.com/advanced-memory-prices-likely-to-double-as-dram-crunch-spreads-on-nvidia-pivot-structural-factors/
- type: 시장조사기관 분석 / accessed: 2026-06-16
- reliability: B
- why-this-tier: 엔비디아 전략전환(ECC DDR5→LPDDR 서버 채택)이 범용 메모리 수요를 추가 잠식하는 구조적 메커니즘 — 본 갭의 인과 핵심.
- claims:
  - C1: "메모리 가격은 올 들어 이미 50% 상승한 데 이어 2025년 4분기에 추가로 30%, 내년 초에도 최대 20%가량 더 오를 가능성".
  - C2: "2025년 1분기부터 2026년 말까지 DDR5 64GB RDIMM 모듈 가격이 최대 2배 상승할 수 있다".
  - C3 (현물가, Gb당): DDR5 $1.50, DDR4 $2.10(구형 프리미엄 역전), HBM3e ~$1.70.
  - C4: 엔비디아가 서버용으로 ECC DDR5→LPDDR 전환 → "사실상 주요 스마트폰 제조사급의 대규모 신규 수요" 창출 → 기존 공급망 흡수 곤란.

## [G2-4] wccftech / tweaktown / TechRadar — DDR5 소매가 (국제 트래커, 한국 소매 포함)
- url: https://wccftech.com/ddr5-memory-prices-are-insane-in-south-korea-16-gb-5600-modules-300-32-gb-modules-500-kits-nearing-600-usd/
- url(보조): https://www.techradar.com/pro/2026-could-well-be-the-year-of-the-usd500-32gb-ddr5-memory-module-experts-predict-ddr-will-go-up-by-60-percent-in-q1-2026-alone
- type: 기술 전문매체(소매가 트래킹) / accessed: 2026-06-16
- reliability: C (전문매체이나 소매 스냅샷, 단일 시점 표본)
- why-this-tier: "DDR5 32GB 4배(17만→70만)" 주장의 교차검증용. wccftech는 명시적으로 한국(South Korea) 소매가를 표본.
- claims:
  - C1: 한국 DDR5 32GB 모듈 ~$500, 32GB 키트 ~$600(약 68만~78만원)에 근접. 16GB 5600 모듈 ~$300.
  - C2: "DDR5 가격이 2025년 초 저점 대비 12월까지 거의 4배"; 2025년 중반 32GB 키트 <$95 → 12월 일부 지역 $400 초과.
  - C3 (TrendForce 인용): "2026년 1분기 DRAM 계약가 약 55~60% 상승 전망".

## [G2-5] 산업통상자원부 데이터 (헤럴드경제 Deep Spot 인용)
- url: https://biz.heraldcorp.com/article/10533072
- type: 정부 통계(산업부) 재인용 언론 / accessed: 2026-06-16
- reliability: B (1차 출처는 산업부, 다만 언론 매개)
- why-this-tier: 산업부 공식 데이터센터 전력수요 통계 — 한국 1차. 보도 매개라 B.
- claims:
  - C1 (산업부): "지난해 말(2022) 기준 국내 147개 데이터센터의 (순간최대)전력수요는 1,762MW".
  - C2 (산업부): "2029년까지 신규 데이터센터 732개, 소요 전력 4만9,397MW".
  - C3 (산업부): "국내 데이터센터 1곳의 연간 평균 전력 사용량은 25GWh = 4인 가구 약 6,000가구의 1년 사용량".
  - C4 (IEA 2024.4, 글로벌): 글로벌 DC 전력 2022년 415TWh → 2030년 945TWh = 한국 2023년 전체 전력사용량(557TWh)의 1.7배. [글로벌 출처 — 한국 비교만 차용]

## [G2-6] 한국경제 — "5년 뒤 AI DC 전력 감당하려면 원전 53개 더 필요"
- url: https://www.hankyung.com/article/2024052135661
- type: 경제일간지(산업부 자료 인용) / published: 2024-05-21 / accessed: 2026-06-16 (본문 403, 검색요약 기반)
- reliability: B (산업부 자료 인용 1차 보도; 본문 직접 접근 실패→C로 강등 보류, 핵심수치는 G2-5와 교차일치)
- why-this-tier: 4만9,397MW를 "1,000MW급 원전 53기"로 환산(송전손실 7% 가정). G2-5와 동일 산업부 데이터 → 교차일치.
- claims:
  - C1: 2029년 신규 DC 전력수요 4만9,397MW를 감당하려면 1,000MW급 원전 53기 추가 필요(송전손실 7% 가정).

## [G2-7] 한국데이터경제신문 — 데이터센터 3사 전력비 비교 (한전 요금 인용)
- url: https://www.dataeconomy.co.kr/news/articleView.html?idxno=40068
- type: 산업 전문매체(한전 요금표 인용) / accessed: 2026-06-16
- reliability: B (한전 공시 요금 인용)
- why-this-tier: 데이터센터 적용 전기요금의 한국 1차 수치 — 미국 PJM "76%"를 대체할 Korea-specific 요금 인상률.
- claims:
  - C1 (한전): "데이터센터가 적용받는 일반용 전기요금은 2021년 kWh당 128.47원 → 2025년 말 172.99원으로 4년 만에 35% 상승".
  - C2 (한전): 같은 기간 산업용(을) 요금은 63% 상승.
  - C3: DC 운영비 중 전기료 비중 30~50%(업계 추정), 글로벌 평균 약 40%.

## [G2-8] 한국경제 — "수도권에 DC 75% 집중" / 매일신문·매일일보 (수도권 집중·송전망)
- url: https://www.hankyung.com/article/2023072486061
- url(보조): https://www.m-i.kr/news/articleView.html?idxno=1170050 , https://www.imaeil.com/page/view/2024112016372361011
- type: 경제·지역일간지 / accessed: 2026-06-16 (검색요약 기반)
- reliability: C (보도 매개, 일부 수치는 단일 보도)
- why-this-tier: 수도권 집중·송전망 지연의 한국 정량. 출처 단일 보도라 C.
- claims:
  - C1: 국내 데이터센터 전력사용량 중 수도권 비중 77.9%; 2029년까지 신규 DC 수요의 82%가 수도권 집중.
  - C2: 비수도권→수도권 송전망 건설 평균 5~6년 이상 지연; 통상 7~8년, 주민 반발 시 추가.
  - C3 (정책): 분산에너지 활성화 특별법 → 전력계통영향평가로 수도권 신설 제한, 지역별 차등 전기요금제 추진. 업계는 수도권 외 이전에 소극적.

## [G2-9] 한국경제(연합) — 데이터센터 전력 2030년 2배 / 가트너 (글로벌, 플래그)
- url: https://www.hankyung.com/article/202606122413Y
- type: 언론(가트너 인용) / published: 2026-06-12 / accessed: 2026-06-16
- reliability: C (글로벌 데이터)
- why-this-tier: ★FLAG: 글로벌 수치 — 한국 특정 아님. 혼동 방지용 기록.
- claims:
  - C1 (글로벌, 가트너): 전 세계 DC 전력수요 2025년 104GW → 2026년 132GW(+27%) → 2030년 290GW. [한국 아님]
