# P4 — 기술·해자 Notes (learnings, follow-ups, tagged answers)
Accessed 2026-06-14 | Evidence IDs → P4-technology.md

## TAGGED ANSWERS TO KEY QUESTIONS

### KQ1 — Seagate HAMR vs WDC HDD roadmap: who leads density/capacity & when commercial?
ANSWER: **Seagate leads on HAMR commercialization by ~1 year.** [P4-1,2,4]
- Seagate Mozaic 4+ (44TB, ten-platter) QUALIFIED & IN PRODUCTION at TWO hyperscalers as of Mar 2026; volume ramp Q2 CY2026. Prior Mozaic 3+ shipped 30TB+/32TB in volume from 2024–2025, 36TB sampled Jan 2025. [P4-1,2,3]
- WD's HAMR is NOT yet in volume — mass production starts 2027; WD bridges with ePMR/UltraSMR (30TB ePMR shipping; 40TB UltraSMR H2 2026, qualifying at 2 hyperscalers). WD 44TB HAMR ~2026 announce but production 2027. [P4-4,5]
- BOTH converge to 100TB ~2029–2030. [P4-1,4,5]
- COMMERCIAL "when it matters": NOW through 2027 is Seagate's window of HAMR exclusivity at the top capacity tier; WD has matched *capacity* (40-44TB) via ePMR/UltraSMR longer, protecting margins. After 2027 both on HAMR → advantage narrows. [P4-10]
- NUANCE: Density leadership (Seagate, HAMR >3.6TB/platter, 4TB+/disk now) ≠ market-share leadership; WD competitive on units, sometimes ahead per quarter. [P4-10,11]

### KQ2 — SanDisk NAND position vs Samsung/SK hynix/Micron/Kioxia: share, layers, differentiation
ANSWER: **SanDisk = #5 (~12.4% Q3'25), tech-competitive but trailing Korea on raw layers; differentiates on density/yield + Kioxia JV.** [P4-6,7,8]
- Share Q3 2025: Samsung 32.3%, SK hynix 19.3%, Kioxia 15.3%, SanDisk 12.4% (Micron balance). Q4 2025 revenue: Samsung 28% ($6.6B), SK Group 22.1% ($5.21B), Kioxia $3.31B, Micron ~$3.03B, SanDisk ~$3.03B (ranks 3-5 near-tied on revenue). [P4-6,7]
- LAYERS: SanDisk/Kioxia BiCS8 = 218L (current); BiCS10 = 332L (2H27). Rivals ahead on raw count: SK hynix 321L in production (Aug'25), Samsung 286L (V10 ~430L 2H26), Micron 276L; SK hynix 375L by end-2026. [P4-8,9]
- DIFFERENTIATION: BiCS8 uses CBA (CMOS-directly-Bonded-to-Array) → claims industry-highest bit density/mm² despite fewer layers; strong cost-per-TB & yield vs rivals' complex 300+L. Strong in consumer storage + enterprise SSD. Samsung V9 yield issues early 2025 let SanDisk gain enterprise share. [P4-6, R1 search]
- AI angle: SanDisk + SK hynix on HBF (High-Bandwidth Flash) samples 2H26 — potential AI-memory differentiator. [P4-6]

### KQ3 — Moat durability / barriers to entry
ANSWER: **HDD moat = strongest (duopoly+Toshiba, no new entrants in decades). NAND moat = oligopoly but more contestable (YMTC rising).** [P4-11,12]
- HDD: Seagate + WD duopoly + Toshiba #3 = >95% shipments. HAMR adds a deep tech moat (only Seagate at volume; WD 2027; Toshiba further behind). Capital + 20+ yrs HAMR R&D = near-insurmountable entry barrier. Durability HIGH. [P4-11,12]
- NAND: 5-6 player oligopoly (Samsung, SK hynix/Solidigm, Kioxia, Micron, SanDisk, +YMTC). Leading-edge fab = $15-20B, years to ramp = high barrier. BUT YMTC China = rising threat (~13% Q3'25 per Digitimes, targeting >15% late 2026; figures CONTESTED — alt source <5% in 2Q25). SanDisk/Kioxia JV shares ~$150B/25yr capex = key survival mechanism for #4-5 players. Durability MEDIUM-HIGH, with China as the swing risk. [P4-6,12]

### KQ4 — Market share
- HDD (2025): Seagate ~39% / WD ~37% units (Big3 >95%); Q1'25 flipped WD 42%/Seagate 40%; revenue Seagate ~31%/WD ~28%. Toshiba = distant #3. Seagate leads HAMR (8M HAMR units 2025, +220% vs 2023). [P4-11]
- NAND (Q3 2025): Samsung 32.3% > SK hynix 19.3% > Kioxia 15.3% > SanDisk 12.4% > (Micron). Kioxia+SanDisk combined ~27.7%. Q4'25 Samsung slipped to 28%, SK Group rose to 22.1%. [P4-6,7]

## LEARNINGS
1. Seagate's clearest moat = HAMR-at-volume lead (~1 yr ahead of WD); but capacity parity exists today because WD stretched ePMR/UltraSMR to 40-44TB. The Seagate "tech lead" is real on density, less decisive on near-term capacity-per-drive than headlines imply.
2. Layer count is a misleading single metric for NAND — SanDisk deliberately trails on layers (218 vs 321) but competes on CBA bonding density/yield/cost. Investment thesis should not equate "fewer layers = behind."
3. WD's OptiNAND (flash controller storing metadata on-drive) is a genuine WD-specific differentiator enabling UltraSMR capacity edge — unique to WD, not matched by Seagate.
4. SanDisk standalone (post-Feb 2024 spinoff from WD) is a pure-play NAND #5; its leverage is the Kioxia JV (shared capex/fabs) + cost-per-TB, not scale leadership.
5. NAND share is volatile QoQ (Samsung 32.3%→28% in one quarter); use ranges, not point estimates, in the report.

## OPEN FOLLOW-UPS (not blocking; for other perspectives)
- [P-financials] Margin comparison: does WD's "ePMR longevity = better margins" thesis hold in 2025-26 gross margins? (P4-10 claims yes; verify with earnings.)
- [moat] TechInsights independent areal-density teardown of Mozaic 4+ vs ePMR (would upgrade vendor D-claims to A). Not found in window.
- [NAND] Exact Q4 2025 % shares for Kioxia/Micron/SanDisk (TrendForce gave revenue only for ranks 3-5).
- [China risk] Reconcile YMTC share contradiction (5% vs 13%) — sanctions impact on YMTC's ability to scale 332L+ with homegrown tools.
- [HBF/AI] Whether SanDisk-SK hynix HBF becomes a real product (2H26 samples) — could re-rate SanDisk's tech moat.
