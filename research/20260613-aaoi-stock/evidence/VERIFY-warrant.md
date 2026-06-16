# VERIFY-warrant.md — Amazon (AWS) Warrant Claim Verification

**Verifier run date**: 2026-06-13
**Claim under test**:
> "The Amazon (AWS) warrant means up to $4 BILLION of business, but this is a discretionary PURCHASE CEILING tied to vesting, NOT committed revenue. Warrant = 7.945M shares at $23.70 strike, with ~1.32M shares vested immediately."

**VERDICT: CONFIRMED** (one minor strike-price rounding nuance noted)

---

## Ledger

| ID | Source | Tier | Date | URL |
|----|--------|------|------|-----|
| V1 | SEC Form 8-K, Item 3.02 (primary filing) | A (primary) | filed 2025-03-13 | https://www.sec.gov/Archives/edgar/data/0001158114/000168316825001580/appliedopto_8k.htm |
| V2 | SEC Form 10-Q, Q1 FY2026 (period end 2026-03-31), Customer Warrant note + EPS note | A (primary) | filed ~2026-05 | https://www.sec.gov/Archives/edgar/data/0001158114/000143774926015620/aaoi20260331_10q.htm |
| V3 | StreetInsider / Investing.com press-coverage of 8-K | C (secondary, corroborating) | 2025-03-13 | https://www.streetinsider.com/Corporate+News/Applied+Optoelectronics+(AAOI)+reports+transaction+and+warrant+agreement+with+Amazon.com+(AMZN)/24498158.html |
| V4 | Stock price quote (Robinhood/StockInvest via search) | C (price) | 2026-06-12 | https://stockinvest.us/stock/AAOI |

---

## V1 — 8-K verbatim (PRIMARY, the announcing filing)

> "On March 13, 2025, the Company entered into a Transaction Agreement with Parent (the 'Transaction Agreement'), under which, among other things, the Company issued to Warrantholder a warrant (the 'Warrant') to purchase up to an aggregate of **7,945,399 shares** (the 'Warrant Shares') of common stock, par value $0.001 per share of the Company. **1,324,233 Warrant Shares vested on the date of issuance, with the balance vesting over time based on discretionary purchases by or on behalf of Amazon and its affiliates, up to a total of $4 billion.** Subject to vesting and certain conditions set forth therein, the Warrant may be exercised, in whole or in part, at any time before 5:00 p.m., Seattle time, on **March 13, 2035** at an exercise price of **$23.6954 per share**."

Counterparty (Warrantholder) = **Amazon.com NV Investment Holdings LLC** (wholly-owned subsidiary of Amazon.com, Inc.). Signed by David C. Kuo, Chief Legal Officer. Warrant filed as Exhibit 4.1; Transaction Agreement as Exhibit 10.1 (portions redacted under Reg S-K 601(b)(10)).

**Load-bearing phrase**: "the balance vesting over time based on **discretionary purchases** by or on behalf of Amazon … **up to** a total of $4 billion." — The filing's own words establish (a) discretionary, (b) a ceiling ("up to"), (c) vesting-trigger mechanism — NOT a committed purchase/revenue obligation.

---

## V2 — 10-Q verbatim (PRIMARY, latest filing, period ended 2026-03-31)

Customer Warrant note:
> "On March 13, 2025, the Company issued a warrant (the 'Customer Warrant') to a wholly-owned subsidiary of Amazon.com, Inc. to purchase up to an aggregate of **7,945,399 shares** … at an exercise price of **$23.6956 per share**. The Customer Warrant has a contractual term of 10 years. At the time of the issuance, the Customer Warrant is exercisable to purchase **1,324,233 Warrant Shares. The remaining 6,621,166 Warrant Shares may vest over the next 10 years, dependent on aggregate purchases by or on behalf of Amazon and its affiliates of $4 billion of the Company's products over this time period.** The Company accounts for the Customer Warrant as an equity classified share-based consideration to a customer and will recognize the grant-date fair value … as a **reduction of revenue from Amazon** as the related goods or services are transferred."

