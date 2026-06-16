# P4 — Competition & Industry Structure — Notes

Date: 2026-06-14. Bloom Energy (NYSE: BE). Perspective P4.

## Learnings (so far)
1. **Bloom's real competition is not other fuel cells — it's gas turbines + the grid itself.** For data-center on-site power the live substitutes are (a) gas turbines (GE Vernova/Siemens/Mitsubishi), already at GW scale (xAI Colossus 1,498 MW; Crusoe 29-unit order), and (b) waiting for grid interconnection (avg >7 yrs, PJM). [P4-3, P4-4, P4-5]
2. **Bloom's differentiation = SPEED + DENSITY + PARTIAL-LOAD EFFICIENCY, not cost.** Faster deploy (50 MW/90d), ~2x MW/acre, 15–20% higher efficiency, 30% lower emissions, only ~10% overbuild for 99.9% uptime. BUT capex is ~10–15% higher per nameplate kW than small turbines/engines. [P4-1, P4-2]
3. **The single biggest tailwind is turbine scarcity.** OEMs sold out through 2028–2030, 5–8 yr lead times. This is Bloom's window. Risk: it is a *temporal* moat — turbine capacity will eventually expand, and GE Vernova publicly disputes the "turbines are gating" narrative. [P4-3]
4. **SOFC barriers to entry are real and validated by a competitor's retreat.** FuelCell Energy paused SOFC for power generation (June 2025, -22% headcount, -30% opex) and fell back to mature carbonate tech + electrolysis. High capex/scale needed to compete = barrier favoring Bloom. [P4-6]
5. **But the moat is contestable on a 2–4 yr horizon.** Doosan Fuel Cell began mass-producing Ceres-licensed metal-supported SOFC (50 MW/yr, sales from end-2025), explicitly targeting data centers. Ceres' asset-light licensing model could scale faster than Bloom's vertical integration. Goldman upgraded Ceres to "buy." [P4-7]
6. **SMRs are a long-dated threat, not near-term.** Oklo/NuScale targeting 2030 at earliest, realistically 2032–2035 for meaningful scale; cancelled projects (NuScale UAMPS) show execution risk. SMRs do NOT compete with Bloom in the 2026–2029 build window. [search R2]
7. **Customer concentration is high.** Top-3 customers = ~53% of FY2024 revenue (23% related-party SK ecoplant, 16%, 14%). New data-center demand concentrates in a few mega-counterparties (Oracle, AEP, Brookfield, Equinix) — diversifies away from SK but introduces hyperscaler/utility concentration. [P4-8, P4-9]
8. **Durability concerns: gas dependence + stack degradation.** Not truly "green" (NG-fueled); exposed to gas price spikes, future emission mandates, and green-H2 cost. Stacks degrade ~5%/yr, replaced ~every 5+ yrs (post-2017), feeding service-margin liability. Carbon-capture-on-exhaust pilot (2025) is the hedge. [P4-10]

## Tagged answers to KEY QUESTIONS
- **Q1 (who/how stacks up):** Competes vs gas turbines (cost-leader, scarce), grid interconnection (slow), gensets/diesel (backup only, dirty), other SOFC/fuel cells (FCEL retreating, Doosan/Ceres rising, Plug=mobility), SMR (2030+). Bloom wins on speed-to-power, footprint density, emissions, partial-load/availability; loses on capex/kW and on fuel cleanliness vs renewables/nuclear. [P4-1..P4-7]
- **Q2 (moat & durability):** Moat = (i) SOFC manufacturing scale + IP (high barrier, FCEL exit proves it), (ii) speed-to-power execution (55-day delivery), (iii) installed base/bankability/$20B backlog. Durability MODERATE: temporal (turbine scarcity ends), and contestable by Doosan/Ceres in SOFC and by turbines on cost. Not a wide structural moat. [P4-3, P4-6, P4-7, P4-9]
- **Q3 (most vulnerable to substitution):** (1) Gas turbines on cost once supply normalizes (~2029–2030); (2) grid power where interconnection clears + rates beat Bloom's NG LCOE; (3) longer-term SMR/nuclear for clean baseload; (4) Doosan/Ceres SOFC eroding pricing within the fuel-cell niche. [P4-3, P4-5, P4-7]

## Competitor comparison table (data-center on-site power, 2026)
| Option | Speed to power | Capex/kW (rel.) | Efficiency | Emissions | Near-term availability | Threat to Bloom |
|---|---|---|---|---|---|---|
| **Bloom SOFC** | Fast (50MW/90d, 55d proven) | Baseline (high) | High (15–20% > turbine) | NG: ~30% < turbine; not zero | Available now | — |
| **Gas turbines** (GEV/Siemens/Mitsubishi) | Fast once delivered, but 5–8 yr OEM lead time | ~10–15% lower than Bloom | Lower (open-cycle) | Higher than Bloom | Sold out '28–'30; live at GW scale | **HIGH** (cost; primary substitute) |
| **Grid interconnection** | Very slow (>7 yr avg, PJM) | Lowest energy cost if available | n/a | Grid mix | Constrained; 2027 PJM shortfall | MED (where queue clears) |
| **Diesel/backup gensets** | Fast | Low | Low | Very high | Available | LOW (backup only, not prime) |
| **FuelCell Energy** (MCFC) | Moderate | — | Lower than SOFC | Moderate; carbon-capture angle | Carbonate only; SOFC paused | LOW (retreated from SOFC power) |
| **Doosan + Ceres SOFC** | Ramping | Licensing/asset-light | Comparable SOFC | Comparable | 50MW/yr from end-2025 | MED-rising (direct SOFC rival) |
| **Plug Power** | n/a (mobility focus) | — | — | H2-dependent | Forklift/trucking | LOW (different segment) |
| **SMR** (Oklo/NuScale) | Very slow | High, FOAK risk | High (nuclear) | Near-zero | 2030+ realistically 2032–35 | LOW near-term / HIGH long-term clean baseload |

## Open follow-ups
- [ ] Verify FCEL exact SOFC impairment figure ($64.5M?) and precise wording from the 8-K (direct fetch 403'd).
- [ ] Find Bloom's actual delivered LCOE / $/MWh for data-center deals (only 2010-era 13–14c/kWh found; need 2025–26 figure) vs current PJM/ERCOT rates.
- [ ] Quantify Bloom gross margin on product vs service (degradation/replacement drag) from latest 10-Q/8-K.
- [ ] Confirm whether Oracle 2.45 GW / AEP 1 GW are firm orders vs frameworks (backlog quality / concentration).
- [ ] Track turbine OEM capacity expansion timeline — when does the scarcity moat erode?
- [ ] Siemens Energy / Caterpillar/Cummins genset data-center positioning (thin coverage this round).
