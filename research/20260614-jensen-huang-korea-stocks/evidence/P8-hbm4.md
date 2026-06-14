# P8 — HBM4/HBM4E Roadmap, Economics & Advanced-Packaging Evidence Ledger

Run: 20260614-jensen-huang-korea-stocks · Perspective: P8 (HBM deep-dive) · Accessed: 2026-06-14
Scope: HBM4 vs HBM3E specs, supplier position, pricing, capacity/capex, advanced-packaging gate.

---

## [P8-1] HBM4 Raises the Bar on Manufacturing Complexity, Premium Expected to Exceed 30% (TrendForce)
- url: https://www.trendforce.com/presscenter/news/20250522-12589.html / type: research/analyst (press release) / published: 2025-05-22 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce is the primary HBM market-intel house; this is the canonical premium/spec source cited across the industry.
- claims:
  - C1 [fact]: HBM4 I/O count doubles from 1,024 to 2,048 vs prior gens. Data transfer rate above 8.0 Gbps (on par with HBM3e), but "twice the data throughput at the same speed" thanks to increased channel count.
  - C2 [fact]: "HBM4's elevated manufacturing difficulty is expected to drive premiums above 30%" — vs HBM3e's ~20% premium when it debuted. Cost drivers: expanded die size from increased I/O, plus logic-based base die architecture (SK hynix + Samsung).
  - C3 [fact]: HBM4 expected to overtake HBM3e as mainstream by 2H2026. Total HBM shipments 2026 projected to surpass 30 billion gigabits. SK hynix projected to retain >50% market share.
- contradicts: none / notes: No absolute $ ASP given here. "Premium >30%" is the load-bearing pricing number for charts.

## [P8-2] Tight DRAM Supply Gives Suppliers Greater Pricing Power; HBM Contract Prices to Surge Multiples Higher in 2027 (TrendForce)
- url: https://www.trendforce.com/presscenter/news/20260602-13074.html / type: research/analyst / published: 2026-06-02 / accessed: 2026-06-14
- reliability: A / why-this-tier: most recent TrendForce wafer/bit allocation dataset; primary numbers for the capacity question.
- claims:
  - C1 [fact]: HBM wafer input among top-3 suppliers = approximately 18% / 22% / 30% of total DRAM wafer input by end of 2025 / 2026 / 2027 respectively.
  - C2 [fact]: HBM bit supply = approximately 8% / 9% / 13% of total DRAM bit supply across 2025/2026/2027. (HBM eats far more wafers than bits because of low per-wafer yield/area — ~3x DDR5 per GB.)
  - C3 [fact]: HBM capacity per AI chip rising from 96GB/192GB to 216GB/288GB in 2026; NVIDIA Rubin Ultra to push HBM per GPU to 384GB in 2027.
  - C4 [fact]: Crowding-out of conventional DRAM intensifying; suppliers shift allocation between HBM and DRAM based on HBM pricing — strong justification for raising HBM prices. 2027 HBM contract prices to "surge multiples higher."
- contradicts: Note wafer% (22%) vs the "23% of DRAM wafers" and "20% of DRAM wafer capacity" figures in [P8-8] — same ballpark, different cutoffs/definitions. / notes: KEY CHART NUMBERS — wafer share 18/22/30%, bit share 8/9/13%.

## [P8-3] HBM roadmaps for Micron, Samsung, and SK hynix: To HBM4 and beyond (Tom's Hardware)
- url: https://www.tomshardware.com/tech-industry/semiconductors/hbm-roadmaps-for-micron-samsung-and-sk-hynix-to-hbm4-and-beyond / type: tech press / published: 2025 (roadmap survey) / accessed: 2026-06-14
- reliability: B+ / why-this-tier: reputable tech outlet aggregating vendor roadmaps; spec-level detail corroborated by TrendForce.
- claims:
  - C1 [fact]: HBM3E (current) = 36 GB per stack (12-Hi, 24 Gb dies). All three in volume production.
  - C2 [fact]: HBM4 = 2048-bit interface; 24 Gb and 32 Gb DRAM layers at up to 6.40 GT/s; 4/8/12/16-Hi configs. Expected capacity 48 GB (12-Hi or 16-Hi with 24 Gb dies). Mass production 2026.
  - C3 [fact]: HBM4 per-maker — Micron: 12/16-Hi, 1ß node, base die TSMC (12FFC+/N5), Q4 2025 samples. Samsung: 16-Hi, 1γ node, Samsung Foundry base die, Q3 2025 samples. SK hynix: 16-Hi, 1ß node, base die TSMC (12FFC+/N5), Q3 2025 samples.
  - C4 [fact]: HBM4E ~9 GT/s, customizable base dies, Micron roadmap late 2027, stack heights possibly >16-Hi (20-layer rumors). HBM5 — Samsung showed first mockup with "Heat Path Block cooling."
