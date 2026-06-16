# Evidence: HDD "Sold Out" Claim Verification

Claim under test: "Nearline/mass-capacity HDD is effectively sold out — Seagate allocated through ~CY2027, WDC LTAs into 2028/2029, lead times 26–52 weeks, HDD prices +~50%, all driven by AI datacenter demand."

---

## [V2-1] AI blamed again as hard drives are sold out for this year
- url: https://www.theregister.com/on-prem/2026/02/20/ai-blamed-again-as-hard-drives-are-sold-out-for-this-year/4285453
- type: independent trade press (The Register)
- published: 2026-02-20
- accessed: 2026-06-14
- reliability: A
- why: Independent UK enterprise-tech outlet; quotes both vendor management AND independent analysts (Omdia, Tekonyx), giving cross-check on vendor spin.
- claims:
  - C1 [fact, vendor-sourced]: WDC's Tiang Yew Tan — "We're pretty much sold out for calendar '26. We have firm purchase orders with our top seven customers." (verbatim)
  - C2 [fact, vendor-sourced]: Seagate CEO Dave Mosley — "Our nearline capacity is fully allocated through calendar year 2026, and we expect to begin accepting orders for the first half of calendar year 2027..." (verbatim)
  - C3 [fact, vendor-sourced]: Mosley — "Multiple cloud customers are discussing their demand growth projections for calendar 2028, underscoring that supply assurance remains their highest priority." (verbatim)
  - C4 [INDEPENDENT corroboration]: Sid Nag (Tekonyx) — "no meaningful open production remains for discretionary buyers except the hyperscalers"; hits mid-size enterprises.
  - C5 [INDEPENDENT, counter-nuance]: Vlad Galabov (Omdia) — forecasts "downgraded...for standard enterprise general purpose server and enterprise storage," facing "a very tough year." (i.e., shortage = pain, not pure upside, for non-hyperscaler segments)

## [V2-2] Soaring Inference AI Demand Triggers Severe Nearline HDD Shortages (TrendForce press release)
- url: https://www.trendforce.com/presscenter/news/20250915-12714.html
- type: independent analyst firm (TrendForce primary)
- published: 2025-09-15
- accessed: 2026-06-14
- reliability: A
- why: Leading independent storage/memory market-research firm; primary source for the 52-week lead-time figure widely cited downstream.
- claims:
  - C1 [fact]: "lead times for nearline HDDs have ballooned from just a few weeks to over 52 weeks" (verbatim)
  - C2 [fact]: Manufacturers "have not expanded production capacity in recent years...unable to keep up with the sudden, massive surge in storage demand driven by AI" (verbatim) — confirms AI driver AND supply-side under-investment (not just demand).
  - C3 [substitution risk]: high-capacity QLC SSD shipments "could see explosive growth in 2026" — SSD substitution is a demand-cap / relief valve.
  - C4 [caution]: CSPs face "two key hurdles: cost and supply chain constraints" for SSD adoption — limits how fast substitution erodes HDD demand.

## [V2-3] Hard Drive Prices Surge 50% as AI Data Centers Buy Out 2026 Supply
- url: https://winbuzzer.com/2026/02/18/wd-seagate-2026-hard-drive-shortage-ai-data-centers-xcxwbn/
- type: trade press (Winbuzzer)
- published: 2026-02-18
- accessed: 2026-06-14
- reliability: B
- why: Aggregator-style trade coverage corroborating the +50% headline and allocation status; lower independence than A sources.
- claims:
  - C1 [fact]: Consumer HDD prices up ~50% in ~5 months; 4TB WD Blue $99 vs prior $67–85.
  - C2 [fact]: WDC nearline fully allocated through CY2026, accepting H1 CY2027 orders; firm POs with top 7 customers, commercial agreements with 3 of top 5 into 2027/2028.
  - C3 [fact]: Small integrators face lead times >26 weeks; NAS models back-ordered.

## [V2-4] HDD prices spike...biggest price increase in eight quarters (Tom's Hardware)
- url: https://www.tomshardware.com/pc-components/hdds/hdd-prices-spike-as-ai-infrastructure-and-chinas-pc-push-collide
- type: independent trade press (Tom's Hardware), citing TrendForce/contract data
- published: 2025-Q4 (reported late 2025)
- accessed: 2026-06-14 (body paywalled/nav-only on fetch; figures from search snippet)
- reliability: B (figures via search excerpt, body not fully retrieved)
- why: Important COUNTER-NUANCE — attributes price spike partly to CHINA PC demand, not solely AI datacenter.
- claims:
  - C1 [counter-nuance]: Q4 2025 contract HDD prices "roughly 4 percent higher quarter over quarter, marking the largest increase in past eight quarters" — the ~4% QoQ contract figure is far smaller than the ~50% retail figure; retail spike is partly channel/consumer, not all nearline contract.
  - C2 [counter-nuance]: Price strength driven by "3.5-inch desktop drives in China alongside" hyperscaler nearline — i.e., demand is NOT 100% AI datacenter.
  - C3 [fact]: Seagate told customers it can fill only ~50–66% of near-term requirements (implies some demand figures may be inflated by under-allocation / re-ordering).

## [V2-5] Better AI Memory Stock: Seagate or Western Digital? (Motley Fool)
- url: https://www.fool.com/investing/2026/06/11/better-ai-memory-stock-seagate-or-western-digital/
- type: investment commentary (sell-side-adjacent / bullish)
- published: 2026-06-11
- accessed: 2026-06-14
- reliability: C
- why: Most RECENT (June 2026) restatement of LTA durability claims — but entirely management-sourced and one-sided; useful to show how vendor framing propagates unchallenged.
- claims:
  - C1 [fact, vendor-sourced]: WDC — "100% of its 2026 HDD production capacity is sold out, backed by multiyear purchase agreements that will extend through 2028 and 2029."
  - C2 [fact, vendor-sourced]: Seagate — "nearline exabyte capacity is largely allocated and locked in through 2027, with strategic planning stretching into 2028."
  - C3 [GAP/red flag]: Article contains NO discussion of cyclical risk, overbuilding, double-ordering, or normalization — unambiguously bullish, illustrating absence of independent skepticism in the durability narrative.

## [V2-6] Seagate Is Sold Out Through 2027 / Multi-Year Backlog Skeptics Are Ignoring (Trefis)
- url: https://www.trefis.com/stock/stx/articles/602493/the-multi-year-backlog-seagate-stock-skeptics-are-ignoring/2026-06-11
- type: investment analysis (Trefis)
- published: 2026-06-11 (also 2026-04-30 companion piece)
- accessed: 2026-06-14
- reliability: C
- why: Explicitly frames the bull case as resting on "a single forward-looking metric" (the backlog) — and concedes the existence of skeptics fearing "a cyclical hardware company at the top of its game."
- claims:
  - C1 [durability, vendor-sourced]: Backlog/allocation through 2027 is the load-bearing durability argument.
  - C2 [counter signal]: Acknowledges Seagate stock +500% in 12 months and that fear of buying "a cyclical hardware company at the top" is "a powerful one" — confirms a credible bear/cyclical-risk view exists even if the author dismisses it.
