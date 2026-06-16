# P7 — 시장 심리·모멘텀 (Sentiment) | Evidence Ledger

Perspective: P7 sentiment/momentum. Base date 2026-06-13. All accessed: 2026-06-14.
Sentiment grading: S-strong (large N, multiple independent communities, on-topic pop) / S-weak (single platform/thread/small N). Fact claims graded A–D.

---

## P7-1 — StockTwits AAOI symbol page (live retail sentiment)
- url: https://stocktwits.com/symbol/AAOI
- type: social-sentiment aggregator (retail message board)
- published: live page / accessed 2026-06-14
- reliability: **S-strong** for "what StockTwits retail feels"; the population is self-selected retail bulls (representativeness caveat: measures the engaged crowd, not all holders)
- why-this-tier: large N on one large platform; single-platform so not multi-community by itself
- claims:
  - C1 [sentiment] AAOI StockTwits sentiment = **69% Bullish**; ~21,767 messages/watchers; updated ~07:59 PM EDT (date not stamped on page, treated as ~2026-06-14). Price shown $169.05, mkt cap $13.57B, next earnings Aug 6. Sample basis: self-selected StockTwits posters, single platform, large N.
- notes: 69% bullish is elevated but NOT extreme (extremes ~85-90%). Cooler than the May "extremely bullish" peak — see P7-5.

## P7-2 — fintel short interest page
- url: https://fintel.io/ss/us/aaoi
- type: short-interest / squeeze data aggregator (NASDAQ + FINRA + Capital IQ)
- published: data as-of 2026-06-12 / accessed 2026-06-14
- reliability: **B** (fact) — aggregates official NASDAQ short interest + FINRA short volume; squeeze score paywalled
- why-this-tier: sourced from exchange/regulatory feeds, not self-reported
- claims:
  - C1 [fact/B] Short interest = **10,036,132 shares = 13.19% of float** (as-of 2026-06-12).
  - C2 [fact/B] **Days-to-cover = 0.62** — very low; squeeze "fuel" largely spent (high liquidity, easy to cover).
  - C3 [fact/B] Off-exchange short volume ratio = 38.82% (2.32M shares).
- notes: SI fell from ~18% of float (Jan 2026) to 13.19%. Short squeeze WAS a 1H2026 amplifier but DTC 0.62 means classic squeeze mechanics now weak. Borrow rate/squeeze score behind paywall — open follow-up.

## P7-3 — MarketBeat institutional ownership
- url: https://www.marketbeat.com/stocks/NASDAQ/AAOI/institutional-ownership/
- type: institutional ownership / 13F aggregator
- published: as-of 2026-06-12 / accessed 2026-06-14
- reliability: **B** (fact) — aggregates SEC 13F filings (lagged data)
- why-this-tier: derived from regulatory filings; reputable aggregator
- claims:
  - C1 [fact/B] Institutional ownership = **61.70%**.
  - C2 [fact/B] **164 institutional buyers vs 47 sellers** (trailing 12m).
  - C3 [fact/B] Inflows **$715.01M** vs outflows $231.95M → **net inflow $483.06M** (TTM).
  - C4 [fact/B] Top holders: Invesco 3.51M sh (5.14%), T Rowe Price 2.23M (3.27%), Hawk Ridge Capital 1.70M (2.49%), Renaissance Tech 0.57M, Emerald Advisers 0.43M.
- notes: 13F is LAGGED (quarter-end snapshots) — institutional "buying" reflects up to Q1 2026, not live. Net positive institutional flow corroborates non-retail conviction, but caveat the lag.

## P7-4 — HedgeFollow 13F page (search-summary only; page 403 on fetch)
- url: https://hedgefollow.com/stocks/AAOI
- type: 13F hedge-fund ownership aggregator
- published: Q4 2025–Q1 2026 / accessed 2026-06-14
- reliability: **C** (fact) — accessed only via search-engine summary, direct fetch blocked (403); corroborates P7-3
- why-this-tier: secondhand (search snippet), but consistent with MarketBeat
- claims:
  - C1 [fact/C] 232 institutional 13D/G/F filers holding ~51.8M shares; 269 added vs 117 decreased (most recent quarter).
  - C2 [fact/C] Invesco +3,446,150 sh (+5208.9%) in Q4 2025; BlackRock +1,885,897 sh (+35.5%) in Q1 2026.