- contradicts: C2 says "up to 6.40 GT/s" (JEDEC) but NVIDIA demands >10 Gb/s (see [P8-5], [P8-11]) — JEDEC baseline vs NVIDIA custom spec. / notes: Capacity-per-stack chart: HBM3E 36GB → HBM4 48GB (24Gb) / up to 64GB (32Gb, 16-Hi).

## [P8-4] Nvidia certifies Samsung, SK Hynix and Micron for Vera Rubin HBM4 supply (Reuters via Yahoo Finance)
- url: https://finance.yahoo.com/sectors/technology/articles/nvidia-certifies-samsung-sk-hynix-133001560.html / type: news (Reuters) / published: 2026-06-05 / accessed: 2026-06-14
- reliability: A- / why-this-tier: Reuters wire; primary confirmation of the three-way HBM4 qualification.
- claims:
  - C1 [fact]: 2026-06-05 — NVIDIA certified Samsung, SK hynix, Micron for Vera Rubin HBM4. Vera Rubin entered full production after 2026-06-01 GTC Taipei announcement; platform delivers 10x agent throughput vs Grace Blackwell.
  - C2 [fact]: Analyst supply allocation — SK hynix 60-70%, Samsung 25-30%, Micron remainder. SK hynix qualified ahead of competitors; Samsung began HBM4 mass production Feb 2026.
  - C3 [fact]: Micron shares fell 4.4% premarket June 5 (7.7% prior day) on broader AI pullback.
- contradicts: none / notes: All three qualified — confirms the qual-status answer. Share split is analyst estimate, NOT NVIDIA-disclosed.

## [P8-5] Samsung, SK hynix Reportedly Tapped as NVIDIA Rubin HBM4 Suppliers; Shipments Could Start in March (TrendForce)
- url: https://www.trendforce.com/news/2026/03/09/news-samsung-sk-hynix-reportedly-tapped-as-nvidia-rubin-hbm4-suppliers-shipments-could-start-in-march/ / type: research/analyst / published: 2026-03-09 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce primary; gives global HBM bit-share split and the NVIDIA >10Gb/s spec demand.
- claims:
  - C1 [fact]: 2026 global HBM bit output share — SK hynix 50% (down from 59% in 2025), Samsung 28% (up from 20% in 2025).
  - C2 [fact]: SK hynix expected to capture "over half of NVIDIA's total HBM supply in 2026" (HBM3E+HBM4 combined); "Samsung is set to lead Vera Rubin-specific HBM4."
  - C3 [fact]: NVIDIA demands HBM4 data rates "exceeding 10Gb/s, well above the 8Gb/s standard set by JEDEC." Samsung passed qual at 10Gb/s AND 11Gb/s; SK hynix "still optimizing its product to pass the 11Gb/s test" (as of Mar 2026).
  - C4 [fact]: Micron expected to provide HBM4 for "mid-tier AI accelerators geared toward inference, such as Rubin CPX," not flagship Vera Rubin.
- contradicts: C2 "Samsung leads Vera-Rubin-specific HBM4" vs [P8-4]/[P8-12] analyst split SK hynix 60-70% — likely Samsung's early speed edge (11.7Gb/s) on the top SKU vs SK hynix's overall volume lead. UNRESOLVED nuance. / notes: Note the speed race — Samsung's qual edge is real and load-bearing for the Samsung-recovery thesis.

## [P8-6] Samsung, SK hynix Reportedly Plan ~20% HBM3E Price Hike for 2026 (TrendForce)
- url: https://www.trendforce.com/news/2025/12/24/news-samsung-sk-hynix-reportedly-plan-20-hbm3e-price-hike-for-2026-as-nvidia-h200-asic-demand-rises/ / type: research/analyst / published: 2025-12-24 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce primary; directly resolves the "contested 2026 HBM3E fixed-price direction" question.
- claims:
  - C1 [fact]: "Samsung Electronics and SK hynix have raised HBM3E supply prices by nearly 20% for 2026." This REVERSES earlier expectation that "prices were expected to ease as HBM4 enters the market next year" — TrendForce calls it "unusual."
  - C2 [fact]: Drivers — NVIDIA H200 China export approval (6 HBM3E stacks each; 5,000-10,000 modules ≈ 40,000-80,000 H200 chips); Google TPU v7 (8 HBM3E stacks/chip); Amazon Trainium3 (4 stacks); HBM content +20-30% vs prior gens.
  - C3 [fact]: HBM4 prioritization leaves HBM3E supply tight, lagging demand.
