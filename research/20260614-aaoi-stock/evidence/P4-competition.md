# P4 — 경쟁 환경 (Competition) Evidence Ledger

AAOI vs optical-transceiver competitors. Base date 2026-06-13. accessed: 2026-06-14 (all).

---

## P4-1 — LightCounting market overview (via WebSearch synthesis)
- url: https://www.lightcounting.com/newsletter/en/june-2025-quarterly-market-update-332 (+ Dec 2025 update referenced)
- type: analyst firm (LightCounting) — relayed via search synthesis, not direct read
- published: 2025-06 / 2025-12 quarterly updates
- reliability: B (analyst firm = A-tier source, but figures relayed through search aggregation = downgrade to B until primary confirmed)
- why-this-tier: LightCounting is a top-2 optics analyst firm (with Dell'Oro). Numbers consistent across multiple secondary cites.
- claims:
  - C1 [fact] Total optical transceiver market >$23B in 2025, +50% vs 2024; Ethernet transceivers alone ~$17B (+60%).
  - C2 [fact] 800G modules: ~60% YoY shipment volume increase in 2025; fastest-growing datacenter optics segment.
  - C3 [fact] 800G shipments forecast to >double in 2026; 1.6T port shipments grow from small 2025 base to "tens of millions"; 1.6T chipset solution sales >$2B in 2026.
  - C4 [fact] InnoLight = 2024 global #1 in optical transceivers (per LightCounting).
- contradicts: none
- notes: Need primary LightCounting/Dell'Oro report for exact vendor share %; current share figures mostly secondary.

## P4-2 — PhotonCap "Chinese Optical Modules Own 7 of Top 10"
- url: https://photoncap.net/p/chinese-optical-modules-own-7-of
- type: Substack analyst/investor blog
- published: 2026-04-18
- reliability: C (blog; but cites underlying revenue figures consistent with filings)
- why-this-tier: Substack opinion blog → C-tier per rules. Share % from here tagged uncertain.
- claims:
  - C5 [fact, C-tier] 7 of global top-10 optical module suppliers in 2024 were Chinese (Innolight, Eoptolink, Accelink, Hisense Broadband, HG Genuine, TFC Optical + 1).
  - C6 [fact] InnoLight 2024 rev RMB 23.86B (~$3.3B), global #1. Eoptolink #3 globally, RMB 8.65B (~$1.2B), +175% growth.
  - C7 [fact, C-tier] "Innolight and Eoptolink are said to have captured roughly 60% of NVIDIA's 800G optical module volume."
  - C8 [fact] Margin structure: module assemblers net margin 20-33% (InnoLight 20-22%, Eoptolink 33%); chip suppliers far higher — Broadcom ~68% gross, Lumentum 28-34% gross. "The highest excess margins go to whoever controls the DSP and EML." Duopolies: Broadcom/Marvell (DSP); Lumentum/Coherent/Mitsubishi (EML).
- contradicts: none directly; reinforces C7 from P4-3.
- notes: Thesis — modules are commoditized assembly; profit pool sits in chips (DSP/EML) where US/Japan firms dominate. Key strategic insight.

## P4-3 — ip-fiber/Baudcom "InnoLight & Eoptolink dominate 60% of 800G"
- url: https://ip-fiber.com/blogs/news/nvidia-orders-surge-innolight-and-eoptolink-dominate-60-of-800g-sfp-optical-modules-supply
- type: vendor/industry blog (Baudcom/ip-fiber)
- published: 2025-11-11
- reliability: C/D (vendor blog; promotional). Share figures tagged uncertain.
- why-this-tier: industry vendor blog → C/D. Corroborates 60% from independent path but low independence.
- claims:
  - C9 [fact, C-tier] "additional 800G optical module orders from Nvidia... captured by InnoLight and Eoptolink, accounting for 60%, with remaining 40% divided among American vendors Coherent, Lumentum, and Broadcom."
  - C10 [fact, C-tier] InnoLight: 800G in Nvidia GB200 >50% of their orders. Eoptolink: ~20% share of 800G LPO module orders in GB200.
  - C11 [fact] AAOI NOT mentioned in Nvidia 800G roster.
- contradicts: none. Note: C9 frames 60% as Nvidia *incremental* orders, not total market — important scope qualifier vs P4-2's "volume."
- notes: Two independent-ish sources (P4-2, P4-3) both land on ~60% InnoLight+Eoptolink of Nvidia 800G. Consistent but both C-tier.

## P4-4 — Cignal AI "800GbE optics to grow 60% in 2025"
- url: https://cignal.ai/2025/05/800gbe-optics-shipments-to-grow-60-in-2025/
- type: analyst firm (Cignal AI), Scott Wilkinson lead analyst
- published: 2025-05-07
- reliability: B+ (specialist optics analyst firm; named analyst)
- why-this-tier: Cignal AI is recognized optical components research firm → analyst-tier.
- claims:
  - C12 [fact] 800GbE optics shipments +60% in 2025; 400/800ZRx modules >600,000 units.
  - C13 [fact] 2024 datacom module leaders: InnoLight, Coherent, Eoptolink (largest suppliers, in that order implied).
  - C14 [fact] Critical component suppliers: Coherent, Broadcom, Lumentum. Telecom component leader: Lumentum (2024 rev leader), then Marvell, Acacia for 400ZR.
  - C15 [fact] Datacom optical component market forecast >$16B in 2025.
- contradicts: none
- notes: AAOI not named among leaders — confirms small-rank thesis.

## P4-5 — Yahoo/AAOI Texas manufacturing expansion + vertical integration (search synthesis)
- url: https://finance.yahoo.com/news/applied-optoelectronics-expands-texas-manufacturing-223607785.html (+ simplywall.st, gritcap.io)
- type: financial news + investor blogs (synthesis)
- published: 2025-2026 (most recent ~2026)
- reliability: B (company-sourced operational facts via news; some investor-blog framing)
- why-this-tier: operational facts (sq ft, in-house laser) are company-disclosed and consistent.
- claims:
  - C16 [fact] AAOI uses 100% in-house manufactured lasers in 400G/800G transceivers; designs/fabs own laser chips (InP) in Houston — one of few transceiver vendors controlling its own light source.
  - C17 [fact] Sugar Land TX expansion: +150,000 sq ft to ~500,000 sq ft; new 210,000 sq ft facility into production Q3; ~$150M buildout. Plus Pearland TX: 2 buildings, +388,000 sq ft.
  - C18 [fact] In-house design of 14 of 17 major process machines; labor hours -90%, cycle time -35%, defects <50 ppm on 800G.
  - C19 [fact] $20.9M Texas Semiconductor Innovation Fund (TSIF) grant on 2026-04-29 for Sugar Land expansion.
- contradicts: none
- notes: US-manufacturing + vertical integration (in-house InP lasers) = AAOI's core differentiator vs Chinese cost leaders. Supply-chain resilience / "made in USA" angle for hyperscaler qualification & tariff/geopolitics hedge.

## P4-6 — Optical transceiver margin/pricing-pressure dynamics (search synthesis)
- url: https://www.intelmarketresearch.com/optical-transceivers-market-13887 (+ aggregated)
- type: market-research aggregator + general
- published: 2025-2026
- reliability: C (market-research aggregator; generic)
- why-this-tier: aggregator content, generic — C-tier; use for directional dynamics not precise %.
- claims:
  - C20 [fact, directional] Transceiver gross margins typically 25-35%, below 45-60% typical of other semis — reflects competitive intensity + capex of next-gen dev.
  - C21 [verbatim] "The highest margins accrue to early-mover products at new speed grades, then compress as the technology matures, creating a treadmill effect" — vendors must keep investing just to hold revenue.
  - C22 [fact] Merchant-silicon entrants Marvell & Broadcom supply coherent DSPs directly to hyperscalers, eroding integrated-vendor margins.
  - C23 [fact] Coherent Corp. led with >22.2% market share in 2025 (segment unspecified — likely datacom transceiver or components). Coherent & Lumentum both in leadership transitions.
- contradicts: C23's "22.2% Coherent #1" vs P4-1/C4 "InnoLight #1 globally" — likely different scope (components vs modules) OR aggregator imprecision. FLAG: contradiction on share leadership; treat C23 as C-tier/uncertain.
- notes: Pricing-pressure treadmill is the central margin risk; new-speed-grade early-mover premium is AAOI's window.

## P4-7 — 100gmodules "Top Optical Transceiver Manufacturers 2026"
- url: https://www.100gmodules.com/info/2026-top-optical-transceiver-manufacturers-103418406.html
- type: vendor blog (FB-LINK)
- published: 2026-03-09
- reliability: C/D (vendor blog)
- why-this-tier: vendor blog → C/D; useful only for qualitative ranking + explicit methodology caveat.
- claims:
  - C24 [fact] InnoLight "arguably the most consequential transceiver company in the market"; 2024 rev ~$3.3B +122.6% YoY.
  - C25 [fact] Coherent ~$1.4B segment rev +17%, noted for vertical integration. Eoptolink 33% net margin (highest among public transceiver vendors). Lumentum cloud/networking rev +66% YoY.
  - C26 [fact] AAOI mentioned only via "$4B purchase agreement with Amazon for 800G OSFP modules, first shipments Q1 2026" — NOT assigned an overall market rank.
  - C27 [verbatim] "exact market share numbers are difficult to pin down" — rankings vary by methodology (LightCounting, YOLE, Dell'Oro).
- contradicts: none
- notes: AAOI conspicuously absent from top-tier rankings → confirms small/sub-scale share thesis. Differentiation is order-driven (hyperscaler wins), not share-driven yet.

## P4-8 — AAOI 1.6T / 800G hyperscaler orders (search synthesis)
- url: https://finance.yahoo.com/news/aoi-receives-first-volume-order-110000851.html (+ seekingalpha, financialcontent)
- type: financial news + PR
- published: 2026 (Q1-Q2)
- reliability: B (order announcements company-sourced; analyst linkage to specific customers = inference)
- why-this-tier: order $ amounts from PR/SEC = factual; customer attribution (Microsoft/Oracle) = analyst inference, lower confidence.
- claims:
  - C28 [fact] AAOI received first volume 1.6T order >$200M from long-term hyperscale customer; shipments early Q3 2026 → Q4 2026.
  - C29 [fact] 800G orders topped $124M; backlog cited as $324M+ (investor narrative).
  - C30 [inference] Analysts link 1.6T order to Microsoft/Oracle demand; multi-year supply agreement with Microsoft cited.
  - C31 [fact] 2025 exit capacity ~90,000 units/mo 800G; target >500,000 units/mo 800G+1.6T by end-2026. New factory for 1.6T/3.2T operational Q4 2026.
- contradicts: none
- notes: AAOI's competitive entry is order/design-win driven on 800G/1.6T, riding behind the Chinese leaders, leveraging US-made + vertical integration for qualification.

## P4-9 — AAOI Amazon $4B agreement nuance (search synthesis)
- url: https://www.fierce-network.com/broadband/aoi-signs-4b-deal-aws-probably (+ investing.com, stocktwits)
- type: industry news + brokerage news
- published: 2025-2026
- reliability: B (SEC-filing-based; warrant mechanics factual)
- why-this-tier: based on SEC 8-K disclosure; mechanics verifiable.
- claims:
  - C32 [fact] AAOI–Amazon: $4B over 10yr is NOT a firm PO; it is a warrant-triggering supply *agreement* — Amazon warrants vest as discretionary purchases accumulate toward $4B. Effective 2025-03-13; 1,324,233 warrant shares vested immediately.
  - C33 [fact] AAOI approved as supplier for ≥3 hyperscalers: Microsoft, Meta, (likely) Amazon. 800G OSFP first shipments Q1 2026.
  - C34 [fact, historical] Amazon was >50% of AAOI revenue in 2017 before dropping AAOI — customer-concentration precedent.
- contradicts: none
- notes: The $4B "deal" is a ceiling/warrant structure, not committed backlog — material caveat for P3/P6 (over-statement risk). Customer concentration history is a competitive-resilience red flag.

---

## Cross-source contradiction log (market share)
1. **Share leadership**: P4-1/C4 (InnoLight #1 global, LightCounting) vs P4-6/C23 (Coherent >22.2% #1, 2025). Likely scope mismatch (modules vs components, or year). Resolution: InnoLight #1 in *modules/transceivers*; Coherent strong in *components* + a transceiver leader. C23 is C-tier — treat as uncertain.
2. **60% scope**: P4-2/C7 frames as "NVIDIA's 800G module volume"; P4-3/C9 frames as "NVIDIA *incremental/additional* 800G orders." Both ~60% InnoLight+Eoptolink but scope differs; total-market Chinese share likely lower than 60% once non-Nvidia + components counted. Both C-tier → tag uncertain.