EPS / dilution note:
> "On March 13, 2025, the Company issued 7,945,399 stock warrants to a subsidiary of Amazon, and **1,324,233 warrants have been vested** upon signing the warrant agreement. For the three months ended March 31, 2026, such warrants are **in the money and are considered dilutive instruments**."

Antidilutive table (Q1 2026): "Amazon warrant **1,324**" (thousands) listed among potentially dilutive securities **excluded** because antidilutive (company in net loss). Total antidilutive shares 6,450K.

EPS denominator: **Weighted-average basic & diluted shares = 75,980K (~76.0M)** for Q1 2026 (vs 50,041K in Q1 2025). Net loss $(14,281)K; loss/share $(0.19).

---

## Point-by-point findings

### 1. Exact terms
- **Shares**: 7,945,399 (claim "7.945M" ✓).
- **Strike**: $23.6954/sh per 8-K; $23.6956/sh per 10-Q (1/100-of-a-cent discrepancy between the two primary docs — both round to "$23.70" as claimed ✓; immaterial).
- **Term/expiry**: 10-year, expires 2035-03-13.
- **Immediate vest**: 1,324,233 shares vested at issuance (claim "~1.32M" ✓).
- **Remaining**: 6,621,166 shares vest over 10 yrs tied to purchases.

### 2. Is "$4 billion" committed or discretionary? → DISCRETIONARY CEILING.
Both primary filings explicitly use "**discretionary purchases**" (8-K) and "**up to**"/"**may vest … dependent on**" (8-K + 10-Q). The $4B is the cumulative purchase volume that, IF reached, fully vests the warrant. It is NOT a minimum-purchase commitment and NOT booked/guaranteed revenue. Accounting treatment confirms this: vesting fair value is recognized as a **contra-revenue (reduction of revenue) as goods are transferred** — i.e., a customer incentive, not a revenue backlog. Claim ✓.

### 3. How much vested / purchased as of latest filing (Q1 2026)?
- Still only **1,324,233** vested (the issuance tranche). **6,621,166 remain unvested.** No additional vesting disclosed as of 2026-03-31 → implies no purchase milestone large enough to trigger incremental vesting had been recognized by then. Claim's "~1.32M vested immediately" ✓; and the bulk ($4B-linked) remains contingent.

### 4. Dilution at ~$169 price
- Price 2026-06-12 ≈ **$169.93** (52-wk range $15.29–$233.67). Strike $23.70 → warrant deeply ITM (~7.2x).
- Only the **1,324K vested** shares are currently "in the money / dilutive instruments" per 10-Q; counted as potentially dilutive but **excluded as antidilutive** because AAOI reports a net loss (so reported diluted EPS unaffected for now).
- Full 7.945M shares vs ~76.0M w-avg shares = **~10.5% fully-diluted overhang IF fully vested & exercised**; currently only ~1.7% (1.32M/76M) is vested overhang. Material future dilution is conditional on Amazon hitting the $4B purchase path. Claim ✓ (deeply ITM).

---

## Discrepancies / cautions for report
- One low-quality secondary source (Tickeron via search) stated "4.33M shares outstanding" — **WRONG**; primary 10-Q shows ~76.0M w-avg shares. Do not use.
- Strike cited two ways across primary docs ($23.6954 vs $23.6956); use "~$23.70" or cite both. Likely a typo in one filing; immaterial.
- Transaction Agreement exhibit is partially redacted (confidential purchase terms) — the *exact* per-milestone vesting schedule ($X purchases → Y shares) is NOT public beyond "up to $4B fully vests the 6,621,166 balance." Avoid asserting a precise per-tranche schedule.

## Bottom line
Claim is **CONFIRMED** against primary SEC filings (8-K 2025-03-13, 10-Q Q1 2026). The $4B is a discretionary purchase ceiling that drives warrant vesting and is accounted for as contra-revenue — explicitly NOT committed revenue. ~1.32M of 7.945M vested immediately; remainder still contingent as of latest filing.