- contradicts: Earlier-2025 forecasts (e.g., RP250922IP "HBM3e Price Drop") expected 2026 HBM3E declines — REVERSED by 2H25 supply tightness. This is THE contested-direction story. / notes: Answer to Q3 fixed-price: direction flipped from decline to ~+20% hike.

## [P8-7] SK hynix 2026 Outlook: HBM3E Remains Mainstream, HBM4 Dual Strategy Amid Triple Headwinds (TrendForce)
- url: https://www.trendforce.com/news/2026/01/05/news-sk-hynix-2026-outlook-hbm3e-remains-mainstream-hbm4-dual-strategy-amid-triple-market-headwinds/ / type: research/analyst / published: 2026-01-05 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce primary; SK hynix capex/fab and mix detail.
- claims:
  - C1 [fact]: SK hynix projects HBM3E ≈ "about two-thirds of total HBM shipments in 2026"; HBM4 ramps gradually. Demand from Blackwell Ultra + custom ASICs.
  - C2 [fact]: SK hynix secured "world's first mass-production system for HBM4 last September"; deepened TSMC partnership. Cheongju M15X fab "over 20 trillion won invested," makes both gens; first clean room May 2026, pilot thereafter.
  - C3 [opinion/forecast]: "HBM prices could enter a correction phase after 2026 as competition heats up and capacity expands." ASP gap between HBM3E and DDR5 to narrow.
  - C4 [fact]: Server DDR5 to become "second major pillar" of DRAM in 2026 alongside HBM.
- contradicts: C3 (post-2026 correction risk) vs [P8-2] (2027 prices "surge multiples higher") — SK hynix conservative-guidance vs TrendForce bullish wafer-crowding thesis. Real tension. / notes: M15X capex = >KRW 20tn is a key capex chart number.