- notes: large Invesco/BlackRock adds = notable institutional accumulation during the run. Lagged. Could not verify page directly.

## P7-5 — StockTwits news: "six-fold surge … standout AI-connectivity play"
- url: https://stocktwits.com/news-articles/markets/equity/aaoi-stock-six-fold-surge-so-far-this-year-makes-it-the-standout-performer-of-ai-connectivity-play/cZX1mxERe1B
- type: financial-news + embedded StockTwits sentiment readout
- published: 2026-05-14 / accessed 2026-06-14
- reliability: **S-strong** (sentiment, May peak) / **C** (perf figures)
- why-this-tier: platform-native sentiment metric; large N
- claims:
  - C1 [sentiment] StockTwits sentiment = **"extremely bullish"**, message volume **+116% / 24h** (2026-05-14). Sample: StockTwits retail, single platform, large N.
  - C2 [sentiment] Retail euphoria markers: traders targeting $300+, "option chains adjusting for higher strikes … always a good sign." Anecdotal small-N quotes.
  - C3 [fact/C] YTD +539% to record $233.67; ~+1,000% over 12m (as-of 2026-05-14).
- notes: May = peak euphoria. Compare to June 69% (P7-1) → sentiment cooled from "extreme" to "elevated."

## P7-6 — StockTwits news: Citron short report
- url: https://stocktwits.com/news-articles/markets/equity/citron-shorts-applied-optoelectronics-calls-valuation-detached-from-fundamentals-and-flags-downside-risks/cZJ0039RItN
- type: news on activist-short report + sentiment reaction
- published: re Citron report dated 2026-04-10 / accessed 2026-06-14
- reliability: **B** (fact: report existence/claims) / **S-strong** (the retail reaction)
- why-this-tier: well-documented public short report; reaction measured on large platform
- claims:
  - C1 [fact/B] Citron Research went **short AAOI 2026-04-10**, calling valuation "disconnected from fundamentals," flagging customer concentration, low margins vs Nvidia-like pricing, limited pricing power.
  - C2 [sentiment] **Stock rose >11% on the day of the short report**; StockTwits stayed "bullish," high volume — retail overpowered the bear thesis ("insane strength"). Strong signal of momentum-dominant crowd.
  - C3 [fact/C] YTD +321% at time of report.
- notes: KEY contrarian datapoint — a credible activist short was steamrolled by momentum. Bullish-crowd intensity signal, but also a classic late-stage froth marker (shorts capitulating into strength).

## P7-7 — Timothy Sykes: momentum, insider sales, leveraged ETF (Jun 10)
- url: https://www.timothysykes.com/news/applied-optoelectronics-inc-aaoi-news-2026_06_10/
- type: trading-news / momentum commentary
- published: 2026-06-10 / accessed 2026-06-14
- reliability: **C** (momentum-trader outlet, promotional tone) / insider-sale facts traceable to Form 4
- why-this-tier: secondary outlet; insider numbers should be cross-checked to SEC Form 4 (other perspectives)
- claims:
  - C1 [fact/C] +23.5% to $183.95 on 2026-05-11 with no clear catalyst; range $149–$209; +5.15% as-of 2026-06-10.
  - C2 [fact/C] **Insider selling**: 3 senior execs sold (Hung-Lun Chang 33,630 sh ~$5.83M on 5/15; Asia GM 39,154 sh ~$6.78M; another SVP 10,000 sh ~$2.05M) — partial profit-taking, retained large stakes.
  - C3 [fact/C] **New 2X daily leveraged single-stock ETF** (Themes/Leverage Shares) launched on AAOI → amplifies swings, draws tactical flows.
- notes: Insider selling + retail-fueled leveraged ETF = late-cycle froth markers. Insider sales are partial (not abandonment) — interpret cautiously.

