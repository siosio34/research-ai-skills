# P5 — 밸류에이션·애널리스트 전망 | Evidence Ledger

Base date: 2026-06-13 | All sources accessed: 2026-06-14
ALL NUMBERS ARE SNAPSHOTS — timestamps recorded per claim.

---

## P5-1 — StockAnalysis.com (AAOI forecast)
- url: https://stockanalysis.com/stocks/aaoi/forecast/
- type: aggregator (analyst data + consensus estimates)
- published/data-date: 2026-06-12 (price); forecasts "last updated May 8, 2026"
- accessed: 2026-06-14
- reliability: A- (high) — well-regarded aggregator, transparent estimate dates, sources S&P/analyst feeds
- why-this-tier: pulls broker estimates, shows median + mean + range, dates its data
- claims:
  - C1 [fact] Close 2026-06-12: $169.05 (-2.16%); after-hours $170.40 (+0.80%)
  - C2 [fact] Analyst consensus rating: "Buy"; 6 analysts
  - C3 [fact] Average price target: $151.3 (-10.50% vs price); Median target: $160 (-5.35%)
  - C4 [fact] Target range: low $57.5 (-65.99%), high $220 (+30.14%)
  - C5 [forecast] FY2025 revenue $455.72M; FY2026 $1.03B (+125.99% YoY); FY2027 $2.57B (+149.95% YoY) — venue: StockAnalysis consensus of broker estimates
  - C6 [forecast] FY2025 EPS -$0.26; FY2026 +$0.89; FY2027 +$4.77 (+437% YoY) — venue: StockAnalysis broker consensus
- notes: PRICE IS ABOVE AVERAGE TARGET — implied downside on mean. But same page says stock "likely to outperform." Median ($160) closer to price.

## P5-2 — MarketBeat (AAOI forecast)
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/forecast/
- type: aggregator (analyst ratings)
- published/data-date: 2026-06-12 (price); ratings as recent as 2026-06-10
- accessed: 2026-06-14
- reliability: B+ — broad analyst coverage, but consensus blends older/stale targets; known to lag on target resets
- why-this-tier: good for individual analyst action log; consensus math can be stale
- claims:
  - C1 [fact] Current price $169.05 (06/12/2026)
  - C2 [fact] Consensus rating: "Hold"; 7 analysts; Buy 3 / Hold 3 / Sell 1
  - C3 [fact] Average price target $79.80; range $50.00–$160.00; downside -52.80%
  - C4 [fact] Recent analyst actions:
    - 2026-06-10 Raymond James — reiterated Outperform (no target listed)
    - 2026-02-27 Northland (Tim Savageaux) — DOWNGRADE Outperform→Market Perform, target $55.00
    - 2026-02-27 B. Riley (David Kang) — UPGRADE Sell→Neutral, target $54.00
    - 2026-02-27 Needham (Ryan Koontz) — raised target $43→$80
    - 2026-02-19 Rosenblatt (Mike Genovese) — reiterated Buy, target $50.00
- notes: DISAGREES with StockAnalysis. MarketBeat avg ($79.80) reflects targets set Feb 2026 (before the May–June price spike to $169). Targets appear STALE relative to current price. Rating "Hold" vs StockAnalysis "Buy." KEY DISAGREEMENT.

## P5-3 — Yahoo Finance (AAOI quote)
- url: https://finance.yahoo.com/quote/AAOI/
- type: aggregator (quote/key stats)
- data-date: 2026-06-12 16:00:01 EDT
- accessed: 2026-06-14
- reliability: A- — standard market data, EV/shares/P-S directly reported
- claims:
  - C1 [fact] Price $169.05 (06/12 close)
  - C2 [fact] Market cap $13.565B (intraday)
  - C3 [fact] 52-week range $15.90 – $233.67
  - C4 [fact] 1-Year Target Estimate $151.30
  - C5 [fact] P/S (TTM) 22.23
  - C6 [fact] Enterprise Value $13.41B
  - C7 [fact] Shares outstanding ~80.2M (derived)
- notes: Yahoo P/S TTM 22.23 differs from SimplyWallSt 26.8 (different revenue base / timing). Yahoo 1-yr target = $151.3 matches StockAnalysis avg.

