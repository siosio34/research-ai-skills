# Evidence Ledger — P3 AI수요·고객 노출 (AAOI)

Base date: 2026-06-13 · All accessed: 2026-06-14
Reliability tiers: A=audited filing (10-K/10-Q/8-K) · B=company press release (existence of announcement is fact; booked revenue is NOT) · C=primary transcript (earnings call) · D=third-party reporting/aggregator · E=opinion/analyst narrative

> NOTE ON ORDER AMOUNTS: Every dollar order figure below originates from a COMPANY PRESS RELEASE (tier B). A press release reliably proves "the announcement exists" but does NOT prove revenue is booked, recognized, or uncancellable. Orders can be cut, delayed, or never fully shipped. Treat all "order" $ as pipeline, not revenue.

---

## P3-1 — 800G upsized $71M order PR
- url: https://www.stocktitan.net/news/AAOI/aoi-receives-new-upsized-order-for-800g-data-center-transceivers-chfxeg1gjkoq.html (mirror of GlobeNewswire PR)
- type: B (company press release, redistributed)
- published: 2026-04-02 · accessed: 2026-06-14
- reliability: B — PR confirms announcement existence; $ amounts are company-stated, unaudited.
- claims:
  - C1 [PR-fact] "$71 Million order for 800G single-mode data center transceivers" from "one of its major hyperscale customers" (unnamed).
  - C2 [PR-fact] "$124 Million in orders from this customer since mid-March" (cumulative; implies $53M + $71M = $124M → SAME customer as the March $53M order).
  - C3 [PR-fact] Shipment: begin Q2 2026; initial order complete Q3 2026; this new order by "end of this year".
  - C4 [PR-fact] "recently shipped the first 10,000 units of an 800G single-mode transceiver order to another hyperscale datacenter customer" (a DIFFERENT customer).
- notes: PR-sourced order amounts. Datelined "SUGAR LAND, Texas, April 02, 2026 (GLOBE NEWSWIRE)".

## P3-2 — 1.6T first volume $200M+ order PR
- url: https://www.stocktitan.net/news/AAOI/aoi-receives-first-volume-order-of-1-6t-data-center-transceivers-ygsaveoo58dj.html (mirror of GlobeNewswire PR)
- type: B
- published: 2026-03-09 · accessed: 2026-06-14
- reliability: B — PR.
- claims:
  - C1 [PR-fact] 1.6T first volume order "more than $200 million" from "one of its long-term major hyperscale customers" (unnamed).
  - C2 [PR-fact] Shipments "begin early in the third quarter of 2026 and should be complete in Q4 of this year."
  - C3 [PR-fact] Capacity target "over 500,000 units of combined 800G and 1.6T transceivers per month by the end of this year [2026]."
- notes: PR-sourced. Datelined "SUGAR LAND, Texas, March 09, 2026 (GLOBE NEWSWIRE)". This is AAOI's largest single announced order.

## P3-3 — $53M 800G order PR + customer linkage
- url: https://www.investing.com/news/company-news/applied-optoelectronics-secures-53m-order-for-800g-transceivers-93CH-4577918
- type: B/D (third-party report of company PR)
- published: 2026-03-24 · accessed: 2026-06-14
- reliability: B for amount; reporting adds CFO attribution.
- claims:
  - C1 [PR-fact] 800G initial volume order "more than $53 million."
  - C2 [reported-fact] "The company did not disclose the identity of the hyperscale customer placing the order."
  - C3 [attributed quote] CFO Stefan Murry: "the order follows a recent announcement of 1.6Tb orders from the SAME customer." → links $53M 800G and $200M 1.6T to ONE customer.
  - C4 [PR-fact] Shipments begin Q2 2026, complete mid-Q3 2026.
- notes: CONTRADICTS earnings-call wording (P3-7 C2 says 1.6T came from "ANOTHER" customer). Double-count risk flagged.

