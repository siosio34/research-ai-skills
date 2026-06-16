# Notes — P1 사업·기술 (Bloom Energy)

Accessed: 2026-06-14. Recency window: prefer 12-18 months (i.e., late 2024 → 2026).

## LEARNINGS

### Q1 — What Bloom sells & revenue structure
- Core product = **Bloom Energy Server**, a modular solid oxide fuel cell (SOFC) power-generation system delivering on-site, always-on (24/7) electricity. Each unit ~200-300 kW; stacks → modules → full platform scales to MW. [P1-11, P1-3]
- **Four reported revenue categories** (FY2025, A-tier): Product $1.53B (75.7%), Service $228M (11.3%), Installation $204M (10.1%), Electricity $60M (3.0%); Total **$2.02B**, +37.3% YoY. [P1-1]
  - => Heavily **product-sale driven** (~76%). Service is the recurring/annuity layer (long-term O&M maintenance agreements). Electricity is the smallest stream (company-owned PPA fleet).
- **Three go-to-market / financing models** [P1-11]:
  1. Direct purchase (customer buys Energy Server) → Product + Installation revenue.
  2. **Power Purchase Agreement (PPA)** — Bloom (or financing partner) owns the system, sells electricity to customer at ~5-15% below grid → Electricity revenue.
  3. **Managed Services** — financed deployment with operational management.
- Recurring Service revenue tied to long-term O&M agreements over contract life. [search synthesis P1-1]
- Financing increasingly externalized to partners — **$5B Brookfield partnership** funds AI-data-center fuel-cell deployment, enabling capacity scale-up. [P1-2, P1-10]
- Margin profile: FY2025 gross margin **29.0%** (improving); GAAP operating income **$72.8M** (positive) but net loss to common **$(88.4)M** (below-the-line items). 2nd straight year positive FCF. [P1-1]
- **Backlog is the bull signal**: product backlog ~2.5x YoY to ~$6B; total backlog ~$20B at YE2025. [P1-1]

### Q2 — How SOFC/SOEC works & the moat
- SOFC = electrochemical conversion (NOT combustion): fuel + oxygen across a solid ceramic electrolyte at ~800°C → electricity directly. Cells use proprietary sand/ceramic wafers, **no precious-metal catalysts** (unlike PEM). [P1-3, P1-11]
- **Differentiation / moat candidates**:
  1. **Fuel flexibility** — same platform runs natural gas, biogas, OR hydrogen. [P1-3]
  2. **No combustion** → low/no CO2, near-zero NOx/SOx/particulates; high-temp CO2 stream amenable to capture. [P1-3]
  3. **High efficiency** — ~60% electrical efficiency on 100% H2; up to 90% CHP. [P1-4]
  4. **Modularity + speed** — factory-built modules deploy fast; cited 4 MW electrolyzer "built, installed, operationalized in two months." [P1-5] Key vs grid interconnection delays.
  5. **On-site, grid-independent, 24/7 baseload** — the decisive advantage for AI data centers facing multi-year grid interconnect queues ("bring-your-own-power"). [P1-1]
- SOEC (electrolyzer) is the **reverse reaction** — same solid-oxide platform run backward to split water into H2. High-temp → less electricity per kg H2.
  - 37.5 kWh/kg vs PEM 52 / Alkaline 54 → 20-25% more H2/MW. [P1-5]
  - **Independently verified** by Idaho National Lab (DOE) as "most efficient commercial-scale electrolyzer" (Aug 2022) — upgrades the efficiency claim above vendor-only. [P1-6]

### Q3 — Manufacturing capacity, product generations, electrolyzer business
- **Manufacturing**: Fremont CA (fuel cells, >1 GW/yr, 164k sq ft, $200M) + Newark DE. [P1-7, P1-8]
- **Capacity trajectory**: ~1 GW fuel-cell capacity now → on track to **2 GW by end of 2026** (Brookfield-enabled). Long-term ambition 10 GW/yr. [P1-9]
- Newark electrolyzer line rated **2 GW** annual since Nov 2022. [P1-8]
- **Product line**: Energy Server (current gen marketed as ES5-class; all FY2025 shipments "800 V dc ready" — a data-center-oriented spec). [P1-1] Unit ~200-300 kW. [P1-11]
- **Electrolyzer business** = optionality, not yet material revenue. Demo-stage: SK ecoplant Jeju 1.8 MW SOEC; Shell decarbonization study; NASA Ames 4 MW. [P1-5, P1-6] Hydrogen is a longer-dated TAM expansion, currently overshadowed by the AI-data-center fuel-cell demand wave.

## CROSS-PERSPECTIVE HANDOFFS
- Deal sizes (Oracle 2.8 GW, AEP 1 GW, Brookfield $5B) logged for business-model context but belong to **P2 market/demand** and **P4 deals/customers** — confirm magnitudes there against A-tier.
- Net loss vs positive operating income gap (financing/preferred items) → **P3 financials** to decompose.
- Vendor efficiency superlatives ("world-leading") are D-tier; only ~60% SOFC efficiency (announced) and INL-verified electrolyzer efficiency are defensible — flag for P5 risk/skeptic.

## OPEN FOLLOW-UPS
1. Exact split of Electricity-revenue PPA fleet size vs total installed base (1.4 GW). [needs 10-K detail]
2. Service-segment gross margin trend — is O&M profitable yet? (historically a drag). [10-K MD&A]
3. ES5 precise nameplate (kW per module) and efficiency on natural gas (vs the 60% H2 figure). [spec sheet / 10-K]
4. Hydrogen/electrolyzer revenue actually recognized in FY2025 (likely immaterial — confirm). [10-K segment note]
5. SEC htm filings return HTTP 403 to WebFetch — use SEC full-text PDF or EDGAR API / authenticated tool for verbatim 10-K MD&A in a later pass.

## SOURCE-ACCESS NOTE
- sec.gov ...htm URLs → HTTP 403 via WebFetch (2x). Press-release mirrors (Yahoo/Globe&Mail) and bloomenergy.com pages worked. FY2024 10-K verbatim segment table not directly fetched; FY2025 figures fully captured via P1-1.