## P5-4 — Simply Wall St (AAOI valuation)
- url: https://simplywall.st/stocks/us/tech/nasdaq-aaoi/applied-optoelectronics
- type: model-based valuation (DCF + analyst inputs)
- data-date: ~2026-06-12 ("~1 hour ago" snapshot)
- accessed: 2026-06-14
- reliability: B (one-model estimate, NOT consensus) — DCF assumptions heavy; flag as single model
- why-this-tier: useful fair-value narrative but model-driven; treat as one estimate
- claims:
  - C1 [model/forecast] "Fair value" = US$151.3 (note: this is the ANALYST CONSENSUS target, not an independent DCF) — stock at $169.05 is 11.7% premium → "overvalued"
  - C2 [fact] P/S 26.8x; P/E -313.0x (negative/loss); market cap $13.6B
  - C3 [forecast] Forecasted earnings growth 148.1%
  - C4 [note] 5-analyst consensus wide divergence: low implies "194% overvalued", high implies "11% undervalued"
- notes: SWS "fair value" here = consensus target, NOT pure DCF. Treat as one-model framing. Confirms overvalued vs targets.

## P5-5 — StockAnalysis.com (AAOI overview)
- url: https://stockanalysis.com/stocks/aaoi/
- type: aggregator (key stats)
- data-date: 2026-06-12
- accessed: 2026-06-14
- reliability: A-
- claims:
  - C1 [fact] Price $169.05; market cap $13.57B; revenue TTM $507.00M; P/E n/a (unprofitable)
  - C2 [fact] 52-week range $15.29 – $233.67
  - C3 [fact] 2025 revenue $455.72M, +82.75% vs 2024 ($249.37M)
- notes: Implied P/S = 13.57B/507M ≈ 26.8x (matches SWS). Revenue TTM $507M > FY2025 $455.72M (TTM includes early 2026 ramp).

## P5-6 — Financecharts / WebSearch aggregate (AAOI returns)
- url: https://www.financecharts.com/stocks/AAOI/summary/price (+ search aggregate)
- type: aggregator (returns)
- data-date: ~2026-06 (52wk high dated 05/13/2026; low 06/13/2025)
- accessed: 2026-06-14
- reliability: B+ for returns (corroborated by 52wk range)
- claims:
  - C1 [fact] TTM (1-year) total return: +1,065.62%
  - C2 [fact] YTD total return: +464.09% (one source); another cites +367% YTD
  - C3 [fact] 52-week high $233.67 (2026-05-13); 52-week low $15.29 (2025-06-13)
- notes: 1-yr return magnitude corroborated by 52wk range ($15→$169). YTD figures disagree across sources (367–464%); flag range.

## P5-7 — Zacks (via search snippets + articles)
- url: https://www.zacks.com/stock/quote/AAOI/detailed-earning-estimates ; https://www.zacks.com/stock/news/2894685/...
- type: aggregator (estimates + rank) / opinion article
- data-date: estimates current ~2026-06; PS-overvalued article dated 2026-04-06
- accessed: 2026-06-14
- reliability: A- (Zacks estimates) / B (opinion article)
- claims:
  - C1 [fact] Zacks Rank #3 (Hold)
  - C2 [forecast] Zacks consensus 2026 EPS = $0.84/sh, up 52.7% over past 60 days — venue: Zacks consensus
  - C3 [forecast] Zacks consensus revenue YoY: 2026 +107.6%, 2027 +90.1% — venue: Zacks
  - C4 [fact/forecast] Company guides profitability beginning Q2 2026; 2027 gross margin target 40%; $1B revenue target for 2026
  - C5 [opinion, 2026-04-06] Zacks article: "AAOI is Overvalued at 6.68X PS" — NOTE: P/S was 6.68x on 2026-04-06, now ~26.8x (price quadrupled since April). Multiple expansion is enormous.
- notes: Zacks 2026 EPS ($0.84) ≈ StockAnalysis ($0.89). Rev growth Zacks (+107.6%) vs StockAnalysis (+126%) — modest divergence. April PS 6.68x vs June 26.8x shows the run-up.

