# P12 Evidence Ledger — 시간지평·과거 사이클 아날로그·2차 효과

관점: 이번 Vera Rubin DRAM 축소 급락을 (1) 과거 메모리/AI 스펙·공급우려 급락-회복 사례, (2) 메모리 사이클 역사 정점→하락 패턴 & 현재 위치, (3) 2차 효과(승자/패자: NVIDIA 원가절감의 파급, LPDDR↑가 RDIMM/서버DRAM 잠식), (4) 근시(2026~27) vs 구조(2028+) 전망 분기로 분석.
accessed: 2026-06-17 (전 항목 공통) · recency ON
표기: 과거사실=[fact], 전망/추정=[forecast]. 날짜 명기. 단일 미확인=D.

---

## [P12-1] UncoverAlpha — "모든 메모리 사이클은 똑같이 끝난다. 그렇지 않을 때까지는" (역사 정점→하락 패턴)
- https://www.uncoveralpha.com/p/every-memory-cycle-ends-the-same · 산업분석 Substack · published 2026-03-12 · accessed 2026-06-17 · reliability B · 사이클 분석(데이터 2차)
- claims:
  - C1 [fact]: **2018 사이클** — Micron 주가 정점 ~$64(2018-05) → 저점 ~$28(2018-12), **-56%**, 지속 6~7분기. 펀더멘털 정점은 주가 정점보다 ~2분기 후행. 2018년엔 매출·마진이 계속 오르는 와중에 주가가 먼저 꺾임(전형적 사이클 패턴).
  - C2 [fact]: **2022 사이클** — Micron 주가 정점 ~$98(2022 초) → 저점 ~$49(2022 말), **-50%**, 6~8분기.
  - C3 [fact]: 두 사이클 공통 — **주가가 펀더멘털보다 1~2분기 선행**해 하락을 디스카운트.
  - C4 [forecast]: 저자 견해 — 이번 사이클은 "구조적으로 다르다"(cyclical 아님). 근거: 메모리가 소비자 디바이스(포화)가 아니라 AI 인프라(가격↓ 시 수요 확장, 에너지형 탄력성)에 종속, HBM은 다년 계약으로 가시성 확보. 향후 하강도 더 얕을 것(매출 -15~25%, 마진 35~40% vs 역사적 -30~40%).
- notes: **역사 앵커**(2018 -56%, 2022 -50%). 주가 선행성 = 이번 Vera Rubin 급락도 "펀더멘털보다 먼저 공포를 디스카운트"하는 행위일 수 있음. 단 저자는 강세 편향(구조론자).

## [P12-2] Chiplog — DRAM 6대 boom-bust 사이클 (역사 카탈로그)
- https://www.chiplog.io/p/dram-was-the-worst-business-in-chips · 산업분석 Substack · published 2026-05-31 · accessed 2026-06-17 · reliability B · 역사 정리(2차)
- claims:
  - C1 [fact]: ①닷컴(2001): 매출 $7.3B→$4.0B→$2.6B, Toshiba DRAM 철수. ②금융위기(2008~09): DRAM 가격 2007 -85%·2008 -58%, Qimonda 파산(2009-01), ~12,000명 감원. ③Elpida 파산(2012-02): Micron이 인수→3사 체제(삼성·SK·Micron) 확립. ④모바일 글럿(2015~16): Micron 매출 $16.2B→$12.4B(1년), 서버 DRAM 수요로 회복. ⑤하이퍼스케일러 과잉주문(2018~19): DRAM 가격 ~-60%(4분기), 매출 $30.4B→$23.4B→$21.4B, 6~9개월 재고. ⑥팬데믹 반전(2023): 매출 $30.8B→$15.5B(반토막), FY2023 전분기 적자.
  - C2 [fact]: 공통 메커니즘 — 호황기 과잉 capex(예: 2017~18 삼성 capex +50%↑)가 2~3년 후 과잉공급→가격붕괴를 잉태. 그 후 capex 축소→공급부족→가격급등 반복.
- notes: **사이클은 결국 공급(capex)이 결정.** 현 국면(2026)은 capex가 절제적(P12-5)이라는 점이 과거 정점과 다른 핵심. 단 신규 fab은 2027~28 가동 → 그 시점이 공급측 변곡.

