# P13 — Chart Data Evidence Ledger
Perspective P13: precise numeric series for charting. Accessed 2026-06-14. Recency ON.

---

## [P13-1] GPU 26만장 배분 by entity / https://www.sedaily.com/NewsView/2GZE5QP4WW / news (서울경제) / published 2025-10-31 / accessed 2026-06-14 / reliability B — major Korean business daily relaying official Nvidia–Korea supply contract; figures corroborated by 3 other outlets (한국일보, 다음/연합, 나무위키) / claims:
- C1 [fact]: "기업별로는 삼성전자(005930)와 SK그룹·현대차(005380)와 각각 5만 개, 네이버와 6만 개를 공급하는 계약을 체결했다. 한국 정부도 5만 개의 블랙웰을 공급 받는다."
- Derived datapoints: 정부 5만, 삼성전자 5만, SK그룹 5만, 현대차 5만, 네이버 6만 (Blackwell GPU, 만 장).
- notes: SKT separately cited as 5만 in other coverage (news.nate 20251127n19762: "삼성전자, 현대차, SKT는 각각 5만장을, 네이버는 6만장"). "SK" in sedaily = SK그룹 (incl. SK하이닉스/SKT). Total = 26만 (정부5+삼성5+SK5+현대5+네이버6 = 26).

## [P13-1b] GPU allocation corroboration / https://news.nate.com/view/20251127n19762 + https://v.daum.net/v/20251031151652803 / news / published 2025-10/11 / accessed 2026-06-14 / reliability B / claims:
- C1 [fact]: "삼성전자, 현대차, SKT는 각각 5만장을, 네이버는 6만장을 확보할 예정" + "한국 정부도 5만 개의 블랙웰을 공급 받는다."

---

## [P13-2] June 2026 visit-period return (6/1~6/9, 6 거래일) / https://www.fnnews.com/news/202606091629355302 / news (파이낸셜뉴스) / published 2026-06-09 / accessed 2026-06-14 / reliability B — major financial daily, explicit 6-trading-day return table / claims:
- C1 [fact]: 네이버 +9.83% (1일~9일 6거래일)
- C2 [fact]: 두산로보틱스 +9.48%
- C3 [fact]: 삼성전자 +1.58%
- C4 [fact]: SK하이닉스 -5.06%
- C5 [fact]: 현대차 -11.62%
- C6 [fact]: LG전자 -15.36%
- C7 [fact]: KOSPI -4.47% (지수, 동기간)
- notes: Period = 6/1 (시작) ~ 6/9. Title: "땡큐 젠슨황 두산로보·네이버 주가만 웃었다…LG전자·현대차 등 급락". Period spans the 6/8 crash + 6/9 rebound, hence index negative despite 6/1 spike. 6/1 single-day spikes (khan/seoul): 두산로보틱스 +29.95% 상한가, 네이버 +16.03%, 현대차 +3.73%, 두산 +11.71%.

---