## P5-8 — StockAnalysis.com (COHR overview) — PEER
- url: https://stockanalysis.com/stocks/cohr/
- type: aggregator
- data-date: 2026-06-12
- accessed: 2026-06-14
- reliability: A-
- claims:
  - C1 [fact] Coherent price $385.03 (+5.90% on 06/12); market cap $75.33B; revenue TTM $6.60B
  - C2 [fact] P/E 160.73; Forward P/E 51.72
  - C3 [derived] P/S ≈ 11.4x ($75.33B / $6.60B)
- notes: COHR P/S ~11.4x — roughly HALF of AAOI's ~26.8x. COHR much larger revenue base.

## P5-9 — StockAnalysis.com (LITE overview) — PEER
- url: https://stockanalysis.com/stocks/lite/
- type: aggregator
- data-date: 2026-06-12
- accessed: 2026-06-14
- reliability: A-
- claims:
  - C1 [fact] Lumentum price $921.56 (+3.59%); market cap $71.70B; revenue TTM $2.49B
  - C2 [fact] P/E 175.20; Forward P/E 58.18
  - C3 [fact] LITE analyst consensus "Buy"; avg target $1,113.01 (+20.78% upside)
  - C4 [derived] P/S ≈ 28.8x ($71.70B / $2.49B)
- notes: LITE P/S ~28.8x — COMPARABLE to AAOI (~26.8x). Note LITE analysts see UPSIDE (+20.8%) while AAOI trades ABOVE target. AAOI's premium less extreme vs LITE than vs COHR.

## P5-10 — 24/7 Wall St / Yahoo (sector context)
- url: https://247wallst.com/investing/2026/06/02/coherent-advances-16-lumentum-climbs-13-applied-optoelectronics-adds-8-as-optics-rally-broadens/
- type: news/opinion
- data-date: 2026-06-02
- accessed: 2026-06-14
- reliability: B
- claims:
  - C1 [fact] On 2026-06-02 single session: COHR +16%, LITE +13%, AAOI +8% in optics rally
  - C2 [sentiment] Rally driven by AI data-center spending; JPMorgan called pullbacks "buying opportunity" in optical names
- notes: Confirms entire optics sector re-rating, not AAOI-specific. Context for multiple expansion.

## P5-11 — Rosenblatt PT raise (Insider Monkey / GuruFocus / search)
- url: https://www.insidermonkey.com/blog/rosenblatt-raises-pt-on-applied-optoelectronics-aaoi-to-220-... ; https://www.gurufocus.com/news/8846039/
- type: news (analyst action)
- data-date: 2026-05-08
- accessed: 2026-06-14
- reliability: B+ (analyst action widely reported, corroborated across 2 outlets)
- claims:
  - C1 [fact] 2026-05-08 Rosenblatt raised AAOI target $140 → $220, reiterated Buy
  - C2 [fact/forecast] Rationale: 100G/400G/800G/1.6T demand; Amazon early 800G revenue; potential Oracle qualification; significant 2026 guidance raise
- notes: Confirms $220 high target is FRESH (May 2026). Resolves F1. StockAnalysis range ($57.5–$220) uses current targets; MarketBeat avg ($79.80, $50 low) lags because it still weights Feb 2026 targets. So StockAnalysis consensus is the more current read; MarketBeat understates.

---

## DERIVED RELATIVE-VALUATION TABLE (snapshot 2026-06-12)
| Ticker | Price | Mkt Cap | Rev TTM | P/S (TTM) | Fwd P/E |
|--------|-------|---------|---------|-----------|---------|
| AAOI   | $169.05 | $13.57B | $507M | ~26.8x (Yahoo 22.2x) | n/a (loss; FY26 EPS ~$0.89) |
| COHR   | $385.03 | $75.33B | $6.60B | ~11.4x | 51.7x |
| LITE   | $921.56 | $71.70B | $2.49B | ~28.8x | 58.2x |

Takeaway: AAOI P/S ~ in-line with LITE, ~2.4x COHR. AAOI is smallest, least profitable, highest growth (FY26 rev +107–126%).