## [P12-3] InvestWithBjorn — "메모리 사이클에는 시계가 있다" (현재 위치 진단)
- https://investwithbjorn.substack.com/p/the-memory-cycle-has-a-clock-heres · 산업분석 Substack · published 2026-05-07 · accessed 2026-06-17 · reliability B · 사이클 프레임워크(데이터 2차)
- claims:
  - C1 [forecast]: 현 위치 = **사이클 중반(50~60% 경과)**, 사업 호황 12~18개월 남음. 단 주가 사이클은 선행성 때문에 잔여 런웨이가 더 짧을 수 있음.
  - C2 [fact]: 6대 지표 — 재고 DRAM 2~6주(역사 정상 10~12주, 타이트), 계약-현물 괴리(엔터프라이즈 +90~95% vs 소비자 현물 3월 -20~27%="첫 균열"), 공급 Micron 수요 55~60%·삼성 70% 충족(구조적 제약), **capex 절제**(SK +17%, 삼성 +11% vs 2017~18 +50%↑), 매출 +198% YoY="2차 도함수 함정"(성장 감속 위험), 신규 fab 2027~28 가동.
  - C3 [forecast]: 정점/하강 윈도우 = **2027~28**(신규 capex가 웨이퍼로 전환되는 시점). "소비자가 먼저 약해진다"는 패턴은 과거 하강에 선행.
  - C4 [forecast]: **핵심 리스크** — 매출 성장이 +198%에서 감속하기만 해도(절대 실적은 우수해도) 모멘텀 투자자 이탈로 30~40% 주가조정 가능.
- notes: **근시-구조 분기의 정량 골격.** 호황은 2027까지 가시적이나, "성장 감속=주가 조정" 메커니즘 때문에 주가 정점은 더 빠를 수 있음(P12-1 선행성과 일치). 2차 도함수 함정 = 이번 같은 뉴스가 트리거가 될 수 있는 구조.

## [P12-4] CNBC — "메모리 주식 boom-bust 경계" + SK하이닉스 랠리 절반 논쟁 (강세/약세 양론)
- https://www.cnbc.com/2026/05/25/memory-stocks-cyclical-boom-bust-samsung-sk-hynix.html · https://www.cnbc.com/2026/05/27/sk-hynix-ai-memory-rally-valuations-chip-demand.html · 주류 경제매체 · published 2026-05-25~27 · accessed 2026-06-17 · reliability B+ · 다수 애널 인용
- claims:
  - C1 [fact]: ChatGPT(2022-12) 이후 지속 호황. 삼성·SK하이닉스 YTD +114%·+186%(2026 기준). SK하이닉스 $1조 시총 도달(2026-05-27), 올해 +250%.
  - C2 [forecast/약세]: Standard Chartered(Steve Brice) — "한국 주식 정점 낙관론이 멀지 않았다", 차익실현·글로벌 분산 권고. 시장은 사이클성을 잊을 때 위험.
  - C3 [fact]: 삼성 자체가 "2027이 2026보다 더 타이트"라고 시그널(강세). 그러나 **SK하이닉스는 2025년에 HBM capex를 조용히 삭감** — 내부 모델이 2027 과잉공급 위험 감지.
  - C4 [forecast/양론]: 강세(UBS·Wedbush·Mizuho) — 다년 공급계약·구조적 AI 수요가 이익 바닥을 영구히 올림(랠리 "절반밖에 안 왔다"). 약세 — AI 데이터센터 capex가 결국 정체하면? 애널리스트 분열.
- notes: **양론 공정 병기 핵심 소스.** 결정적 약세 시그널 = 공급자(SK)조차 2027 과잉공급을 모델링해 capex 삭감. "2027 더 타이트"(수요) vs "2027 과잉공급 위험"(공급) = 정확히 근시-구조 분기점.

## [P12-5] SK Hynix/Samsung 가이던스 — 타이트 2028까지 BUT HBM/SOCAMM만, 신규 fab 2027~28 (공급측 변곡)
- https://www.techpowerup.com/344063/sk-hynix-forecasts-tight-memory-supply-lasting-through-2028 · https://www.tomshardware.com/tech-industry/artificial-intelligence/samsung-and-sk-hynix-warn-ai-driven-memory-shortages-could-last-until-2027-and-beyond · 기술매체(기업 가이던스 인용) · published 2026 상반기 · accessed 2026-06-17 · reliability B+
- claims:
  - C1 [forecast]: SK하이닉스 — 커머디티 DRAM(DDR5/4·GDDR·LPDDR5x/6) 타이트 2028까지. HBM·SOCAMM은 추가 증설로 예외.
  - C2 [fact]: SK하이닉스 신규 메가팹(한국·미국 Yongin)은 **2027 최조 가동**. 지금의 capex 결정이 2027~28 웨이퍼로 전환.
  - C3 [forecast]: Deloitte — 2027~28 윈도우에 과잉공급 위험 이미 경고. Micron HBM TAM 2028까지 ~40% 성장 전망.
- notes: **공급측 변곡 시점 = 2027~28**로 다수 소스 수렴(P12-2/3/4 일치). 근시(2026~27 초): 공급 제약→가격↑. 구조(2028+): 신규 capex 가동→과잉공급 분기 가능. Vera Rubin 축소는 이 공급제약(60%만 확보, P10-3)의 직접 발현.