## P3-4 — December 2025 first 800G volume order PR
- url: https://www.globenewswire.com/news-release/2025/12/10/3203517/0/en/AOI-Receives-First-Volume-Order-of-800G-Data-Center-Transceivers-from-Major-Hyperscale-Customer.html
- type: B
- published: 2025-12-10 · accessed: 2026-06-14
- reliability: B.
- claims:
  - C1 [PR-fact] First 800G volume order from "major hyperscale customer" (unnamed); expected Q4 2025 revenue contribution "$4-8 million."
  - C2 [CEO quote] Thompson Lin: "Our customers need optical solutions that can scale to support the speed and performance required for today's AI-powered data transmissions."
- notes: Small initial order; the larger $53M/$71M/$200M orders came in Mar-Apr 2026. PR-sourced.

## P3-5 — Q1 2026 10-Q customer concentration (AUDITED filing)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000143774926015620/aaoi20260331_10q.htm (also mirrored stocktitan)
- type: A (SEC 10-Q)
- published: ~2026-05 (period ended 2026-03-31) · accessed: 2026-06-14
- reliability: A — highest; audited/reviewed filing.
- claims:
  - C1 [fact] Q1 2026 total revenue $151.1M; net loss $14.3M.
  - C2 [fact] "For the three months ended March 31, 2026...our top ten customers represented 98%...of our revenue."
  - C3 [fact] Three customers >10% of revenue: one CATV customer ~44%, two datacenter customers ~26% and ~25%.
  - C4 [fact] AR $299.0M total; $222.7M due from Digicomm International Inc. (~74% of AR).
  - C5 [fact] Amazon named only re: warrant agreement, NOT flagged as a >10% revenue customer in Q1 2026.
- notes: CRITICAL — filing does NOT name Microsoft/Amazon as current 10%+ revenue customers; uses anonymized segment labels. CATV (Digicomm) is the single largest revenue source, not datacenter. Customer concentration extreme (98%).

## P3-6 — fpx.world networking supply-chain analysis (Nvidia relationship)
- url: https://research.fpx.world/p/part-2-beyond-power-the-networking
- type: E/D (independent analyst research)
- published: 2026 (recent) · accessed: 2026-06-14 (fetched via excerpt; 403 on full)
- reliability: D — independent, but interpretive.
- claims:
  - C1 [analysis-fact] AAOI mentioned once, generically: "Lumentum (LITE), Applied Optoelectronics (AAOI) and Accelink...supply both finished modules and the InP lasers/EMLs, drivers and receivers."
  - C2 [analysis-fact] Article does NOT establish any direct AAOI→Nvidia supplier relationship; no qualification into NVLink/Spectrum-X mentioned.
- notes: Used to REBUT the "AAOI is a Nvidia supplier" narrative. AAOI is a broad-ecosystem optics vendor, not a confirmed direct Nvidia supplier.

## P3-7 — Q1 2026 earnings call transcript
- url: https://www.theglobeandmail.com/investing/markets/stocks/AAOI-Q/pressreleases/1789049/aaoi-q1-2026-earnings-call-transcript/
- type: C (earnings call transcript)
- published: ~2026-05 · accessed: 2026-06-14
- reliability: C — management statements, forward-looking/promotional bias.
- claims:
  - C1 [mgmt-fact] No hyperscale customer named; all referred to as "major/large hyperscale customers."
  - C2 [mgmt quote] Murry: 1.6T first volume order from "ANOTHER one of our long-term major hyperscale customers." → CONTRADICTS P3-3 C3 (which said 1.6T + $53M 800G = same customer).
  - C3 [mgmt-forecast] Murry: "Forecast demand for 800G and 1.6T modules is projected to continue to exceed our production capacity through mid-2027."
  - C4 [mgmt-forecast] Lin: "Next year [2027], we are talking about more than $2 billion for 1.6T transceivers."
  - C5 [mgmt-fact] Capacity roadmap: Q1 exit ~100K units/mo (800G/1.6T); Q2 target 150K/mo; year-end 2026 "over 650,000 pieces per month"; end-2027 "over 930,000 pieces per month."
