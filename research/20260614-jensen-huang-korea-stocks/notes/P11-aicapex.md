# P11 Notes — Does the Korea beneficiary thesis hold? (capex/roadmap lens)

## Bottom line (as of 2026-06-14)
The global AI-capex + NVIDIA-roadmap backdrop **supports** the Korea beneficiary thesis on the
DURABLE-DEMAND side, with two named risk vectors (circular-financing/bubble and depreciation accounting).

## 1. Capex backdrop — strongly supportive
- Four hyperscalers ~$725B 2026 capex, +~77% YoY off ~$410B (P11-1, P11-2).
- Morgan Stanley: five-co (incl. Oracle) ~$805B 2026 -> ~$1.1T 2027 (P11-4); CNBC: >$1T 2027.
- ~75% (~$450B) is AI infra (servers/GPUs/datacenters) (P11-3).
- Chart-ready: use $410B (2025) -> $725B (2026, four-co) for the headline YoY bar; note Oracle-inclusive
  figures ($805B/$1.1T) separately. CAVEAT: per-company growth %s in P11-3 conflict with 77% headline —
  re-verify before plotting individual bars.

## 2. NVIDIA self-trajectory — confirms demand is real (so far)
- Q1 FY27: $81.6B rev (+85%), DC $75.2B (+92%), 75% GM, Q2 guide $91.0B (P11-6). DC = ~92% of revenue.
- Achieved WITH ZERO China DC compute assumed (P11-6 C6, P11-15) — de-risks the durable-demand case.
- Stock slid on a beat (P11-7) = valuation/expectations risk, not demand miss.

## 3. Roadmap = the Korea transmission mechanism (the heart of the thesis)
- Cadence: Blackwell (HBM3e) -> Blackwell Ultra/GB300 H2'25 (288GB HBM3e) -> Vera Rubin H2'26 (288GB HBM4)
  -> Rubin Ultra H2'27 (384GB HBM4e) -> Feynman 2028 (P11-8, P11-9).
- Each gen STEPS UP HBM generation AND per-GPU capacity -> structurally rising HBM $ content/GPU.
- Korea linkage (P11-10, P11-11): SK Hynix ~53-60% HBM share; SK Hynix+Samsung ~90% of global HBM;
  SK Hynix ~60-70% of Rubin HBM4 orders; both certified suppliers; 2026 supply SOLD OUT; server DRAM
  +60-70% Q1'26. => Pricing power + volume + tech leadership = direct, quantified beneficiary path.
- Stargate cited as ~$72B incremental Korean-chipmaker demand over 4 yrs (P11-11 C5).

## 4. Risks to the thesis (must be weighed)
- Circular financing/bubble (P11-12): Burry "fraud not flywheel," "end demand ridiculously small";
  >$800B interlinked deals; MS/Shalett "Cisco moment <24mo." Counter: Janus "virtuous circle." If demand
  is debt-/vendor-funded and unwinds, HBM sold-out status reverses fast (high operating leverage downside).
- Depreciation/useful-life (P11-13): if hyperscalers shorten GPU lives (Burry: 2-3yr; H100 <half value by
  yr3), reported earnings hit (~$176B 2026-28 per Burry) could cool capex appetite. NVIDIA's annual cadence
  (P11-9) actively shortens economic life — internal tension that feeds the bear case.
- Rubin ramp delay risk (P11-10 C4): Digitimes — SK Hynix may CUT HBM4 shipments on Rubin delays. Direct
  near-term Korea downside if timing slips.
- Custom ASIC threat (P11-14): Broadcom AI rev $8.4B +106%, guiding $10.7B, >$100B by '27/'28; customers
  Google/Meta/OpenAI/Anthropic. ASICs erode NVIDIA merchant-GPU share but STILL consume Korean HBM —
  so net Korea-HBM impact is roughly neutral-to-positive even if it's NVIDIA-negative.
- China (P11-15): lost ~$50B TAM is downside; but zero-China base means upside optionality.

## Synthesis for the report
Korea-HBM beneficiary thesis = HIGH conviction on the supply-chain mechanics (sold-out HBM, duopoly,
rising content per GPU across roadmap), MEDIUM conviction on durability given the circular-financing and
depreciation overhangs. The thesis is more robust than a pure "NVIDIA bull" bet because Korean HBM accrues
demand from BOTH NVIDIA GPUs AND custom ASICs (Broadcom/Google TPU), and current strength is real-cash,
ex-China. Key monitor signals: Rubin ramp timing (P11-10 C4), hyperscaler capex revisions, any hyperscaler
useful-life cuts, and signs that AI end-demand is or isn't vendor-financed.

## Open items / verify-before-publish
- Individual hyperscaler capex growth %s (P11-3) vs 77% headline — reconcile.
- $1.5T 3-yr AI debt figure (P11-5) — find primary MS/JPM note.
- SK Hynix Rubin HBM4 share: 60% vs 70% vs "70% of orders" — pin a single sourced number.
- SEC.gov direct fetch 403'd; NVIDIA 8-K figures sourced via StockTitan mirror — verbatim match expected
  but re-confirm against sec.gov q1fy27pr.htm if precision is contested.
