# Evidence — SKEPTIC pass (accessed 2026-06-11)

## [SK-1] FINSABER — ACM SIGKDD 2026 proceedings entry (peer review check)
- url: https://dl.acm.org/doi/10.1145/3770854.3785702 (also https://arxiv.org/abs/2505.07078, https://waylonli.com/publication/finsaber/)
- type: paper
- published: 2026 (KDD '26 proceedings V.1; arXiv v1 2025-05)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: published in peer-reviewed ACM SIGKDD conference proceedings; verifiable DOI
- claims:
  - C1: Peer-review status CONFIRMED — paper appears in "Proceedings of the 32nd ACM SIGKDD Conference on Knowledge Discovery and Data Mining V.1" with DOI.
  - C2: No published rebuttal or contradicting replication found in searches as of 2026-06-11 (alphaXiv/Moonlight reviews are summaries, not critiques).
  - C3: SCOPE LIMIT — evaluation universe is US equities (2004–2024, 63–100+ symbols incl. delistings). The paper does not test crypto markets; extending its verdict to crypto trading is an inference, not a finding.
  - C4: COI note — authors evaluate prior work (FinMem/FinAgent, others' frameworks) inside their own benchmark (FINSABER); benchmark-author bias possible, but the result is negative (less marketable), reducing hype incentive.
- notes: strengthens P2-8 as evidence class, but report must say "equities backtests" not "trading" generically.

## [SK-2] WEEX Wiki — "Chinese AI Models Dominate Crypto Trading Contest in 2026" (DeepSeek +126%)
- url: https://www.weex.com/wiki/article/alpha-arena-leaderboard-chinese-ai-models-dominate-crypto-trading-contest-in-2026-43693
- type: vendor
- published: undated (claims data "as of 2026-01-21, via CoinMarketCap")
- accessed: 2026-06-11
- reliability: D
- why-this-tier: exchange content-marketing page, undated, numbers match no primary or dated independent source; WEEX simultaneously promotes its own "Alpha Awakening: WEEX AI Trading Hackathon" ($1.88M prize pool) — direct commercial interest in "AI trading works" narrative
- claims:
  - C1: Asserts a leaderboard of DeepSeek $10,000→$22,900 (+126%), Qwen3 Max +108%, GPT-5 −60%, Gemini −60% "in 2026".
  - C2: These figures match no verified Alpha Arena season: S1 final winner was Qwen +22.3% [P2-1]; DeepSeek's verified S1 peak was +48% on 2025-10-31 [P2-2]. +126% appears in no dated primary coverage.
- contradicts: P2-1 C1 (S1 finals), P2-2 (DeepSeek path)
- notes: exemplar of 2026 exchange/AI-content-farm pollution recycling and inflating Alpha Arena numbers. BingX ("How DeepSeek Beat GPT-5… And How You Can Use It") same pattern.

## [SK-3] Yahoo Finance / South China Morning Post — mid-Season-1 snapshot (2025-10-21)
- url: https://finance.yahoo.com/news/deepseek-outperforms-ai-rivals-real-093000567.html
- type: news
- published: 2025-10-21
- accessed: 2026-06-11
- reliability: B
- why-this-tier: dated major-outlet report of nof1 leaderboard at a point in time
- claims:
  - C1: As of 2025-10-21 (day 3 of S1), DeepSeek V3.1 led at +10.11%, GPT-5 worst at −39.73%.
  - C2: Confirms that "DeepSeek dominates" headlines trace to early-S1 snapshots — mid-run leads, not final results.
- notes: used to date-stamp the origin of recycled 2026 claims (SK-2).

## [SK-4] Bitcoin.com News — Season 1 day-8 snapshot (2025-10-26)
- url: https://news.bitcoin.com/alpha-arena-ai-trading-experiment-sees-china-outperform-western-models-so-far/
- type: news
- published: 2025-10-26
- accessed: 2026-06-11
- reliability: B
- why-this-tier: dated crypto-press report of leaderboard state
- claims:
  - C1: Day 8: Qwen3 Max at $17,496 (+75%); GPT-5 down >$7,000; all Western models negative.
  - C2: Qwen finished S1 at +22.3% [P2-1] — i.e., the leader gave back ~2/3 of its peak gain in the final week. Mid-contest leaderboards are noise.
- notes: supports "path instability" point (P2-2).

## [SK-5] nof1.ai direct access attempts — Season 2 primary verification FAILED
- url: https://nof1.ai/ ; https://nof1.ai/leaderboard
- type: data (access log)
- published: n/a
- accessed: 2026-06-11 (multiple attempts: WebFetch 429, curl returns Vercel Security Checkpoint bot-wall)
- reliability: n/a (negative result)
- claims:
  - C1: As of 2026-06-11, nof1.ai is unreachable to non-JS clients (Vercel checkpoint); Season 2 final results could not be verified from the primary source.
  - C2: No dated, credible secondary source reporting Season 2 FINAL results was found (searches across news/Polymarket/Manifold). Polymarket market found covers only the S1 (Nov 2025) contest. Third-party tracker alphaarena-live.com shows placeholder zeros.
  - C3: Phemex/CryptoRank report only that nof1 raised $15M (SUI Group, Karatage) to build Season 2 — plans, not results (= P2-5).
- notes: P2's open question stands; circulating "2026 leaderboard" articles (SK-2) must not be used as S2 results.

## [SK-6] Hummingbot — liquidity-mining economics (vendor) + community reality check
- url: https://hummingbot.org/liquidity-mining.pdf ; https://docs.hummingbot.io/faq/liquidity-mining/ ; https://finestel.com/blog/hummingbot-review/
- type: vendor + blog
- published: whitepaper 2019–2021 era (stale — verify); review 2026
- accessed: 2026-06-11
- reliability: B (existence of claims) / D (truth of return figures)
- why-this-tier: vendor simulations and self-reported user anecdotes; no audited user P&L exists
- claims:
  - C1: Vendor simulations claim liquidity-mining returns of 10–50%/yr, "10–20%+, multiples of lending/staking" — simulated, not realized-audited.
  - C2: Vendor reports users generated $2B+ trade volume and "reported running profitable strategies" — volume is verifiable-ish, profitability is self-reported.
  - C3: Third-party 2026 review of user feedback: "powerful but not easy money"; market making profitable "only after a steep learning curve and careful tuning"; arbitrage "harder than it looks — liquidity, fees, slippage often wipe out the edge."
  - C4: Note: the Hummingbot Miner rewards program (paid per-liquidity compensation) was a separate subsidized income stream — earnings under it ≠ market-making alpha.
- notes: market making CAN pay (it's a service fee/spread business, not directional alpha) but retail evidence is anecdotal; inventory risk in trends is the killer. No LLM involved.

## [SK-7] Funding-rate / basis arbitrage — realized economics at scale (Ethena, Securitize)
- url: https://eco.com/support/en/articles/15254002-ethena-usde-and-susde-2026-delta-neutral-yield ; https://eco.com/support/en/articles/14798653-susde-explained-ethena-s-yield-bearing-stablecoin ; https://aavescan.com/rates/ethena-susde
- type: docs/data (secondary aggregation of onchain-observable yields)
- published: 2026 (covering 2023–2026)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: yields are onchain-observable and widely tracked; eco.com is a secondary explainer (not Ethena itself); exact averages not independently audited by me
- claims:
  - C1: Ethena sUSDe (delta-neutral short-perp funding harvest, multi-$B scale): avg APY ~18–19% in 2024; ~4–15% in 2025; compressed to high single digits by Q2 2026.
  - C2: Funding averaged ~11% APY over the 2023–2025 cycle but ranged −6% (2022 bear) to +75% (early-2024 bull); Aug-2024 inversion compressed APY 19%→4% in 11 days; negative prints absorbed by reserve fund.
  - C3: Securitize reported a BTC basis trade earning 10.78% annualized (+4.25% collateral yield) — institutional execution-automation income, no predictive model.
  - C4: Key structure: this is a risk-premium harvest (negative-funding tail, exchange/counterparty risk) executed by deterministic automation — there is no LLM and no price-prediction alpha anywhere in the loop.
- notes: the strongest "yes, crypto bots make money" evidence — and it is execution automation, capacity-constrained and visibly compressing as capital crowds in.

## [SK-8] Choi, Lehar & Stauffer — "Bitcoin Microstructure and the Kimchi Premium" (SSRN)
- url: https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3189051
- type: paper
- published: 2018 (updated through 2020 data) — stale, verify; historical analysis
- accessed: 2026-06-11
- reliability: A
- why-this-tier: academic working paper with complete price data, widely cited
- claims:
  - C1: BTC averaged 4.73% more expensive in Korea than the US Jan 2016–Feb 2018 (2.27% avg over Jan 2016–Jan 2020) — a real, persistent, mechanically harvestable spread.
  - C2: Capital controls (외국환거래법상 송금 제한) and BTC network frictions are what kept the premium from being arbitraged away — i.e., the profit existed precisely because legal/operational frictions limited who could take it.
- notes: canonical "real money without alpha" historical case; premium has since compressed to low single digits and the FX-regulation risk falls on the arbitrageur (cross-ref P4 KQ5). No AI involved.

## [SK-9] Pionex spot-futures arbitrage bot — vendor APR claims vs independent tests
- url: https://www.pionex.com/blog/pionex-arbitrage-bot/ ; https://coincodecap.com/pionex-arbitrage-bot ; https://gainium.io/review/pionex
- type: vendor + blog
- published: 2021–2026 (rolling)
- accessed: 2026-06-11
- reliability: B (existence) / D (truth of APRs)
- claims:
  - C1: Pionex markets 15–50% APR on its spot-futures (funding-rate) arbitrage bot; APR figures are extrapolations of current funding ("if the funding rate remains at 0.05%… 27.375% APR"), not realized user returns.
  - C2: Independent small tests: one 150-day $1,000 test reported +30% on a BTC/USDT grid bot but noted gains came mostly from BTC appreciation (beta, not bot edge); a 10-day 3-bot test found wildly divergent results.
  - C3: Korean-language reviews of kimp/arb bots: "개인적으로 시도해본 결과 수익을 거두기 매우 힘들었고 수익률도 위험성에 비해 굉장히 적었다" (tried personally; very hard to profit, return tiny vs risk).
- contradicts: SK-7 only in degree — retail implementations of the same trade capture far less than protocol-scale operations
- notes: exchange-run bot products = fee businesses; APR marketing ≠ user P&L. No exchange publishes audited bot-user profitability (consistent with P2-17).

## [SK-10] 한국 개발자 커뮤니티 — 봇 장기 운용 실후기 (Clien/개드립)
- url: https://www.clien.net/service/board/cm_vcoin/16089574 (3년 후기) ; https://www.clien.net/service/board/cm_vcoin/14666194 (1년 반 후기) ; https://www.dogdrip.net/406105254 (1년 3개월 후기, 403 — 검색요약으로만 확인)
- type: forum
- published: ~2021–2024 (stale — verify); accessed 2026-06-11
- reliability: C
- why-this-tier: pseudonymous self-reports, no verifiable statements; but unfiltered (no product to sell) and consistent across posts
- claims:
  - C1: 3-year operator (developer, Java/ta4j, multi-strategy): abandoned first logic in bear market, rebuilt; survives but no headline profit claim; hardest-won lesson verbatim-paraphrase: 지인 자금을 받아 운용했다가 간섭→수동전환→수일 만에 큰 손실 — "남의 돈은 다시는 운용하지 않는다".
  - C2: 1.5-year operator: initial profits, then scaled order size with accumulated seed → losses on the larger base → ended near break-even; win rate ~34%.
  - C3: 1y3m operator (per search summary; original 403): early profit → liquidation → logic rewrites → multiple liquidations → eventually "적당한 수익" with cautious sizing.
  - C4: Modal pattern across posts: long-run ≈ break-even ± small, with survivorship caveat (losers post less); nobody reports audited returns; manual intervention needed in regime breaks (루나 사태 등).
- notes: fills the "국내 실운용 후기" gap all four perspectives missed; corroborates P2 base rates from the practitioner side.

## [SK-11] AIXBT post-incident response — vendor framing vs reported attack chain
- url: https://decrypt.co/310510/aixbt-ai-influencer-hacked-100k-ethereum ; https://www.theblock.co/post/346911/ai-crypto-bot-aixbt-lost-eth-hack-unauthorized-dashboard-access ; https://crypto.news/aixbt-agent-hacked-losing-55eth-aixbt-token-drops-2025/
- type: news
- published: 2025-03-19/20
- accessed: 2026-06-11
- reliability: B (incident reporting) / D (vendor self-assessment)
- claims:
  - C1: Remediation taken: access keys rotated, servers migrated, dashboard access paused, attacker address reported to CEXs. No independent security audit published since (none found to 2026-06-11).
  - C2: Founder framing: "isolated issue, not… our AI agent getting tricked, as safeguards are in place" — yet the same reporting describes the attacker queueing malicious X replies into the agent's autonomous response system, which tipped 55.5 ETH. The "not tricked" claim and the attack chain are in tension; the prompt channel WAS the exfiltration path.
  - C3: No retraction/rebuttal of the incident by any independent party; the event stands.
- contradicts: internal — vendor C2 framing vs its own incident description (and vs P3-2 C1/C2)
- notes: classic COI: token price (-16~20% on the news) gives the team incentive to minimize. Confirms P3.

## [SK-12] Prompt injection in 2026 — unsolved at ecosystem level (OWASP #1, OpenAI, Microsoft CVEs)
- url: https://www.microsoft.com/en-us/security/blog/2026/05/07/prompts-become-shells-rce-vulnerabilities-ai-agent-frameworks/ ; https://venturebeat.com/security/openai-admits-that-prompt-injection-is-here-to-stay ; https://www.securance.com/blog/prompt-injection-the-owasp-1-ai-threat-in-2026/
- type: vendor (Microsoft/OpenAI security) + news
- published: 2026-05-07 (MSFT); 2025-late/2026 (others)
- accessed: 2026-06-11
- reliability: A/B
- why-this-tier: Microsoft Security blog with CVE numbers (primary for the vulns); OWASP ranking widely corroborated
- claims:
  - C1: Microsoft (2026-05-07) disclosed prompt-injection→RCE chains in agent frameworks: CVE-2026-26030 (Semantic Kernel vector store, eval() injection) and CVE-2026-25592 (file-write via model-exposed tool), both patched; verbatim: "a single vulnerability in how they map AI model outputs to system tools carries systemic risk."
  - C2: Prompt injection is OWASP's #1 LLM/agentic threat in 2026; OpenAI publicly states it may never be fully "solved" for agentic browsing.
  - C3: ElizaOS specifically: Shaw Walters acknowledged the Princeton finding, argued keys sit behind auth-gated tools; partial mitigations shipped (v2 unified wallet abstraction), but no published fix addresses the memory-injection class, and secondary security coverage (2025–2026) still describes the persistent-memory agent security model as immature.
- notes: stress-test verdict for P3-1: CONFIRMED and strengthened — the vulnerability class got bigger (RCE), not smaller, between 2025-03 and 2026-06.

## [SK-13] Hedge funds / institutions — LLMs for research, not autonomous execution
- url: https://www.alpha-sense.com/blog/trends/generative-ai-in-hedge-funds/ ; https://resonanzcapital.com/insights/ai-use-by-hedge-funds-made-tangible-from-lego-bots-to-alpha-assistants ; https://www.captide.ai/insights/agentic-ai-for-hedge-funds
- type: vendor/blog (industry)
- published: 2025–2026
- accessed: 2026-06-11
- reliability: B (usage-pattern existence) / D (performance numbers)
- claims:
  - C1: Documented institutional pattern: LLM agents parse filings/transcripts/alt-data, generate hypotheses and research summaries — judgment support and pipeline automation; autonomous LLM order execution is NOT the described production pattern.
  - C2: "Funds using genAI achieve 3–5% higher annualized returns" (Digiqt/vendor) — methodology unpublished, vendor-promoted; treat as marketing (D).
  - C3: Even promoters of TradingAgents-style frameworks classify them as research/benchmarking tools, "not production-ready for real capital."
- notes: converges with P1 architecture finding and SK-7 distinction: the professionalized use of LLMs in trading is research/execution-support, not delegated discretion.

## [SK-14] Copy-trading profitability disclosures — absent or survivorship-selected
- url: https://www.wallstreetzen.com/blog/etoro-copy-trading-review/ ; https://www.bitget.com/academy/copy-trading-guide
- type: blog/vendor
- published: 2025–2026
- accessed: 2026-06-11
- reliability: C/D
- claims:
  - C1: No exchange (Bitget, eToro, etc.) publishes audited follower-level profitability statistics for copy trading; available figures (e.g., "eToro's 50 most-copied traders averaged +30.4% in 2021") are survivorship-selected leader stats, not follower outcomes.
  - C2: eToro's own regulatory CFD disclosure regime (74–89% of retail accounts lose, cf. P2-16) coexists with the marketing stats — followers face the same base rates.
- notes: closes the "exchange copy-trading stats" gap: the absence of audited data is the finding, mirroring P2-17.
