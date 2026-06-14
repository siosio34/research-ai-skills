# P10 Notes — Power & Cooling Value Chain (synthesis)

## Thesis chain
AI/NVIDIA buildout → exploding power demand (415→945 TWh global; Korea 1,960→6,320 MW) → grid can't keep up → super-cycle in transformers/switchgear (128–144 wk lead times, +77% prices) → Korean makers win record US orders → AND racks hit 120–140 kW (GB200/GB300) forcing liquid cooling → AND grid delay pushes on-site SMR/gas-turbine power (두산). Korea grid (KEPCO 12-mo confirmation, 2.1% metro approval) is the domestic bottleneck that exports demand to US-facing equipment makers.

## Key chart-ready numbers (for report figures)
### Power demand
- Global DC electricity: 415 TWh (2024) → 945 TWh (2030) → 1,200 TWh (2035); +12%/yr historical; +17% in 2025. [P10-1, P10-2]
- 2024 geo split: US 45% / China 25% / Europe 15%. [P10-1]
- Korea DC IT-load: 1,960 MW (2025) → 6,320 MW (2030), CAGR 26.3%. [P10-4]
- Tech capex: >$400bn (2025), +75% (2026). [P10-2]

### Transformer super-cycle
- Lead times: power 128 wk, GSU 144 wk, up to 4 yrs; backlog 2–3 yr to 2027. [P10-3]
- Prices: power +77% since 2019; Korea UHV ASP +10–15%/yr. [P10-3, P10-15]
- Demand since 2019: HV power transformers +116%, GSU +274%. [P10-3]

### Liquid cooling
- Immersion $286.8M(2024)→$1,006.6M(2030) 23.6%; D2C $1.96B→$5.62B 19.7%; total DC liquid $6.65B(2025)→$29.46B(2033) 20.1%. [P10-16]
- Rack power: CPU ≤12kW → H100 ~40kW → GB200/GB300 120–142kW; air limit ~8–25kW. [P10-18]

### Grid bottleneck
- 290 DC applications, 195 (67%) metro, ~20GW metro demand; metro approval 2.1% (4/195) vs non-metro 10.5%. [P10-6]
- KEPCO confirmation 2–3 mo → ~12 mo. [P10-5]
- 동해안 17GW gen vs 11GW transmission. [P10-8]
- 분산법 effective 2024-06-14; non-metro 50% facility-charge discount. [P10-7]

## Confirmed order wins (chart/table — single contract, value, customer, date)
| Co | Value | Customer | Date | Use |
|---|---|---|---|---|
| HD현대일렉 | 2,778억 (24기) | US utility (n/d) | 2025-09 | 765kV |
| HD현대일렉 | 1,730억 | n/d | 2026-01 | 765kV |
| 효성중공업 | 7,870억 | n/d | 2025-26 | US UHV |
| LS일렉트릭 | 4,598억 | US utility (n/d) | 2025-11 | DC renewables |
| LS일렉트릭 | 1,066억 ($70.26M) | US infra co | 2026-04 | big-tech DC microgrid |
| LS일렉트릭 | 3,190억 ($216.5M) | n/d | 2026-05 | DC fuel cell |
| 산일전기 | 437.8억 | **EPC Power** | 2025-12 | DC Pad Mount |
| 산일전기 | 502.8억 | **Bloom Energy** | 2026-04 | DC transformer |
| 가온전선 | ~350억 | US infra supplier | 2026-06 | AI DC cable |
| 두산에너빌리티 | n/d | US DC project | 2026-03 | 7× 380MW gas turbine |
| 두산에너빌리티 | n/d | Texas | 2026-05 | 4× 370MW steam (1,480MW) |

## Tailwind / backlog (NOT single confirmed contracts)
- 효성중공업 backlog 20.2조; HD현대일렉 9.6조; 일진전기 $1.81bn; 두산 backlog ₩24T.
- 가온/LSCUS busduct 5조+ (Google/Meta/Amazon) — soft, no contract detail.
- Big-4 combined orders >33조.
- 두산 100-unit gas turbine target by 2034.
- SMR: 두산 X-energy 16-unit forgings = reservation; NuScale = supply rights (not booked).

## Cooling Korean players (status)
- GST: indirect NVIDIA chain via LS Electric→Vertiv (positioning, not contract); LG U+ delivery May 2025 confirmed.
- 케이엔솔: Submer partnership confirmed; immersion pre-commercial; core backlog 592.8B won.
- 신성이엔지: SmartBox PUE ~1.1; Samsung SDS Suwon ~4.3B won confirmed.

## Caveats / open items
- Most equipment customers under NDA — only 산일(EPC Power, Bloom Energy) and 가온/LSCUS (Google/Meta/Amazon) name names.
- Market-size firms (GVR/Mordor/R&M) differ by scope (immersion-only vs DC-immersion vs total liquid) — present as a range, not a point.
- Big Tech SMR (Google/Amazon/MS) is global context, not Korea-specific revenue.