## [P8-8] AI Reportedly to Consume 20% of Global DRAM Wafer Capacity in 2026, HBM and GDDR7 Lead Demand (TrendForce)
- url: https://www.trendforce.com/news/2025/12/26/news-ai-reportedly-to-consume-20-of-global-dram-wafer-capacity-in-2026-hbm-gddr7-lead-demand/ / type: research/analyst / published: 2025-12-26 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce primary; corroborates capacity-consumption magnitude.
- claims:
  - C1 [fact]: AI (HBM + GDDR7) to consume ~20% of global DRAM wafer capacity in 2026. (Tom's Hardware/tech-insider: HBM alone ~23% of DRAM wafer output, up from 19% in 2025.)
- contradicts: Slight definitional spread with [P8-2]'s 22% (top-3 HBM wafer input) — all in the high-teens-to-low-20s% band. Triangulated answer: HBM ≈ ~20-23% of DRAM wafers in 2026. / notes: Tom's Hardware: HBM consumes ~3x the wafer capacity of DDR5 per GB.

## [P8-9] SK hynix Places 44.2bn Won TC Bonder Order with Hanmi, Accelerating HBM4 Ramp-up (TrendForce / The Elec)
- url: https://www.trendforce.com/news/2026/06/09/news-sk-hynix-reportedly-places-44-2bn-won-tc-bonder-order-with-hanmi-accelerating-hbm4-ramp-up/ ; corroborated https://www.thelec.net/news/articleView.html?idxno=11132 / type: research+trade press / published: 2026-06-09 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce + The Elec (디일렉 sibling) — primary Korean equipment trade coverage. Timed to Jensen's June 2026 Seoul visit.
- claims:
  - C1 [fact]: SK hynix placed 44.2 billion won (~$28.7M) order June 8 2026 for Hanmi Semiconductor "TC Bonder 4.5 Griffin," delivery deadline Sept 2 2026, to Cheongju post-package/test facility. First disclosed Griffin order (follows a 9.6bn won TC bonder contract Jan 2026). Deal ≈ 7.6% of Hanmi's 2025 consolidated revenue. ~15 units at ~3bn won each.
  - C2 [fact]: Order eases prior concerns over HBM4 ramp-up delays; confirms SK hynix cleared Hanmi's HBM4-gen bonding platform. The TC bonder vertically stacks and bonds DRAM dies — the gating tool.
  - C3 [fact]: Hanmi to launch a "wide TC bonder" 2H2026 for HBM5/HBM6 >20-layer stacks; hybrid bonder commercialization delayed.
  - C4 [context]: Tied to SK Chairman Chey Tae-won's pledge to double wafer capacity in 5 yrs; M15X to reach 80,000 wafers/month by 2027.
- contradicts: none / notes: Hanmi (042700) is the clearest Korean equipment gate to HBM4. Griffin/4.5 model = HBM4-specific.

## [P8-10] Hanmi TC Bonder Market Share & Hybrid-Bonding Roadmap (TrendForce, multiple + Evertiq)
- url: https://www.trendforce.com/news/2025/07/16/news-hanmi-reportedly-eyes-hybrid-bonders-by-2027-says-tc-bonders-sufficient-for-hbm4-hbm5/ ; https://www.trendforce.com/news/2025/10/07/news-hybrid-bonder-equipment-market-reportedly-near-2b-by-2028-as-korean-makers-race-to-next-gen-hbm-tools/ ; https://evertiq.com/news/2025-05-19-hanmi-semiconductor-launches-tc-bonder-4-for-hbm4 / type: research/analyst + trade / published: 2025-05 to 2025-10 / accessed: 2026-06-14
- reliability: A-/B+ / why-this-tier: TrendForce primary on share + market sizing; Evertiq on product launch.
- claims:
  - C1 [fact]: Hanmi controlled ~70% of the TC bonder market (as of 2024/"last year"). Launched TC BONDER 4 (May 2025) dedicated to HBM4 — higher precision, JEDEC's April decision relaxed AI packaging thickness to 775μm.
  - C2 [fact]: Chairman Kwak Dong-shin: Hanmi's TC bonders are "sufficient for HBM4 and HBM5." Hybrid bonder for HBM6 by end-2027; hybrid bonders cost >10 billion KRW each (>2x a TC bonder).
  - C3 [fact]: Hybrid-bonder equipment market could near $2B by 2028. Korean rivals: Hanwha Semitec (SHB2 Nano 2nd-gen hybrid bonder early 2026/2027). SK hynix also placed an HBM4 TC bonder order with ASMPT (Dec 2025) amid Hanmi-Hanwha patent clash.
- contradicts: TC-bonder-vs-hybrid-bonding timing debate: Hanmi says TC bonders suffice through HBM5; hybrid bonding pushed to HBM6 (~2027+). Some analysts expect earlier hybrid-bonding adoption. / notes: Korean equipment gate = Hanmi (TC bonder ~70% share) + Hanwha Semitec (hybrid). ASMPT (HK/SG) is the foreign alternative — a dual-source hedge by SK hynix.

## [P8-11] SK hynix Weighs TSMC 3nm for HBM4E Logic Dies to Gain Edge over Samsung (TrendForce / Chosun)
- url: https://www.trendforce.com/news/2026/03/20/news-sk-hynix-reportedly-weighs-tsmc-3nm-for-hbm4e-logic-dies-to-gain-edge-over-samsung/ / type: research/analyst / published: 2026-03-20 / accessed: 2026-06-14
- reliability: A / why-this-tier: TrendForce citing Chosun; the definitive base-die node detail.
- claims:
  - C1 [fact]: SK hynix HBM4 (to NVIDIA in 2026) uses 10nm-class 5th-gen (1b) DRAM core die + logic/base die on TSMC's 12nm. HBM4E core die expected on 10nm-class 6th-gen (1c). SK hynix considering TSMC 3nm for HBM4E logic dies.
  - C2 [fact]: Samsung HBM4 uses 1c DRAM core die + 4nm logic die (in-house Samsung Foundry); plans in-house 4nm for HBM4E logic dies too.
  - C3 [fact]: HBM4E slated for NVIDIA Vera Rubin Ultra. Industry insider: HBM4E logic dies are client-specific; "3nm expected to dominate most HBM4E logic dies."
- contradicts: Note [P8-3] says SK hynix HBM4 DRAM node is 1ß; this says 1b core — naming variance (1b/1ß same gen referenced differently). / notes: BASE-DIE FOUNDRY ANSWER — SK hynix & Micron = TSMC (12nm→3nm path); Samsung = in-house Foundry 4nm. SK hynix's TSMC base die carries ~30% cost premium (per search agg) but yields the NVIDIA-flagship edge.

## [P8-12] Samsung HBM4 11.7 Gb/s qualification & Vera Rubin share (Reuters/Bloomberg/SamMobile aggregation)
- url: https://www.sammobile.com/news/samsungs-hbm4-chips-have-reportedly-passed-nvidias-tests-with-flying-colors/ ; https://www.bloomberg.com/news/articles/2026-01-26/samsung-nears-nvidia-s-approval-for-key-hbm4-ai-memory-chips / type: news / published: 2026-01 to 2026-06 / accessed: 2026-06-14
- reliability: B+ / why-this-tier: SamMobile aggregating Reuters/Bloomberg; Bloomberg paywalled but headline-confirmed.
- claims:
  - C1 [fact]: Samsung HBM4 data rate 11.7 Gb/s — exceeds NVIDIA/AMD 10Gb/s requirement; "highest-performing spec in the industry." Cleared final HBM4 qual by NVIDIA and AMD; mass production from Feb 2026, full-scale supply ~June 2026.
  - C2 [fact]: Analyst share — SK hynix ~60-70% Vera Rubin HBM4 volume, Samsung ~25-30%, Micron remainder (NVIDIA hasn't disclosed official allocations).
- contradicts: Samsung's 11.7Gb/s speed lead vs SK hynix's 60-70% volume lead — the Samsung speed-edge vs hynix volume-edge tension persists. / notes: Samsung-recovery thesis evidence: passed at industry-best speed, broke a multi-year qual drought.

## [P8-13] TSMC CoWoS capacity & NVIDIA Rubin allocation (FinancialContent / Astute Group aggregation)
- url: https://markets.financialcontent.com/stocks/article/tokenring-2026-2-5-tsmc-to-quadruple-advanced-packaging-capacity-reaching-130000-cowos-wafers-monthly-by-late-2026 ; https://www.astutegroup.com/news/industrial/advanced-packaging-demand-soars-nvidia-secures-60-of-cowos-capacity/ / type: news/analyst aggregation / published: 2026-01 to 2026-02 / accessed: 2026-06-14
- reliability: C+/B- / why-this-tier: secondary aggregators (not TSMC IR primary); numbers directionally consistent with TSMC public guidance but treat magnitudes as estimates.
- claims:
  - C1 [estimate]: TSMC CoWoS scaling from ~35,000 wafers/month (late 2024) to ~130,000-150,000 wafers/month by late 2026.
  - C2 [estimate]: NVIDIA secured >60% of TSMC's 2026 packaging capacity; reportedly booking ~595,000 CoWoS wafers in 2026 (515,000 from TSMC; 510,000 CoWoS-L). CoWoS "sold out through 2025 into 2026" (C.C. Wei).
  - C3 [fact]: Vera Rubin uses CoWoS-L; advanced packaging (CoWoS) has been the primary AI-chip supply bottleneck for two years.
- contradicts: none direct / notes: CoWoS is the TSMC-side gate (not Korean). Korean gate is upstream HBM stacking (TC bonder/Hanmi). Lower-reliability source — flag for IR re-verification.

## [P8-14] Hybrid bonding / HBM3E 2026 fixed-price reversal context (TrendForce + DDR5 crowding)
- url: https://www.trendforce.com/presscenter/news/20251029-12758.html (DDR5 profitability to surpass HBM3e) ; https://iconnect007.com/article/148160/ ; https://www.trendforce.com/presscenter/news/20251218-12843.html / type: research/analyst / published: 2025-10 to 2025-12 / accessed: 2026-06-14
- reliability: A- / why-this-tier: TrendForce primary + I-Connect007 republication; explains WHY HBM3E 2026 pricing flipped upward.
- claims:
  - C1 [fact]: DDR5 profitability in 2026 expected to surpass HBM3e — capacity crowding as makers chase DDR5 margin tightens HBM3e supply, "strengthening HBM3e pricing momentum in 2026."
  - C2 [forecast]: TrendForce expects HBM3e ASPs to see a "slight increase" in 2026 (post-reversal), even as HBM4 commands the >30% premium.
- contradicts: Pre-2H25 TrendForce reports (RP250922IP) projected HBM3e 2026 price DROP — superseded by the crowding/tightness reversal. / notes: Closes the contested-direction loop: early-2025 forecast = decline; late-2025/2026 reality = ~+20% hike / slight rise.