- notes: Capacity figure (650K) HIGHER than the PR's "500,000" (P3-2 C3) — PR may predate the raised guidance. Forecasts are management opinion, tier C, not bookable.

## P3-8 — Amazon warrant agreement (8-K / reporting)
- url: https://www.sec.gov/Archives/edgar/data/0001158114/000110465926061168/tm2614157d2_8k.htm ; reporting: https://stocktwits.com/news-articles/markets/equity/aaoi-stock-rips-aftermarket-amazon-warrant-4b/ch7I5SSRbTG ; https://www.streetinsider.com/Corporate+News/...24498158.html
- type: A (8-K) + D (reporting)
- published: original Transaction Agreement 2025-03-13; further 8-Ks 2026 · accessed: 2026-06-14
- reliability: A for warrant terms; D for $ interpretation.
- claims:
  - C1 [fact] 2025-03-13 Transaction Agreement with Amazon.com: warrant to purchase up to 7,945,399 shares; 1,324,233 vested at issuance, balance vests with Amazon discretionary purchases up to $4 billion.
  - C2 [fact] Exercise price $23.70; exercisable until 2035-03-13.
  - C3 [interpretation] Warrant tied to "Amazon-related 800G revenues."
- notes: KEY — Amazon IS a confirmed commercial counterparty (via warrant). The widely-cited "$4 BILLION" figure is the AMAZON warrant cap, NOT a Nvidia investment. Several D/E sources conflate this as a "Nvidia $4B bet" — that is an ERROR. Warrant vesting depends on Amazon's discretionary purchases → not guaranteed revenue.

## P3-9 — Converge Digest $53M order report
- url: https://convergedigest.com/aoi-lands-53m-800g-transceiver-order-from-hyperscaler/
- type: D
- published: 2026-03 · accessed: 2026-06-14
- reliability: D — trade press relaying PR.
- claims:
  - C1 [reported] $53M 800G order from hyperscaler; customer scaling "across clusters and regions."
- notes: Corroborates P3-3.

## P3-10 — Seeking Alpha 1.6T order news
- url: https://seekingalpha.com/news/4562310-applied-optoelectronics-climbs-after-receiving-first-volume-order-for-its-16t-data-center-transceivers
- type: D
- published: 2026-03-09 · accessed: 2026-06-14
- reliability: D.
- claims:
  - C1 [reported] 1.6T first volume order >$200M; stock rose on news.
- notes: Corroborates P3-2.

## P3-11 — FinancialContent "Nvidia $4B bet" narrative (CAUTION source)
- url: https://www.financialcontent.com/article/marketminute-2026-3-2-the-optical-super-cycle-applied-optoelectronics-surges-224-as-nvidias-4-billion-bet-reshapes-the-ai-backbone
- type: E (promotional market-narrative)
- published: 2026-03-02 · accessed: 2026-06-14
- reliability: E — low; conflates sector themes.
- claims:
  - C1 [narrative-CLAIM, treat skeptically] frames a "$4 billion strategic investment from Nvidia into the broader optical networking sector" repricing AAOI.
- notes: This source is the likely ORIGIN of the Nvidia-supplier confusion. Cross-checked against P3-6 (no direct Nvidia link) and P3-8 (the real $4B is Amazon's warrant). FLAGGED as unreliable / probable conflation.

## P3-12 — Simply Wall St narrative: $324M backlog
- url: https://simplywall.st/community/narratives/us/tech/nasdaq-aaoi/applied-optoelectronics/xqc3fjvq-...
- type: E (community narrative)
- published: 2026 · accessed: 2026-06-14
- reliability: E.
- claims:
  - C1 [aggregated-CLAIM] "$324M+ order backlog" in 800G + 1.6T (= ~$200M 1.6T + $124M 800G).
- notes: Backlog figure is a SUM of PR-announced orders, not an audited backlog. Use with caution; double-count risk if 1.6T/800G are or aren't the same customer.