## [P12-6] DeepSeek 쇼크(2025-01) — "AI가 저스펙 메모리로 충분" 공포→회복 (직접 아날로그 #1)
- https://www.koreaherald.com/article/10409988 · https://www.insurancejournal.com/news/international/2026/01/27/855640.htm · https://www.trendforce.com/news/2025/02/20/news-sk-hynix-ceo-dismisses-deepseek-concerns... · 경제매체+시장조사 · published 2025-01~02, 회고 2026-01-27 · accessed 2026-06-17 · reliability B+
- claims:
  - C1 [fact]: 2025-01 DeepSeek가 ChatGPT급 성능을 OpenAI 비용의 5.6%로 달성 보도 → **SK하이닉스 주가 -9.86%, 삼성 -2.42%**(하루). 공포: "저스펙 HBM으로 AI 가능하면 메모리 수요↓."
  - C2 [fact]: SK하이닉스 CEO(곽노정) 즉각 반박 — "단기 변동은 있어도 DeepSeek는 장기 반도체 수요·신규 기회의 동력"(Jevons 패러독스: 효율↑→AI 채택↑→수요↑).
  - C3 [fact]: 회고(2026-01-27) — 공포는 일시적. NVIDIA 주가는 DeepSeek 셀오프 이후 **+58%**. HBM 매진 지속.
- notes: **가장 가까운 직접 아날로그.** 패턴 = "수요/스펙 축소 공포로 급락 → 며칠~수주 내 '공급제약·Jevons' 논리로 재해석 → 회복." Vera Rubin 96GB 축소도 동형(수요 감소 아닌 공급배급, P10-2/3). 단 회복은 펀더멘털 확인(HBM 매진)이 뒷받침해야 성립.

## [P12-7] HBM3→HBM3e 스펙·퀄 실패 스케어(2024) — 삼성 사례 (직접 아날로그 #2)
- https://www.trendforce.com/news/2024/07/04/news-samsungs-hbm3e-reportedly-passed-nvidias-certification... · https://www.kedglobal.com/korean-chipmakers/newsView/ked202509190008 · 시장조사+경제매체 · published 2024-07~2025-09 · accessed 2026-06-17 · reliability B
- claims:
  - C1 [fact]: 2024-04 삼성 8/12단 HBM3e가 NVIDIA 퀄 테스트 실패(발열 등). "삼성이 HBM3e 못 넘었다"가 시장에서 약세 재료. HBM3만(HBM3e 아님) 퀄 발표 시 삼성 주가 -2.3%.
  - C2 [fact]: 삼성 HBM 점유율 41%(2Q24)→17%(2Q25) 급락(퀄 지연 대가). 그러나 2024-09 12단 HBM3e 퀄 통과·양산, 2025 3Q NVIDIA 출하 시작 → HBM4 2026 물량 매진.
  - C3 [fact]: 스펙/퀄 뉴스는 **종목별 차별화**를 만듦(삼성 약세 ↔ SK하이닉스 반사이익). 전체 메모리 약세가 아니라 점유 재배분.
- notes: **스펙 변경 뉴스의 2차 효과 = 종목 차별화.** Vera Rubin HBM4 22TB/s 하향(brief)도 동형 — 3사 중 누가 맞추느냐로 승패 갈림(SK 70% 우위 vs 삼성·Micron). "악재"가 아니라 점유 게임. 회복은 퀄 통과(펀더멘털)로 확인.

## [P12-8] 2차 효과 — NVIDIA LPDDR 전환의 승자/패자 + RDIMM/서버DRAM 잠식
- https://www.tomshardware.com/tech-industry/memory-will-consume-30-percent-of-hyperscaler-spending-this-year · https://www.tomshardware.com/pc-components/dram/nvidias-demand-for-lpddr5x-could-double-smartphone-and-server-memory-prices-in-2026 · https://wccftech.com/nvidias-shift-to-consumer-grade-lpddr-for-ai-servers-could-spell-massive-trouble/ · 기술매체 · published 2026 상반기 · accessed 2026-06-17 · reliability B
- claims:
  - C1 [fact]: NVIDIA는 서버 DDR5 대신 **LPDDR(폰/태블릿용 저전력)로 전환**해 AI서버 전력·원가 절감. Rubin의 LPDDR 수요가 내년 Apple+Samsung 합산을 능가 전망.
  - C2 [fact/2차]: **잠식 메커니즘** — fab이 NVIDIA 충족 위해 라인을 LPDDR로 재배치 → 저가단 부족이 "위로 번짐". DDR5 64GB RDIMM 가격은 2026말까지 2025초 대비 **2배** 전망. HBM은 GB당 DDR5의 ~3배 웨이퍼 소모 → 전 카테고리(HBM·DDR·LPDDR·GDDR·RDIMM) 동반 타이트.
  - C3 [fact/2차]: NVIDIA는 "Very Very Preferred" 가격(시장가 한참 아래) 수령 → 메모리사 마진은 타사(하이퍼스케일러·일반시장)에서 회수. NVIDIA 원가절감의 부담이 **하이퍼스케일러·엔터프라이즈·소비자 PC RAM**으로 전가.
  - C4 [fact]: AI가 하이퍼스케일러 데이터센터 지출의 30% = 메모리(2023 대비 4배).