## [P13-3] KOSPI daily close 6/1–6/12 2026 / https://kr.investing.com/indices/kospi-historical-data / market data (Investing.com) / published live / accessed 2026-06-14 / reliability B — aggregated exchange data; key points cross-confirmed by primary news / claims:
- C1 [fact]: 6/1 close 8,788.38 (+3.68%) — 사상 최고치 [confirmed newsis NISX20260601_0003652266 "8788.38로 종가 기준 사상 최고치", etoday 2589679, 시총 7000조 돌파]
- C2 [fact]: 6/2 close 8,801.49 (+0.15%)
- C3 [fact]: 6/4 close 8,639.41 (-1.84%)
- C4 [fact]: 6/5 close 8,160.59 (-5.54%) [confirmed etoday "5일 8160.59포인트"]
- C5 [fact]: 6/8 close 7,484.41 (-8.29%) — 서킷브레이커, -676.18p [confirmed imbc 6828439, etoday 2591955 "8160→7484→8096", YTN]
- C6 [fact]: 6/9 close 8,096.93 (+8.18%, +612.52p) — 역대 최대 상승폭 [confirmed fnnews 202606091344320761, etoday 2591949]
- C7 [fact]: 6/10 close 7,730.82 (-4.52%)
- C8 [fact]: 6/11 close 7,763.95 (+0.43%)
- C9 [fact]: 6/12 close 8,123.62 (+4.63%) [search: "12일 장 초반 6% 넘게 급등하며 8000선 회복"]
- notes: Investing.com table omitted 6/3 (6/3 may be the data outlet's gap; 6/2 8801.49 is the post-record peak). 6/6 토, 6/7 일 = non-trading. The "run-up to 8788" is 6/1 itself (record close); 6/8 -8.29% crash to 7484.41 confirmed. 6/9 +8.18% is the rebound.

---

## [P13-4] 2026F PER (forward) Korean stocks / multiple securities reports / accessed 2026-06-14 / reliability B-D (mixed, time-lagged) / claims:
- C1 [fact]: SK하이닉스 2026F PER 3.9배 (기준 2026.03) — src https://goodinsight.xyz/sk-hynix-inc-000660-valuation-analysis/ ; reliability C (블로그 2차, FnGuide 원본 미노출). 메모리 이익정점 특성.
- C2 [fact]: 삼성전자 2026F PER 11.8배 (K-IFRS 연결, 추정 지배순익 53.49조) — src https://file.myasset.com/sitemanager/upload/2025/1030/172924/20251030172924083_0_ko.pdf (유안타 2025-10-30); reliability B (1차 리포트, 시차).
- C3 [fact]: 현대차 2026F Target P/E 14.8배 (추정 EPS 43,702원; 현 거래 PER ~13배) — src https://www.imfnsec.com/upload/R_E08/2026/01/[30071007]_005380.pdf (IM증권 2026-01-30); reliability B.
- C4 [fact]: NAVER 2026F PER 20.24배 — src https://www.hanaw.com/.../NAVER_20250623.pdf (하나증권 2025-06-23); reliability C (1년 전 발행).
- C5 [fact]: HD현대일렉트릭 2026F PER 31.3배 (PBR 11.0배) — src 하나증권 2026-02-09; reliability B.
- C6 [fact]: 이수페타시스 2026F PER 32.6배 (신한투자증권) — src https://marketin.edaily.co.kr/News/ReadE?newsId=02630566645380040 ; reliability B.
- C7 [fact]: LG전자 2026F PER 확인불가 (대표지표 P/B 0.7배; 2025 trailing PER 5.9배, P/B 0.56배) — src https://www.eugenefn.com/common/files/amail//20260202_066570_Juhyeonglee_51.pdf (유진 2026-02-02); reliability D for PER.
- C8 [fact]: 두산에너빌리티 2026F PER 141.5배 (삼성증권 2026-01-09; 이익회복 초기로 왜곡, 업계 EV/EBITDA 사용) — reliability C.
- C9 [fact]: 레인보우로보틱스 2026F PER 확인불가 (trailing ~9,616배, 흑자전환 초기 왜곡) — src https://comp.fnguide.com/SVO2/ASP/SVD_Main.asp?gicode=A277810 ; reliability D for PER.
- notes: Time-lag caveat — most values from 2026.01–02 reports; 삼성/NAVER from 2025. 5–6월 최신 컨센서스 실값은 FnGuide/네이버 컨센서스 페이지가 검색에 미노출되어 직접 확보 못함.

---

## [P13-5] DDR5 64GB RDIMM contract price points / https://www.epnc.co.kr/news/articleView.html?idxno=328227 / news (EPNC/Techworld, citing Counterpoint Research) / published 2026-02-04 / accessed 2026-06-14 / reliability B — major Korean tech outlet relaying Counterpoint (A-grade firm); per-module $ relayed second-hand / claims:
- C1 [fact]: "64GB RDIMM DDR5 모듈 가격은 2025년 3분기 255달러에서 4분기 450달러로 뛰었으며 2026년 3월에는 700달러를 돌파할 것으로 관측된다."
- Derived: 3Q25 $255/module, 4Q25 $450/module, 2026-03 $700+/module (contract, per 64GB module).
- notes: 2026-03 was a near-term projection as of early Feb 2026. Separate Citi series (per Counterpoint EN korea.counterpointresearch.com, 2025-11-24): Q1'26 $873 → Q4'26 $1,586 (different basket/spec — do NOT conflate). Retail (b2xglobal, reliability C): $499 (Sep25)→$3,199 (Jan26)→$3,699 (Apr26) — NOT contract.
- TrendForce QoQ % corroboration (reliability A): 4Q25 conv. DRAM +18–23% QoQ (trendforce 20251029-12758); 1Q26 conv. DRAM +55–60%, server DRAM >60% QoQ (trendforce 20260105-12860). Exact per-module $ behind paid DRAMeXchange = 확인불가.

---

## [P13-6] Foreign vs retail net flow, May 2026 record-selling window / https://www.mt.co.kr/stock/2026/05/20/2026052016001512103 + https://www.mt.co.kr/stock/2026/05/07/2026050716332265134 / news (머니투데이) / published 2026-05-07 & 2026-05-20 / accessed 2026-06-14 / reliability B / claims:
- C1 [fact]: 외국인 5/7 단일일 순매도 7조1724억원 (=7.17조) — "외국인 순매도 규모는 역대 최대치다" (직전 기록 2/27 7조811억원).
- C2 [fact]: 개인 5/7 순매수 5조9913억원 (=5.99조); 기관 5/7 순매수 1조984억원 (=1.10조).
- C3 [fact]: 외국인 누적 순매도 (5/7 이후 ~5/20, 10거래일 연속) 44조4257억원 — "지난 7일 이후 합산된 외국인 순매도 규모는 44조4257억원에 달했다… 10거래일 연속 순매도".
- C4 [fact corroboration]: 5/19 외국인 단일일 순매도 6.26조 (valley.town/timeus, reliability C).
- notes: Window = 5/7~5/20 (외국인 10거래일 연속 순매도). 개인 누적 순매수 figure (same window) 확인불가 — only daily 5/7 개인 5.99조 confirmed. Caution: a separate "5월 44조" figure (sedaily ID 20050082) appears to be May 2025 — NOT used; the 44.4257조 here is the 2026 5/7-이후 누적 from 머니투데이 2026 article.

---

## [P13-7] HBM market size 2025 vs 2026 ($B) + growth / multiple / accessed 2026-06-14 / reliability A-B (firm-dependent) / claims:
- C1 [fact]: 2025 HBM ~$34B (Yole), up from ~$17B 2024 (~+100% YoY) — src https://www.yolegroup.com/press-release/memory-market-surges-beyond-expectations-almost-200-billion-in-2025-driven-by-hbm-ai/ ; reliability A (Yole primary). "HBM revenue is expected to double from ~$17 billion in 2024 to ~$34 billion in 2025."
- C2 [fact]: 2025 HBM $36B (Goldman Sachs TAM) → 2026 $45B (+25% YoY) — src https://www.trendforce.com/news/2025/07/18/news-hbm-prices... (2025-07-18); reliability B. "raising 2025 forecast slightly by 1% to US$36 billion… cutting 2026 outlook by 13% to US$45 billion."
- C3 [fact]: 2026 HBM $54.6B, +58% YoY (BofA, implies ~$34.6B 2025) — src https://news.skhynix.com/2026-market-outlook-focus-on-the-hbm-led-memory-supercycle/ (2026-01-05); reliability B. "BofA estimates the 2026 HBM market to reach $54.6 billion, a 58% increase from the previous year."
- notes: Most-citable pairing 2025 ≈ $34–36B → 2026 ≈ $45–55B; YoY +25% (Goldman) to +58% (BofA). Reject low-scope mills (Precedence $7.27B→$9.18B; Mordor $3.17B→$3.98B) — narrower definition, reliability C.
