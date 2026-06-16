# SKEPTIC — Evidence Ledger (devil's advocate, BOTH sides)

Mission: attack the emerging BEARISH picture from both directions — (a) steelman genuinely working/maturing bull cases unfairly lumped into the hype-bust; (b) test whether the bearish evidence (esp. "Paper Agents, Paper Gains") is over-generalized; (c) flag conflicts of interest on both sides.
Accessed all: 2026-06-14. Recency window weighted 2025–2026.

Reliability key: A = peer-reviewed / on-chain-verifiable primary; B = reputable independent journalism / named researcher; C = trade press / secondary; D = vendor / promotional / self-report.

---

## [SK-1] "Paper Agents, Paper Gains" primary source (arXiv:2605.29174) — what it actually says vs how it's being used
url: https://arxiv.org/abs/2605.29174
type: academic preprint (primary, abstract read directly) / published: ~May–Jun 2026 / accessed:2026-06-14 / reliability:A (on-chain data) but see CoI SK-2
why: The single most load-bearing bearish source in the report. Reading the primary corrects two over-generalizations circulating in trade-press summaries.
claims:
- C1 [fact]: Authors = Jay Yu, Amy Zhao, Danning Sui (3 authors). Sample funnel: surveyed **>1,900 AI-tagged crypto projects** → filtered to **10 "representative" projects** "spanning strategy and observability dimensions" → quantitative on-chain analysis of **11 Solana-based agent treasuries / 925,323 token holders**.
- C2 [fact, load-bearing nuance]: The paper's own language is "**Many projects do not yet provide clear evidence of autonomous trade execution**" and "many visible deployments remain **basic API integrations**" (from developer interviews). The crisp "only 3 of 10 trade autonomously" is a trade-press compression of a **deliberately small, hand-picked representative sample**, NOT a census of the 1,900+ universe or the whole sector.
- C3 [fact]: $191.7M user loss + >$30M treasury paper gains is computed over the **11 Solana treasuries / 925k holders** — i.e. the Solana memecoin-agent cohort (ai16z/Eliza-era), NOT all AI-trading services globally (excludes CEX-API bots like Pionex, perp-DEX vaults, equity AI funds).
- C4 [caveat, authors' own]: Authors explicitly frame findings as "**characteristic of a permissionless, first-generation market**" and stress the gap between "current deployments and **future investment-grade agent systems**." The paper is a snapshot-of-immaturity claim, not a verdict that autonomous AI trading cannot work.
contradicts/qualifies: P4-1 C5 ("only 3/10") — true for the sample, must NOT be generalized to "the sector." P5/P4 over-reach if they imply a census. Supports the bearish PnL conclusion for the Solana agent-token cohort specifically.

## [SK-2] Conflict of interest — lead author of the landmark bearish study is now Pantera Capital
url: https://panteracapital.com/team/ ; https://www.bankless.com/the-ai-agent-memecoin-thesis-panteras-matthew-stephenson
type: firm bio + podcast / accessed:2026-06-14 / reliability:B
why: CoI cuts BOTH ways and must be disclosed. The report treats this study as quasi-independent ("Pantera/Stanford/IC3/Ava Labs"); in fact the lead author is a Pantera VC.
claims:
- C1 [fact]: Jay Yu (first author) "joined Pantera in 2025 to focus on venture investments and research"; prior DAO/TEE research at Stanford & IC3. So "Stanford/IC3" is his past affiliation; his CURRENT seat is a crypto VC.
- C2 [interpretation, CoI symmetric]: A VC publishing "first-gen agents are immature, infra doesn't exist yet, wait for investment-grade systems" is ALSO talking a book — it positions Pantera to fund the "next-gen" winners and depresses incumbent token valuations it may want to enter. The study's bearishness is not automatically disinterested.
- C3 [counter-CoI]: That said, the on-chain data (925k wallets) is hard to fake and the direction (users net-down, treasuries up) is corroborated by independent sources (P4-5, P4-7). The CoI colors the *framing/timing*, not the raw PnL.
contradicts: the report's implicit framing of P4-1 as fully independent academia.

## [SK-3] Giza ARMA — strongest steelman of a genuinely working autonomous on-chain agent
url: https://medium.com/@gizatech/agentic-acceleration-how-giza-agents-generated-5-4m-volume-for-base-in-four-weeks-f241d9549b3b ; https://defillama.com/protocol/giza ; https://coinmarketcap.com/cmc-ai/giza/latest-updates/
type: project Medium + DefiLlama (independent TVL) + data aggregator / published: 2025–Mar 2026 / accessed:2026-06-14 / reliability:B-about-volume (DefiLlama independent) / D-about-APR-claims
why: If ANY autonomous agent deserves to escape the "all hype" verdict, it's ARMA — it does a narrow, defensible task (stablecoin yield rebalancing) with on-chain-verifiable, independently-trackable volume.
claims:
- C1 [fact]: By Mar 2026 Giza agents processed **$3.96B agentic volume**; ARMA spawned **25,000+ agent instances**, optimized **>$35M user capital** across **102,000+ transactions** (corroborated direction by DefiLlama TVL page).
- C2 [fact]: 4-week Base cohort: managed +$930K across lending markets, $5.4M volume, "5.843x Capital Productivity Index."
- C3 [caveat, deflates the steelman]: Net USDC yield "near 15%" is **boosted by $GIZA token incentives that top up wallets when raw lending returns fall below target** — i.e. real yield is subsidized, not pure organic alpha. ARMA is a **yield optimizer, not a directional trader** — it doesn't "beat the market," it routes to the best lending rate. GIZA token mkt cap ~$2M (zhcs.ai) — collapsed despite real usage → usage ≠ token value.
contradicts: "no AI agent has real usage" (overstated). Confirms: "no durable trading EDGE" (ARMA has no directional edge; it arbitrages rates with subsidy).

## [SK-4] Hyperliquid HLP vault — on-chain-verifiable, durably profitable automated strategy (boundary case)
url: https://www.vaasblock.com/news/hyperliquid-hlp-vault-economics-perp-dex-2026/ ; https://www.kucoin.com/news/articles/maximizing-the-liquidation-alpha-how-hyperliquid-s-hlp-vault-converts-whale-losses-into-liquidity-provider-yield
type: analytics/explainer / published: 2026 / accessed:2026-06-14 / reliability:B-C (on-chain verifiable in principle, sources secondary)
why: The cleanest existence-proof that an AUTOMATED, fully on-chain strategy can be durably profitable for real depositors — a counter to blanket "nothing works."
claims:
- C1 [fact]: HLP (Hyperliquid Provider) vault holds billions in deposits; "consistent positive returns across most reporting periods"; trailing-12-mo CAGR low-20s% (Q1 2026), lifetime higher.
- C2 [fact]: 2026-02-01 a $700M liquidation event netted HLP ~$15M in a day (~5.8%/24h).
- C3 [boundary, deflates conflation]: HLP is **algorithmic market-making / liquidation-capture, NOT an LLM agent**. It earns the spread + liquidation flow (structural edge), not "AI predicts price." Programmatic API lets LLM agents plug in, but HLP's profit is not evidence LLMs trade well. Important for P1 definitional honesty: "automated on-chain strategy works" ≠ "AI agent trades profitably."
contradicts: "AI can't run money on-chain" (the structural-edge case works). Does NOT validate LLM-agent directional trading.

## [SK-5] x402 / Coinbase agentic payments — bull (Chainalysis) vs demand-skeptic (CoinDesk) — read BOTH
url: https://www.chainalysis.com/blog/x402-agentic-payments-adoption/ ; https://www.coindesk.com/markets/2026/03/11/coinbase-backed-ai-payments-protocol-wants-to-fix-micropayment-but-demand-is-just-not-there-yet
type: independent analytics (Chainalysis) + reputable journalism (CoinDesk) / published: 2026-03 to 2026-06 / accessed:2026-06-14 / reliability:B
why: The institutional-infra bull case (x402/AgentKit) is real but routinely overstated; the two best independent sources disagree in instructive ways.
claims:
- C1 [bull, Chainalysis 2026-06-03]: x402 on Base went **near-zero (mid-2025) → 100M+ cumulative tx through Q1 2026**; >$1 tx rose 49%→95% of volume; **tester→payer conversion improved 4x in 6 months**; weekly wallet retention rising "despite absence of speculative catalysts" → "**beyond proof-of-concept**."
- C2 [bear, CoinDesk/Artemis 2026-03-11]: Real daily volume only **~$28,000**; "**roughly half of observed x402 transactions reflect artificial activity**" (self-dealing + wash); Feb spike of 3.8M tx / ~$2M was "infrastructure testing"; "the **merchants x402 is designed to serve are still rare**"; "~$7B ecosystem valuation" is misleading (mostly LINK's $6.3B mcap, unrelated).
- C3 [synthesis]: Genuine infra adoption curve is forming (retention, conversion) BUT current commercial demand is thin and heavily gamed. Honest read: **promising rails, not yet a market.** Chainalysis itself says "mass adoption remains distant."
contradicts: both the pure-hype dismissal AND the breathless "agentic economy is here" framing.

## [SK-6] "Sector recovery / maturation 2026" narrative — real signal vs promotional inflation
url: https://www.ainvest.com/news/convergence-ai-crypto-foundation-institutional-adoption-2026-2601/ ; https://www.kucoin.com/blog/deep-dive-to-AI-crypto-future ; https://www.spotedcrypto.com/crypto-ai-agents-2026-dominant-narrative-infrastructure/
type: market commentary / exchange blog / published: 2026 / accessed:2026-06-14 / reliability:C-D (promotional, exchange-affiliated)
why: There IS a 2026 "the AI-crypto cycle is back / maturing toward utility" counter-narrative. It must be reported AND its sourcing discounted.
claims:
- C1 [claim, treat C-D]: AI-crypto sector grew "~$9B → $22.6–27B early-2025→May-2026"; "active AI agent deployments surpassed 20,000, +300% from Q4 2025"; survivors share "verifiable on-chain usage metrics."
- C2 [claim, D — promotional]: "**95% of crypto-focused hedge funds adopted agentic AI by April 2026**" and "AI agents drive ~58% of automated decisions at institutional desks." Sources = KuCoin (exchange), SpotedCrypto, ReelFinancial; other sources give 41%/70% → **inconsistent, no audited primary**. Treat as marketing, not fact.
- C3 [CoI]: These bullish "maturation" pieces are overwhelmingly from exchanges (KuCoin) and crypto-promotional outlets (ainvest, spotedcrypto) — structurally long the narrative. Mirror image of the VC-doomer CoI in SK-2.
contradicts: a one-sidedly bearish "it's dead" framing — there is reinvestment and survivor consolidation — BUT the strongest "recovery" numbers fail the reliability bar.

## [SK-7] Live academic benchmarks show SOME architectures profit live — model-vs-architecture nuance
url: https://arxiv.org/abs/2510.11695 (Agent Market Arena) ; https://arxiv.org/html/2510.02209v2 (StockBench)
type: academic preprint / published: Oct 2025 / accessed:2026-06-14 / reliability:A
why: Bearish summary "AI can't trade" is too strong; the academic record is "mostly underperforms, but architecture matters and some live gains are real."
claims:
- C1 [fact, AMA]: Some agent/model pairs posted real LIVE gains (InvestorAgent+GPT-4.1 ~40.8% CR, 6.47 Sharpe on TSLA; HedgeFundAgent ~39.7% on ETH) — though none consistent across assets.
- C2 [finding]: "**Agent architecture was the dominant factor**... changing the LLM within a fixed framework produced only modest variation." → the right verdict is "**better risk-discipline/architecture can win; better raw LLM does not**," not "AI can't trade."
- C3 [honest bear]: StockBench — most LLMs still fail to beat buy-and-hold out-of-sample. The edge, where it exists, is fragile/regime-dependent and not yet a durable track record.
contradicts: blanket "no AI agent ever profits live." Supports: "no robust DURABLE edge yet."

## [SK-8] Numerai — proof AI CAN run real money durably (boundary, deflates "AI can't")
url: https://numer.ai/fund ; https://www.hedgeco.net/news/11/2025/numerai-raises-30-million-to-scale-its-ai-powered-hedge-fund.html
type: fund disclosure + trade press / published: 2025 / accessed:2026-06-14 / reliability:B-C
why: Multi-year live AI fund returns exist — important to prevent the report over-claiming "AI cannot run money."
claims:
- C1 [fact]: 2024 flagship equity fund net +25.45%; 2025 net +8% vs PivotalPath quant index +3%; AUM $60M→$550M; JPMorgan AM committed up to $500M capacity (Aug 2025).
- C2 [boundary, deflates conflation]: Equities (not crypto), crowd-sourced ML (not LLM agent), NMR token = incentive staking (not the asset traded). Validates "AI on markets can work"; does NOT validate "LLM crypto-trading agent."
contradicts: "AI can't beat the market." Bounds the claim to: crypto-LLM-AGENT trading specifically lacks the proof.

## [SK-9] Classic bots (Pionex/grid) — large real user bases + verifiable structural strategies (unfairly lumped in)
url: https://coincodecap.com/best-crypto-trading-bots ; https://www.altrady.com/blog/crypto-bots/are-ai-crypto-trading-bots-profitable-2026
type: tested reviews / published: 2026 / accessed:2026-06-14 / reliability:C (affiliate-leaning) / B-about-Pionex-scale
why: The bearish picture is about *LLM/agent-token* trading. Rule-based bots are a different, partly-working category that shouldn't inherit the verdict.
claims:
- C1 [fact]: Pionex 5M+ users, >$60B monthly volume; 3Commas/Pionex "among the most successful by deployed capital."
- C2 [finding, honest]: Tested grid bot +28.4%/mo on BTC sideways — BUT "prints in sideways, bleeds in trends"; "single biggest predictor of profitability is whether the strategy matches current market behavior"; set-and-forget loses over a full cycle. Bots are TOOLS with conditional edge, not autonomous money-printers.
- C3 [boundary]: These are deterministic/grid strategies, mostly NOT "AI." Conflating them with "AI agents" inflates the bull case; separating them clarifies that the *proven-utility* zone is rule-based automation, and the *unproven* zone is LLM-agent autonomy.
contradicts: "automated crypto trading has no real users" (false — Pionex scale is real). Confirms: edge is conditional, not autonomous-AI-driven.

## [SK-10] Survivorship cuts BOTH ways — bear-side cherry-picking check
url: https://cryptoslate.com/the-memecoin-hall-of-shame-10-tokens-that-defined-2025-wildest-trades/ ; https://www.spotedcrypto.com/crypto-ai-agents-2026-dominant-narrative-infrastructure/
type: trade press / published: 2025–2026 / accessed:2026-06-14 / reliability:C
why: The report rightly flags bull-side survivorship (celebrate GOAT/ai16z, hide Fartcoin). Symmetric discipline: bear-side survivorship also exists.
claims:
- C1 [interpretation]: Just as bulls cite only winners, a bearish read can cite only the dead memecoin cohort (Solana agent-tokens, 93% drawdown) and ignore surviving infra (Bittensor $2.4B, FET $474M, Virtuals $412M still top-40-ish, x402 rails, Giza usage) that consolidated rather than died.
- C2 [fact]: "Of 919 active projects remaining, survivors share verifiable on-chain usage" — i.e. a real flight-to-utility happened; the sector contracted AND concentrated, which is what maturing (not dying) sectors do.
contradicts: "the whole sector was just hype that's now ~dead." More accurate: hype cohort collapsed; a smaller utility/infra core persists.

---

## Synthesis of evidence strength (skeptic lens)
- WHERE THE BEAR CASE HOLDS (keep): no durable verifiable directional EDGE in LLM crypto-trading agents (SK-7, P4-3/5); Solana agent-token holders genuinely lost (~$191.7M, SK-1/P4-1); token price ≠ trading profit ≠ usage (SK-3 GIZA $2M mcap w/ real usage); x402 demand thin & half-gamed (SK-5 C2); "recovery" hype rests on promotional sources (SK-6).
- WHERE THE BEAR CASE IS OVERSTATED (correct): "only 3/10 autonomous" = small hand-picked sample, authors call it "first-generation," NOT a sector census (SK-1 C2/C4); the $191.7M is the Solana memecoin cohort, not all AI-trading (SK-1 C3); landmark study's lead author is a Pantera VC — not disinterested academia (SK-2); some live academic gains + architecture-matters finding exist (SK-7); AI CAN run real money (Numerai, SK-8); real automated on-chain profit exists (HLP, SK-4); real autonomous agent usage exists (Giza ARMA, SK-4/SK-3); rule-based bots have real scale (Pionex, SK-9).
- CoI SYMMETRY: bullish "maturation/95%-of-hedge-funds" = exchange/promotional sources (SK-6); bearish landmark study = VC author (SK-2); project self-reported revenue/usage = D (Virtuals, Giza APR). Weight on-chain-verifiable + independent (DefiLlama, Chainalysis, arXiv data) over both.
