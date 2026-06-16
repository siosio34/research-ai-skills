# VERIFY — AAOI Customer Concentration (FY2025 / Q1'26)

**Verifier subagent | Date: 2026-06-13**
**Claim under test:** "AAOI FY2025: Digicomm International = 53.1% of revenue, Microsoft = 28.8%, together ~82%; top-10 = 96.6%. Digicomm is a CATV DISTRIBUTOR (not the end customer)."

**Verdict: PARTIALLY-TRUE → effectively CONFIRMED on figures; one sub-claim (historical Amazon "47%→10%") is IMPRECISE on exact numbers.**

---

## PRIMARY SOURCES
- **FY2025 10-K** — filed **2026-02-26**, accession 0001437749-26-005875, doc `aaoi20251231_10k.htm` (period ended 2025-12-31)
- **Q1'26 10-Q** — filed **2026-05-07**, accession 0001437749-26-015620, doc `aaoi20260331_10q.htm` (period ended 2026-03-31)
- **FY2017 10-K** — filed 2018, accession 0001558370-18-001271 (for historical Amazon trajectory)
- **AOI press release** — "AOI and Digicomm International Announce Exclusive Distribution Relationship," 2023-11-10 (investors.ao-inc.com)

---

## LEDGER ENTRY 1 — FY2025 revenue concentration (VERBATIM, FY2025 10-K risk factor)
> "For each year ended 2025, 2024 and 2023, our top ten customers represented **96.6%, 95% and 92.7%** of our revenue, respectively. In 2025, **Digicomm represented 53.1% of our revenue and Microsoft represented 28.8% of our revenue.**"

## LEDGER ENTRY 2 — FY2025 concentration (VERBATIM, financial-statement notes)
> "In 2025, 2024 and 2023, its top five customers represented **95.2%, 92.9% and 85.6%** of its revenue, respectively. In 2025, **Digicomm and Microsoft represented 53.1% and 28.8%** of its revenue, respectively. In 2024, **Microsoft, Digicomm and Oracle represented 43.7%, 35.1% and 12.4%** of its revenue, respectively."

> "**No other customer represented greater than ten percent of revenue in 2025**..."

→ 53.1% + 28.8% = **81.9% ≈ "~82%"** ✅. Top-10 = 96.6% ✅. Microsoft is **named explicitly**, not inferred ✅. Only TWO 10%+ customers in FY2025 (Digicomm, Microsoft); Oracle dropped below 10% (was 12.4% in 2024).

## LEDGER ENTRY 3 — Digicomm = CATV distributor (VERBATIM, FY2025 10-K)
> "In 2025, our key customer in the CATV market was Digicomm."
> "In 2025, our largest CATV customer was Digicomm. ... In 2025, 2024, and 2023, Digicomm accounted for **53.1%, 34.1% and 11.3%** of our revenue, respectively..."

The 10-K labels Digicomm "our key customer in the CATV market" — it does NOT use the literal word "distributor" for Digicomm in its own body text. The distributor characterization is corroborated by **AOI's own 2023-11-10 press release**, which designates **"Digicomm as the exclusive go-to-market supplier"** and describes Digicomm International as a **"stocking distributor of equipment for the CATV industry"** through which "cable operators will have immediate access to AOI's Quantum12 product line." 10-K also states AOI sells CATV "directly to MSOs" under its Quantum Bandwidth™ brand in certain cases — i.e., Digicomm is a reseller/distributor, end-demand (cable MSOs) is one step removed. ✅ CONFIRMED (via 10-K market language + AOI press release).

## LEDGER ENTRY 4 — Accounts receivable concentration (corroborates distributor channel)
FY2025 10-K: "As of December 31, 2025, **Digicomm represented 71.6% of total accounts receivable** and Microsoft represented 13.9%..."
Q1'26 10-Q (VERBATIM): "As of March 31, 2026, **Digicomm represented approximately 74.5% of total accounts receivable.** ... Management has extended **longer than typical payment terms to Digicomm in order to ensure Digicomm has adequate inventory on hand to quickly provide products to customers** when needed for their network builds." → Confirms stocking-distributor model. Also: "$222.7 million was due from **Digicomm International Inc.**"

## LEDGER ENTRY 5 — Q1'26 (latest) concentration (VERBATIM, Q1'26 10-Q)
> "For the three months ended March 31, 2026 and 2025, our **top ten customers represented 98% and 97%** of our revenue, respectively."

NOTE: Q1'26 10-Q discloses top-10 = **98%** of revenue and Digicomm = 74.5% of AR, but does **NOT** break out per-customer revenue % for the quarter in the concentration note. So a precise Q1'26 Digicomm/Microsoft revenue split is NOT disclosed in this filing.

## LEDGER ENTRY 6 — Historical volatility (VERBATIM, FY2017 10-K) — claim's Amazon figure is IMPRECISE
> "In 2017, 2016, and 2015, **Amazon accounted for 35.4%, 54.6%, and 52.5%** of our revenue, Facebook accounted for 28.6%... In 2015, Amazon, Microsoft and Cisco represented 52.5%, 11.6% and 10.4%..."

Subsequent: FY2018 10-K — **Amazon = 12.1%** of revenue (per SEC filing). Trajectory: **Amazon 52.5% (2015) → 54.6% (2016) → 35.4% (2017) → 12.1% (2018).**

→ The claim's specific phrasing "**Amazon 47%→10% in 2017**" is **NOT accurate on the exact numbers** (peak was 54.6% in 2016, not 47%; the drop to ~10-12% happened in 2018, not 2017). BUT the underlying assertion — **a top customer's share has historically collapsed** — is **directionally CONFIRMED**: Amazon went from ~55% to ~12% in two years. Precedent for concentration volatility is real.

---

## SUMMARY OF FINDINGS
| Sub-claim | Status |
|---|---|
| Digicomm 53.1% FY2025 | ✅ CONFIRMED verbatim |
| Microsoft 28.8% FY2025 | ✅ CONFIRMED verbatim (explicitly named) |
| Together ~82% | ✅ CONFIRMED (81.9%) |
| Top-10 = 96.6% FY2025 | ✅ CONFIRMED verbatim |
| Digicomm = CATV distributor, not end customer | ✅ CONFIRMED (10-K market language + AOI 2023 press release: "exclusive go-to-market supplier"/"stocking distributor") |
| Other named 10% customer? | None in FY2025 (only Digicomm + Microsoft). Oracle was 12.4% in FY2024, dropped out. |
| Historical collapse (Amazon "47%→10% in 2017") | ⚠️ DIRECTION CONFIRMED, FIGURES IMPRECISE — actual: 54.6%(2016)→35.4%(2017)→12.1%(2018) |
| Q1'26 latest | top-10 = 98% of revenue; Digicomm 74.5% of AR; per-customer Q revenue split NOT disclosed |
