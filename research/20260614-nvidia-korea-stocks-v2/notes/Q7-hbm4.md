# Q7 Notes — HBM4 roadmap, economics, packaging dependency

## Answers (tagged)

### (1) HBM4 vs HBM3E specs [Q7-1, Q7-3]
- I/O: 1,024 -> 2,048 bit (doubled). Data rate >8.0 Gbps (similar to HBM3E); bandwidth up via wider bus -> up to ~3.3 TB/s per stack.
- Base die: shift from pure-DRAM base to LOGIC base die fabbed on advanced foundry node (5nm/4nm/3nm class) — the defining architectural change.
- Capacity: per-AI-chip HBM rising 96/192GB -> 216/288GB; Rubin uses 8 HBM4 stacks/GPU.
- Physical: 16-layer wafer thinned to ~30um (vs ~50um for 12-hi); JEDEC package cap 775um.

### (2) Supplier position [Q7-2, Q7-4, Q7-5, Q7-6, Q7-15]
- Qual: All 3 certified for Vera Rubin HBM4 (~2026-06-02). SK hynix ahead; Samsung MP Feb 2026.
- Vera Rubin HBM4 volume: SK hynix ~60-70% (one source 70%), Samsung ~25-30%, Micron remainder.
- Overall HBM share: SK hynix ~58-62%, Micron ~21%, Samsung ~17-21% (Micron overtook Samsung). Samsung projected to recover >30% in 2026.
- Base-die foundry (KEY differentiator):
  - SK hynix: TSMC 12nm (mainstream), TSMC 3nm for premium/HBM4E -> "Foundry-Memory Alliance"
  - Samsung: in-house foundry 4nm -> ONLY turnkey (silicon+packaging in-house)
  - Micron: TSMC base die, HBM4E 2027

### (3) Pricing [Q7-6, Q7-7, Q7-8, Q7-9]
- HBM4 ~mid-$500/stack vs HBM3E 12-hi ~mid-$300 = >50% jump (note: this exceeds TrendForce's >30% "premium" framing; the >50% is the SK hynix/Nvidia realized contract). 12-hi HBM4 may exceed $600.
- HBM3E 2026 direction: UP. ~20% price hike planned for 2026 (reversal of mid-2025 double-digit-drop fear), driven by tight DRAM/DDR5 crowding + H200/ASIC demand.
- Revenue mix 2026: ~55% HBM4 / 45% HBM3E; HBM4 overtakes mainstream H2 2026. By bits/output HBM3E still ~66%.

### (4) Capacity / capex [Q7-10, Q7-11]
- AI ~20% of global DRAM wafer capacity 2026; HBM ~22-23% of DRAM wafer input by end-2026.
- Trade ratio: 1GB HBM ~4x wafer capacity of standard DRAM (key bit-vs-wafer gap — HBM is small % of bits but large % of wafers).
- HBM demand +70% YoY 2026.
- Capex: SK hynix ~$20.5B (+17%), M15X HBM4; Samsung ~$20B (+11%), 1c HBM. 1b DRAM 10k->50k wpm by Q4. DRAM total ~600-620k wpm H2 2026. Capex skews to process upgrades/hybrid bonding -> limited bit growth.

### (5) Packaging gate + Korean equipment [Q7-12, Q7-13, Q7-14]
- TC bonder is the gate through HBM4/HBM4E 16-hi; hybrid bonding for HBM5/later.
- Hanmi Semiconductor (042700): 71.2% global TC bonder share; HBM4 wide TC bonder early 2026; hybrid bonder MP end-2027.
- Hanwha Semitech (한화세미텍): 3.2% share (#5) but developed hybrid bonder, customer test H1 2026 — the disruptor/challenger.
- SK hynix split orders Hanmi + Hanwha (~20억원 combined recent batch, ~30억원/unit, ~6 units, Cheongju).
- Upstream: TSMC CoWoS-L is co-bottleneck; scaling to ~130-150k wpm late 2026; Rubin HBM4 on N3P.

## Chart-ready numbers
- I/O: 1024 -> 2048 bit | Stacks/GPU: 8 | Per-chip HBM: 96/192 -> 216/288 GB
- HBM4 ~$550 vs HBM3E 12-hi ~$350 (>50%) | premium framing >30%
- HBM3E 2026 +~20% | Mix 55/45 HBM4/HBM3E (rev), 66% HBM3E (bits)
- HBM wafer share ~22-23% of DRAM | trade ratio 4x | demand +70% YoY
- Capex: SKH $20.5B (+17%), Samsung $20B (+11%) | 1b DRAM 10k->50k wpm | DRAM 600-620k wpm
- TC bonder share: Hanmi 71.2% / Hanwha 3.2% | TC bonder ~30억원/unit
- CoWoS 130-150k wpm late 2026

## Open follow-ups
- Hanmi (042700) market cap / valuation re-rate (one source: 시총 30조 돌파) — for stock-impact perspective, hand to Q2/Q3.
- Exact Micron HBM4 Vera Rubin allocation % unconfirmed (only "remainder").
- Counterpoint Q1 2026 (58/21/21) vs TrendForce numbers differ slightly — reconcile if precision needed.
- Whether Samsung's turnkey 4nm advantage translates to share gain is contested.
