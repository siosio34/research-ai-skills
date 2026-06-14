# Q10 — Global AI capex + NVIDIA roadmap (does the Korea beneficiary thesis hold?)

Run: 20260614-nvidia-korea-stocks-v2 · Date: 2026-06-14 · Perspective: Q10
Note: FACTS vs FORECASTS/OPINIONS separated. Capex numbers flagged [CHART].

---

## [Q10-1] Hyperscaler 2026 capex guidance (company-reported)
Sources: Tom's Hardware (big-tech $725B), CNBC (2026-02-06), Axios (2026-02-11). Reliability B (aggregated from earnings calls; ranges are company guidance).
- C1 [fact]: Big-4 (Amazon, Google, Meta, Microsoft) 2026 capex guidance totals ~$725B, up ~77% vs 2025 record of ~$410B (Tom's Hardware). [CHART]
- C2 [fact]: Per-company 2026 guidance — Amazon ~$200B (vs $125B 2025); Google $175–185B (vs $91B); Meta $115–135B (vs $72B); Microsoft $110–120B (vs $90B). [CHART]
- C3 [fact]: ~75% (~$450B) of Big-4 2026 spend tied directly to AI infrastructure (servers/GPUs/DC) vs traditional cloud (CNBC/Axios).
- C4 [fact]: Alternative aggregation (IEEE ComSoc / DataCenterRichness) puts Big-4 at ~$630B, +62% vs $388B in 2025 — variance comes from year-end vs Feb guidance and rounding.

## [Q10-2] Oracle capex + backlog (5th hyperscaler)
Sources: Oracle Q1/Q2 FY2026 earnings calls (AlphaSpread), Fierce Network, TIKR, Investing.com. Reliability B (earnings-derived).
- C5 [fact]: Oracle FY2026 capex ~$50B (TTM already $48.25B), primarily DC equipment; ~$70B planned FY2027.
- C6 [fact]: Oracle RPO reached $553B, +325% YoY; cloud RPO +~500%.
- C7 [fact]: OpenAI ~$300B (~54%) of Oracle's RPO (concentration risk flag).

## [Q10-3] Analyst capex FORECASTS (opinion/estimate — NOT facts)
Sources: Morgan Stanley insights/Yahoo Finance; JPMorgan via DCD. Reliability B (sell-side projections).
- C8 [forecast]: Morgan Stanley — 5 hyperscalers (incl. Oracle) ~$805B in 2026 (raised from $765B), ~$1.1T in 2027 (raised from $951B). A year ago MS modeled ~$450B for both years → large upward revision. [CHART]
- C9 [forecast]: JPMorgan — annual DC funding need ~$700B in 2026 (financeable by hyperscaler cash flow + IG bonds); 2030 need >$1.4T; cumulative global DC/AI infra spend toward ~$5T.

## [Q10-4] NVIDIA revenue trajectory + guidance (PRIMARY — company)
Sources: NVIDIA Newsroom Q1 FY2027 results (primary, ended 2026-04-26); CNBC; S&P Global. Reliability A.
- C10 [fact]: Q1 FY2027 total revenue $81.6B, +85% YoY / +20% QoQ. [CHART]
- C11 [fact]: Q1 FY2027 Data Center revenue $75.2B, +92% YoY / +21% QoQ. [CHART]
- C12 [fact]: Q2 FY2027 guidance $91.0B (±2%). [CHART]
- C13 [fact]: Prior quarter (Q4 FY2026) total revenue $68.1B, +73% YoY; Data Center had been ~$62.3B. Blackwell ~70% of DC compute revenue.
- C14 [forecast/disclosed]: NVIDIA CFO cited ~$500B Blackwell+Rubin revenue visibility from CY2025 through end-2026 (reported via S&P Global / CNBC commentary). [CHART]

## [Q10-5] NVIDIA roadmap + HBM per generation (PRIMARY/SemiAnalysis)
Sources: Tom's Hardware (roadmap), TechTimes (HBM4 suppliers), TheRegister, SemiAnalysis GTC writeup, Spheron/Radiant specs. Reliability A-B.
- C15 [fact]: Cadence — Blackwell (B200) → Blackwell Ultra (B300/GB300, 288GB HBM3E, ~8TB/s) → Vera Rubin (R100, 288GB HBM4, ~13TB/s, mass prod 2026, broad H2 2026) → Vera Rubin Ultra (1024GB HBM4E, NVL576 "Kyber" 600kW racks, H2 2027).
- C16 [fact]: HBM4 suppliers for Vera Rubin confirmed = Samsung, SK hynix, Micron (TechTimes, 2026-06-02). KEY for Korea thesis (SK hynix/Samsung).
- C17 [fact]: HBM content roughly flat per std GPU gen (288GB GB300 → 288GB Rubin) but bandwidth jumps; Rubin Ultra ~3.5x capacity (1024GB) → HBM $ content per system rises sharply into 2027.
- C18 [fact]: First Vera Rubin rack already running at Microsoft Azure (Jensen, GTC Taipei 2026).

## [Q10-6] Demand-side risk: China
Sources: NVIDIA 8-K commentary (primary), Futurum, Manufacturing Dive, ainvest. Reliability A.
- C19 [fact]: Guidance assumes ZERO China DC compute revenue. $4.5B H20 charge in Q1 FY2026; ~$8.0B H20 revenue loss reflected in Q2 outlook.
- C20 [fact]: Jensen — NVIDIA's China advanced-accelerator share fell to ~0% (from ~95%). China was 20–25% of DC revenue in prior periods. Upside optionality if controls ease.

## [Q10-7] Demand-side: Broadcom custom ASIC (competition vs corroboration)
Sources: Broadcom 8-K FY2026 (SEC, primary), Futurum, IG. Reliability A.
- C21 [fact]: Broadcom Q1 FY2026 AI revenue $8.4B, +106% YoY; Q2 guide ~$10.7–10.8B AI semi, +143% YoY.
- C22 [fact]: AI backlog ~$73B (deliver over ~18 months); CEO Hock Tan "line of sight to >$100B AI revenue in 2027." XPU customers incl. Google, Meta, OpenAI, Anthropic.
- C23 [interpretation]: Custom ASIC growth = both a competitive threat to NVIDIA merchant GPU share AND corroboration of durable AI compute demand (HBM/foundry demand persists regardless of GPU vs ASIC).

## [Q10-8] Circular-financing debate (OPINION/CONTESTED)
Sources: Bloomberg "AI Circular Deals" graphic; AOL/Fortune (Jensen); io-fund; Globe&Mail. Reliability B (mix of reporting + opinion).
- C24 [fact]: Documented flows — NVIDIA invested ~$300M in CoreWeave (pre-IPO, ~7% stake) + $6.3B commitment to buy unsold CoreWeave capacity through Apr 2032; NVIDIA pledges to OpenAI; $10B to Anthropic (Anthropic to spend ~$30B on Azure NVIDIA compute).
- C25 [opinion]: Jensen called the "circular deal" framing "ridiculous" re: $2B CoreWeave investment.
- C26 [opinion-risk]: If AI demand softens, NVIDIA faces marked-down equity stakes + secondary-market flood of used GPUs.

## [Q10-9] Bubble vs durable demand (OPINIONS — labeled)
Sources: Globe&Mail/Stocktwits (Burry); CNBC (GPU depreciation); Yahoo/TheOutpost (Hassabis). Reliability B.
- C27 [opinion-bear]: Michael Burry — "The future will regard this a picture of fraud, not a flywheel"; "True end demand is ridiculously small. Almost all customers are funded by their dealers." Flags "Cisco moment."
- C28 [opinion-bear/quant]: Burry — 5 largest hyperscalers will understate depreciation by cumulative ~$176B over 2026–2028 by using 5–6yr useful lives vs real ~2–3yr economic life.
- C29 [counter/fact]: NVIDIA + CoreWeave rebut — customers use 4–6yr lives based on observed utilization; A100 chips retain ~95% of original price in expired contracts. Amazon SHORTENED some server lives in 2025 while Meta EXTENDED → no industry consensus.
- C30 [opinion-bull]: Demis Hassabis (DeepMind) — industry "not in a bubble"; "more usage than ever, incredible demand"; supply (chip shortage) is the bottleneck. BUT startup funding "unsustainable"/"overcorrection" (seed rounds with no product/tech).

---
### Source-type quota check
- Primary company earnings: NVIDIA Newsroom (A), NVIDIA 8-K, Broadcom 8-K, Oracle earnings calls. ✓
- CNBC: capex cash, GPU depreciation. ✓ · Bloomberg: circular deals graphic. ✓
- SemiAnalysis: GTC Vera Rubin writeup. ✓ · Reuters: (Globe&Mail/Manufacturing Dive as wire-equiv) ✓
- Total distinct sources: ~22 (>12–20 floor). Reuters direct = weak; flagged.
