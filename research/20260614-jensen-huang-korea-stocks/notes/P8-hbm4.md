# P8 — Notes: HBM4/HBM4E Roadmap, Economics, Packaging

Run: 20260614-jensen-huang-korea-stocks · Perspective: P8 · Accessed: 2026-06-14

## Learnings (depth-first)
- The HBM4 story has TWO independent bottlenecks: (a) upstream HBM die-stacking via TC bonders (Korean gate = Hanmi), and (b) downstream GPU-package via TSMC CoWoS-L (Taiwan gate). Korean equipment exposure is the stacking side, not CoWoS.
- "All three qualified" (June 5 2026) is real but masks a split-personality outcome: Samsung WON the speed crown (11.7 Gb/s, passed 10 & 11 Gb/s), SK hynix kept the VOLUME crown (60-70% of Vera Rubin HBM4). These are not contradictory if Samsung leads a top SKU while hynix leads total units.
- The single most counter-intuitive finding: 2026 HBM3E pricing direction REVERSED. Early-2025 TrendForce expected declines as HBM4 arrived; by late-2025, DDR5 capacity crowding + H200-China + ASIC demand flipped it to ~+20% hikes. This is the answer to the "contested fixed-price direction" question.
- Wafer vs bit divergence is the key capacity insight: HBM = ~22% of DRAM WAFERS but only ~9% of DRAM BITS in 2026 (it eats ~3x DDR5 wafer area per GB). That asymmetry is what crowds out conventional DRAM and underwrites pricing power.
- Base-die foundry is the real Samsung-vs-hynix structural fork: SK hynix & Micron outsource the logic base die to TSMC (12nm now → 3nm for HBM4E), paying ~30% premium but getting the NVIDIA-flagship edge; Samsung keeps it in-house (4nm Foundry) — vertical integration upside if yields hold, risk if they don't.

## Open follow-ups
- Exact $/GB or $/stack ASP for HBM4 — TrendForce gives "premium >30%" but no absolute price. Silicon Analysts (siliconanalysts.com/market-data/hbm-pricing) has a per-GB-by-generation series — verify for a hard ASP chart number.
- CoWoS magnitudes ([P8-13]) are from secondary aggregators (C+ tier). Re-verify 130k/mo and NVIDIA 60%/595k-wafer booking against TSMC IR / SemiAnalysis primary.
- Resolve Samsung "leads Vera-Rubin-specific HBM4" ([P8-5]) vs SK hynix 60-70% ([P8-4/12]): is Samsung leading a specific SKU/data-rate tier while hynix leads aggregate? Needs a per-SKU allocation source.
- HBM5 timing is still vapor (Samsung mockup only). No firm year — likely 2028+. Confirm if any roadmap dates exist.
- Micron's exact HBM4 share % and whether it's truly relegated to Rubin CPX/inference vs flagship — quantify the "remainder."

## Answers (tagged with evidence IDs)

**Q1 — HBM4 vs HBM3E specs + HBM4E/HBM5 roadmap.**
HBM3E: 1024-bit I/O, ≤~8 Gbps, 12-Hi, 36 GB/stack (24Gb dies), ~1.33 TB/s [P8-3,C1]. HBM4: 2048-bit I/O (doubled), 32 channels, JEDEC ≤6.40 GT/s but NVIDIA demands >10 Gb/s, 16-Hi normalized, 48 GB/stack (24Gb) up to 64 GB (32Gb), >2 TB/s [P8-1,C1; P8-3,C2; P8-5,C3]. Base die shifts memory-only → logic die [P8-1,C2]. Mass production 2026; HBM4 mainstream 2H2026 [P8-1,C3; P8-3,C2]. HBM4E: ~9 GT/s, customizable base dies, late 2027, possibly 20-Hi, for Vera Rubin Ultra [P8-3,C4; P8-11,C3]. HBM5: Samsung mockup w/ "Heat Path Block" cooling only, no firm date [P8-3,C4].

**Q2 — Per-supplier HBM4 position.**
All three qualified for Vera Rubin HBM4 on 2026-06-05 [P8-4,C1]. Share (analyst, not NVIDIA-disclosed): SK hynix 60-70%, Samsung 25-30%, Micron remainder [P8-4,C2; P8-12,C2]. Global HBM bit share 2026: hynix 50% (was 59%), Samsung 28% (was 20%) [P8-5,C1]. Speed: Samsung passed 10 & 11.7 Gb/s — industry best; hynix was still optimizing for 11Gb/s as of Mar 2026 [P8-5,C3; P8-12,C1]. Micron → mid-tier/inference (Rubin CPX) [P8-5,C4]. Base-die foundry: SK hynix & Micron = TSMC (12nm/12FFC+, → 3nm for HBM4E); Samsung = in-house Foundry 4nm [P8-3,C3; P8-11,C1-C2]. DRAM core node: hynix 1b(HBM4)/1c(HBM4E), Samsung 1c, Micron 1ß [P8-3,C3; P8-11].

**Q3 — Pricing.**
HBM4 premium >30% over HBM3E (vs HBM3E's ~20% debut premium) [P8-1,C2]. 2026 HBM3E fixed-price direction REVERSED: early-2025 forecasts said decline; actual = Samsung+SK hynix raised HBM3E ~20% for 2026 [P8-6,C1; P8-14]. Drivers: H200-China, TPU/Trainium ASICs, DDR5 capacity crowding [P8-6,C2; P8-14,C1]. 2027 HBM contract prices to "surge multiples higher" [P8-2,C4]; but SK hynix warns of possible post-2026 correction [P8-7,C3] (tension). No public absolute $ ASP found.

**Q4 — Capacity/capex.**
HBM wafer input (top-3) = ~18%/22%/30% of total DRAM wafers in 2025/2026/2027 [P8-2,C1]; HBM bit supply = ~8%/9%/13% [P8-2,C2]. AI consumes ~20% of DRAM wafer capacity 2026 (HBM alone ~23% of wafer output, up from 19%) [P8-8,C1]. Total HBM shipments 2026 >30 billion Gb [P8-1,C3]. HBM eats ~3x DDR5 wafers/GB [P8-8]. HBM/AI-chip: 96/192GB → 216/288GB (2026) → 384GB (Rubin Ultra 2027) [P8-2,C3]. SK hynix M15X capex >KRW 20tn, clean room May 2026, 80k wafers/mo by 2027 [P8-7,C2; P8-9,C4].

**Q5 — Advanced-packaging dependency + Korean equipment gate.**
Two gates: (a) HBM stacking via TC bonder — Korean gate = Hanmi Semiconductor (042700), ~70% TC bonder share [P8-10,C1]; SK hynix placed 44.2bn won (~$28.7M) "TC Bonder 4.5 Griffin" order June 8 2026, confirming HBM4 ramp [P8-9,C1-C2]. Hanmi says TC bonders sufficient through HBM5; hybrid bonding → HBM6 (~end-2027), >10bn KRW/unit [P8-10,C2]. Rivals: Hanwha Semitec (hybrid, SHB2 Nano), ASMPT (foreign dual-source) [P8-10,C3]. (b) GPU package via TSMC CoWoS-L — Taiwan gate, NVIDIA secured >60% of 2026 CoWoS capacity, scaling to ~130k wafers/mo; primary AI-supply bottleneck 2 yrs [P8-13] (C+ tier, re-verify).