- notes: **승자/패자 핵심 표 입력.** 승자 = 메모리 3사(LPDDR+HBM 가격결정력), SOCAMM 밸류체인. 패자 = 일반서버/RDIMM 바이어, PC/모바일 OEM(스마트폰 가격 14%↑, techtimes), NVIDIA 외 AI빌더(원가전가). LPDDR↑가 기존 서버 RDIMM/DDR5를 직접 잠식 = 모듈 용량 축소의 진짜 의미는 "수요파괴"가 아니라 "공급배급의 풍선효과."

## [P12-9] SOCAMM/LPDDR5X 밸류체인 수혜 (2차 효과 — 신규 표준 승자)
- https://www.trendforce.com/news/2025/10/01/news-nvidias-socamm2-orders-likely-evenly-split-among-memory-makers-in-2026 · https://semiengineering.com/socamm2-bringing-lpddr5x-benefits-to-ai-servers/ · https://www.sammobile.com/news/samsung-supply-half-socamm2-dram-chips-nvidia/ · 시장조사+기술매체 · published 2025-10~2026 · accessed 2026-06-17 · reliability B
- claims:
  - C1 [fact]: SOCAMM2 주문 2026 3사 균등 분할 전망(다변화 → 단일사 독점 약화). 삼성이 NVIDIA SOCAMM2 DRAM 절반 공급 합의 보도, NVIDIA 요청 최대 200억GB.
  - C2 [forecast]: SOCAMM은 2027 AI 추론 메모리의 25~30% 차지 전망. SOCAMM2→LPDDR6X 진화. Rambus 등 칩셋/IP 업체 수혜.
  - C3 [fact]: Micron이 SOCAMM 선행 공급(GB300), SK·삼성 2026 SOCAMM2 합류.
- notes: **신규 표준 = 새 승자 풀.** 모듈 용량 96GB로 줄어도 SOCAMM **물량 6배↑**(P10-11) → 밸류체인(모듈 기판·소켓·테스트·IP)은 수혜. 용량 축소 ≠ 밸류체인 축소. 2차 효과로 SOCAMM 소부장이 새 수혜군 형성.

---

## 교차검증 요약 (P12)
- **역사 정점→하락 패턴**: Micron 주가 2018 -56%·2022 -50%, 6~8분기, **주가가 펀더멘털 1~2분기 선행**(P12-1). 6대 사이클 공통 동인 = capex(P12-2). 사이클의 끝은 항상 공급이 결정.
- **현재 위치**: 사이클 중반(50~60%), 호황 12~18개월 가시(2027까지), capex 절제(SK+17%/삼성+11% vs 과거 +50%↑)로 과거 정점과 질적 차이(P12-3/5). **공급측 변곡 = 2027~28**(신규 fab 가동)로 다수 수렴.
- **직접 아날로그**: DeepSeek(2025-01, -9.86%→+58% 회복, Jevons)와 HBM3e 퀄실패(2024, 종목 차별화→퀄통과 회복)가 "스펙·수요 축소 공포→공급제약/Jevons 재해석→회복" 패턴을 입증(P12-6/7). Vera Rubin 축소는 동형(P10-2/3 공급배급).
- **근시 vs 구조 분기**: 근시(2026~27초) — 강세(공급제약·가격↑·HBM매진). 구조(2028+) — 분기: 강세(구조적 AI수요·이익바닥 영구상승, UBS/Mizuho) vs 약세(2027 과잉공급 위험·SK capex 삭감·성장감속만으로 30~40% 조정, P12-3/4).
- **2차 효과(승자/패자)**: 승자 = 메모리 3사(LPDDR+HBM 가격결정력), SOCAMM 밸류체인·IP(Rambus), SK하이닉스(HBM4 70%). 패자 = 일반서버/RDIMM 바이어(2배↑), PC/모바일 OEM(잠식·가격전가), NVIDIA 외 AI빌더(원가전가). LPDDR↑가 기존 RDIMM/DDR5 직접 잠식 = 풍선효과(P12-8).
- **D 등급/주의**: 회복 타이밍·폭은 펀더멘털 확인(HBM/SOCAMM 매진·퀄)에 조건부. 강세 소스(P12-1)는 구조론 편향, 약세 소스(P12-4 C3)는 공급자 자기시그널. 양론 공정 병기 필수.