## P7-8 — 24/7 Wall St: "$108.18 target, limited upside despite $200M order"
- url: https://247wallst.com/investing/2026/04/11/applied-optoelectronics-has-limited-upside-to-our-108-18-target-despite-the-200m-order-catalyst-3/
- type: analyst-style valuation opinion
- published: 2026-04-11 / accessed 2026-06-14
- reliability: **C** (one outlet's model/opinion)
- why-this-tier: opinion, single model; useful as a bear/skeptic data point
- claims:
  - C1 [sentiment/analyst] "Limited upside" view with $108.18 target — represents the **"overheated" camp**. (Stock later traded $169–233, well above this, so this bear was wrong directionally so far.)
- notes: Documents the skeptic side of the consensus split.

## P7-9 — Reddit/WSB sentiment (via search aggregation, Mar & May 2026)
- url: (composite via WebSearch over reddit/wallstreetbets summaries) — see search log; primary boards r/wallstreetbets, r/stocks
- type: Reddit social sentiment (search-aggregated scores)
- published: Mar–May 2026 / accessed 2026-06-14
- reliability: **S-weak→S-medium** — sentiment-score aggregator readouts, not direct thread counts; moderate N
- why-this-tier: indirect (search summary), no raw thread access; cross-board so >single-thread
- claims:
  - C1 [sentiment] Mar 2026: Reddit sentiment scores **65–70 (bullish)** on WSB, "moderate not frenzied" engagement.
  - C2 [sentiment] Early May 2026: a sentiment reading dropped to **18 (very bearish)** on WSB during the 5/7-8 sector selloff (AAOI -14% that session) — sentiment is volatile and tracks price.
- notes: Reddit sentiment whipsaws with price (reflexive). Weak/indirect measurement — open follow-up to get raw thread N.

## P7-10 — Valuation/bubble consensus (search aggregation, Jun 2026)
- url: composite (bingx, stocktitan, simplywall.st, trefis 2026-06-08) via WebSearch
- type: valuation/financials aggregation
- published: Jun 2026 / accessed 2026-06-14
- reliability: **C** (mixed outlets) for the consensus framing; underlying financials B
- why-this-tier: multiple outlets converge on "stretched but growing"
- claims:
  - C1 [fact/B-C] P/S ~25.95x; TTM rev $455.7M; TTM net income -$38.2M (EPS -$0.64); Q1 2026 rev $151.1M, net loss ~$14.3M, negative EBITDA.
  - C2 [fact/C] Mgmt guide Q2 2026 rev $180–198M, NG GM →30%; >$324M hyperscaler orders; 2026 rev guided >$1.1B.
  - C3 [fact/B] 52-wk range $15.47–$223.10 (one source $233.67 intraday); intraday swings 15–20% common.
  - C4 [sentiment/consensus] Consensus = **split**: "stretched valuation, doesn't account for unprofitability" (overheated camp) vs "early innings of AI 800G/1.6T optics + Amazon/Oracle ramp" (bull camp).
- notes: The bubble-vs-early-innings debate is genuinely two-sided in the source base.

## P7-11 — Options / implied volatility (search aggregation)
- url: composite (Market Chameleon, Option Samurai, OptionCharts, Nasdaq option-activity) via WebSearch
- type: options-activity data
- published: May 2026 readings / accessed 2026-06-14
- reliability: **C** (search-summarized; one IV reading from 2026-05-05)
- why-this-tier: indirect; needs live option-chain pull to confirm current IV
- claims:
  - C1 [fact/C] AAOI IV ~**158.85, IV Rank 95.24%** (as-of 2026-05-05) — exceptionally high expected-move pricing.
  - C2 [sentiment/options] Heavy call volume / "higher strike" repositioning = bullish-skew speculation among options traders (anecdotal).
- notes: Extreme IV confirms market prices huge two-way risk = froth/uncertainty, not directional certainty. Open follow-up: live put/call ratio, current IV.

## P7-12 — fintel institutional ownership (403 on direct fetch)
- url: https://fintel.io/so/us/aaoi
- type: institutional ownership aggregator
- published: / accessed 2026-06-14 (fetch 403 — not retrieved)
- reliability: n/a (could not access)
- why-this-tier: FAILED FETCH — logged for transparency; coverage substituted by P7-3/P7-4
- claims: none retrieved
- notes: open follow-up if put/call and full top-holder list needed.
