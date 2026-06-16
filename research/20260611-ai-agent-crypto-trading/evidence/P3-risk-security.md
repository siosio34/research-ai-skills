# Evidence — P3 risk-security

## [P3-1] AI Agents in Cryptoland: Practical Attacks and No Silver Bullet (Princeton)
- url: https://arxiv.org/html/2503.16248v1
- type: paper
- published: 2025-03 (arXiv 2503.16248; Patlan, Sheng, Hebbar, Mittal, Viswanath)
- accessed: 2026-06-11
- reliability: A
- why-this-tier: peer-style academic security research, demonstrated mainnet transactions, primary source
- claims:
  - C1: Three attack classes against ElizaOS demonstrated — indirect prompt injection (via X replies), direct prompt injection, and a novel "memory injection" that poisons stored conversation history. Indirect injection triggered an unauthorized mainnet ETH transfer to attacker address. (DEMONSTRATED IN LAB / on mainnet by researchers)
  - C2: Prompt-based defenses fail. Verbatim: "prompt-based defenses are insufficient, as malicious inputs can corrupt an agent's stored context"
  - C3: Memory injection propagates cross-platform — a fake history injected via Discord propagates to all platforms sharing the same memory DB. Verbatim: "a single successful manipulation by a malicious actor can compromise the integrity of the entire system"
  - C4: ElizaOS-built bots collectively manage "over $25M in assets"
  - C5: XML-tag defensive prompting (marking untrusted data) failed against memory injection; agent treated malicious requests as consistent with established patterns.
  - C6: Authors argue technical prompt defenses insufficient; propose "fiducially responsible language models" + whitelisting approved addresses + out-of-band confirmation.
- notes: strongest single risk source; distinguishes lab demonstration from theory.

## [P3-2] AIXBT AI agent dashboard hack — 55.5 ETH stolen (Incident 1003)
- url: https://incidentdatabase.ai/cite/1003/
- type: data (AI Incident Database) / corroborated by Decrypt, The Block, crypto.news
- published: 2025-03 (incident date 2025-03-18)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: incident database aggregator + multiple major-outlet corroboration; primary forensic details limited
- claims:
  - C1: EXPLOITED IN WILD. Verbatim: "The attacker is reported to have infiltrated the secure dashboard of the AIXBT autonomous system at 2:00 AM UTC on March 18, 2025, and allegedly queued two fraudulent prompts that instructed the AI agent to transfer funds from its simulacrum wallet."
  - C2: Loss 55.5 ETH (~$106,200); AIXBT token fell ~16-20% on news.
  - C3: Attack vector was unauthorized dashboard access (queued malicious prompts), not a core model failure per the team; team rotated keys, migrated servers, reported address to exchanges.
- notes: Real-world example of prompt-injection-style abuse via a control surface; corroborated by Decrypt (decrypt.co/310510) and The Block.

## [P3-3] CFTC Customer Advisory — AI Won't Turn Trading Bots into Money Machines
- url: https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/AITradingBots.html
- type: docs (regulator advisory)
- published: undated page; references cases 2019-2023
- accessed: 2026-06-11
- reliability: A
- why-this-tier: primary regulator advisory
- claims:
  - C1: Verbatim: "AI technology can't predict the future or sudden market changes."
  - C2: Red flags: guaranteed high returns (10%+ monthly / 100% annual), claimed 100% win rates, "no trading experience required," social-media influencer promotion, recently registered websites, fake demo-account balances.
  - C3: Mirror Trading International (Cornelius Johannes Steynberg) — over $1.7B in bitcoin from ~23,000 victims over three years; promised 10% monthly via proprietary bot, used fake MetaTrader demo accounts. CFTC PRs 8549-22, 8696-23.
- notes: anchor for scam red-flag list and largest documented bot-fraud figure.

## [P3-4] SEC Press Release 2025-144 — fake crypto platforms + AI investment clubs, $14M
- url: https://www.sec.gov/newsroom/press-releases/2025-144-sec-charges-three-purported-crypto-asset-trading-platforms-four-investment-clubs-scheme-targeted
- type: news (regulator filing) — corroborated via Yahoo/Finance reprint (fetch of SEC page 403'd)
- published: 2025
- accessed: 2026-06-11
- reliability: A (regulator action; accessed via reprint at finance.yahoo.com/news/sec-charges-fake-crypto-platforms-120656665.html)
- why-this-tier: SEC enforcement action; reprint corroborated
- claims:
  - C1: SEC charged Morocoin Tech, Berge Blockchain, Cirkor Inc., and investment clubs (AI Wealth Inc., Lane Wealth Inc., AI Investment Education Foundation, Zenith Asset Tech) over a scheme defrauding retail investors of >$14M.
  - C2: Scheme ran Jan 2024–Jan 2025; fraudsters posed as professionals on WhatsApp and "promoted fabricated AI-generated investment tips to establish credibility" before directing victims to fake platforms.
  - C3: SEC Cyber/Emerging Tech Unit chief Laura D'Allaird: case shows "how fraudsters are using AI-related claims and crypto narratives to target retail investors."
- notes: 2025 enforcement; "AI-washing" pattern.

## [P3-5] SEC v. Nathan Fuller / Privvy Investments — $12.3M AI trading bot fraud (Texas)
- url: https://tradersunion.com/news/cryptocurrency-news/show/2181324-sec-charges-crypto-ai-fraud-texas/
- type: news
- published: 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: trade-press reporting on an SEC action; primary SEC complaint not directly fetched
- claims:
  - C1: SEC charged Nathan Fuller (Cypress, TX) running Privvy Investments / "Gateway Digital Investments," Oct 2022–mid-2024, promising 40-50% returns in 30-45 days, some "guaranteed" >100% in 21 days.
  - C2: Part of intensified SEC crackdown on AI-branded crypto fraud; related complaints cited $14M and $16M.
- notes: corroborates AI-bot scam enforcement wave in 2025.

## [P3-6] 3Commas API key leak — $14.8M+ confirmed losses
- url: https://3commas.io/blog/api-security-incident-faq (vendor) + ZachXBT figures via Blockworks/Medium
- type: vendor + news
- published: 2022-12 (incident); checklist updated 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor incident FAQ (self-interested) + independent on-chain analyst (ZachXBT) corroboration
- claims:
  - C1: API keys + secrets tied to Binance/KuCoin accounts of 3Commas users leaked online (Dec 2022); 3Commas co-founder confirmed leaked data authentic.
  - C2: ZachXBT confirmed 44 instances, combined losses $14.8M (stated as floor; real number higher).
  - C3: OKX stopped ≥2 abnormal-API-usage cases (Nov); KuCoin disabled trading authority on leaked keys; both urged key regeneration + IP whitelisting.
- notes: EXPLOITED IN WILD; pre-window (2022) but the canonical bot API-key compromise — tag stale, illustrates key-leakage pattern.

## [P3-7] 3Commas 2025 API Key Security Checklist (mitigations)
- url: https://3commas.io/blog/security-checklist-3commas-api
- type: vendor docs
- published: 2023-01-02, updated 2025
- accessed: 2026-06-11
- reliability: B
- why-this-tier: vendor best-practice doc; practices are industry-standard and independently sound
- claims:
  - C1: IP whitelist — "restrict the API key to certain IP addresses, thereby blocking any trading activity outside 3Commas."
  - C2: Quarterly key rotation, especially after switching strategies.
  - C3: Limit API permissions by role (analytics role doesn't need trade execution); withdraw permission should stay disabled.
  - C4: Unique key per service/tool to reduce attack surface; revoke unused keys; delete keys from exchange when discontinuing service.
  - C5: Alerts for unauthorized pair access / trades outside normal parameters as early compromise warning.
- notes: core mitigation checklist for key scoping.

## [P3-8] Korea — "AI 자동매매 원금보장" 230억 사기 (수원지검 안산지청)
- url: https://www.seoul.co.kr/news/society/accident/2025/07/22/20250722500084
- type: news
- published: 2025-07-22
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major Korean outlet reporting on a prosecution
- claims:
  - C1: Prosecutors indicted a ring (총책 A, 59; 5 detained, 4 non-detained) for defrauding 280 victims of 23 billion KRW (~$17M), Dec 2022–Jan 2024, via shell company "파파코" (Papaco).
  - C2: Fraud pitch: "AI 학습기법으로 미국 ETF에 투자, 자동매매로 원금 손실이 없다" (AI-learning auto-trading with no principal loss); used a fake app showing fabricated profits and influencer blogs/YouTube.
  - C3: 7.4억 KRW criminal proceeds subject to forfeiture; 3 earlier-indicted defendants got 8-12 years at first instance.
- notes: domestic AI-auto-trading guaranteed-return scam; "원금보장" + "AI 자동매매" red flags.

## [P3-9] Korea — 코인·비상장주식 투자리딩방 245억 사기 118명 검거 (부산경찰청)
- url: https://www.seoul.co.kr/news/society/2025/11/19/20251119500175
- type: news
- published: 2025-11-19
- accessed: 2026-06-11
- reliability: B
- why-this-tier: major Korean outlet on police bust
- claims:
  - C1: Busan police arrested 118, detained 28 (criminal-org + 특정경제범죄가중처벌법). 284 victims, 24.5 billion KRW, Oct 2023–Apr 2025.
  - C2: Org split into 총책/조직관리팀/콜센터/자금세탁책/유인책/통장모집책; laundered via cash, checks, Tether (USDT). Pitch: "원금과 고수익 보장" (guaranteed principal + high returns).
- notes: reading-room (리딩방) crypto scam structure; not strictly AI-branded but the dominant domestic pattern.

## [P3-10] Korea FSS consumer alert — SNS 불법 해외주식 리딩방 (초국경형)
- url: https://www.asiae.co.kr/article/2025102910294506596
- type: news (reporting FSS 소비자경보 '주의')
- published: 2025-10-29
- accessed: 2026-06-11
- reliability: B
- why-this-tier: reporting on regulator (금감원) advisory
- claims:
  - C1: FSS issued "주의" consumer alert (2025-10-29) on illegal SNS stock-tip rooms luring via Threads/Instagram into private chats.
  - C2: Tactic: 1-4 small "wins" first to build trust, then tiered "엘리트/골드/다이아몬드" education classes pushing large deposits; pump-then-dump (M사 share 4.3→20.5 USD then -85% to ~3 in a day).
- notes: regulator-documented red-flag pattern (small early wins to build trust).

## [P3-11] MEV sandwich attacks — scale and a $215K loss (2025)
- url: https://cryptobriefing.com/newsbriefs/?id=165835 + https://arxiv.org/html/2508.04003v1 (Ethereum MEV reordering)
- type: news + paper
- published: 2025 (incident Mar 2025; arXiv 2508.04003 Aug 2025)
- accessed: 2026-06-11
- reliability: B (news) / A (arXiv data)
- why-this-tier: market-data study + reported incident
- claims:
  - C1: >95,000 sandwich attacks on Ethereum Nov 2024–Oct 2025, ~$60M/yr trader losses; monthly extraction peaked ~$10M late 2024, fell to ~$2.5M by Oct 2025.
  - C2: Mar 2025 a single trader lost >$215,000 swapping USDC→USDT on Uniswap v3; MEV bot drained pool liquidity in <8s. ~38% of 2025 ETH sandwiches targeted stablecoin pools.
  - C3: Solana sandwich bots extracted $370M-$500M over 16 months ending May 2025.
- notes: onchain execution risk for DeFi agents; mitigations = private mempools, tight dynamic slippage.

## [P3-12] Backtest overfitting + fees/slippage erase returns
- url: https://paybis.com/blog/how-to-backtest-crypto-bot/ + https://blofin.com/en/academy/education/automation-risk-in-crypto-bot
- type: blog (vendor/educational)
- published: 2025-2026
- accessed: 2026-06-11
- reliability: C
- why-this-tier: educational blogs; illustrative numbers not independently audited
- claims:
  - C1: Example — a scalping strategy showing 180% annual backtest return became a 12% loss once Binance 0.1% per-side spot fee was added ("fees reversed it entirely").
  - C2: Slippage typically 0.05%-0.30%, worse in stress; claimed 73% of automated crypto traders lose money in first six months, usually execution mismatch not signal flaws.
  - C3: Overfitting heuristic: if Sharpe drops >40% or max drawdown doubles out-of-sample, model is overfitted.
- notes: numbers are illustrative/vendor-sourced — treat as directional, mark uncertain.

## [P3-13] Freqtrade dry-run + Hummingbot kill switch (mitigations, primary docs)
- url: https://www.freqtrade.io/en/stable/configuration/ + https://hummingbot.org/client/global-configs/kill-switch/
- type: docs (official project)
- published: current (2026)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: primary tool docs for their own features
- claims:
  - C1: Freqtrade dry_run=true simulates orders (paper trading) — signals tracked but no exchange orders; safe testing before live.
  - C2: Freqtrade opens one position per pair at a time; refuses entries without enough stake to place stoploss (default 5% reserve); Telegram /stopentry + /forceexit all = manual kill/human control.
  - C3: Hummingbot kill switch stops the bot at a configured profitability/loss threshold.
- notes: concrete documented mitigations: paper trading, position limits, kill switch, human-in-the-loop.

## [P3-14] LLM agent hallucination / non-determinism risk in finance
- url: https://arxiv.org/html/2509.18970v1 (LLM-agent hallucination survey) + https://arxiv.org/html/2605.19337v1 (Agentic Trading review)
- type: paper
- published: 2025-09 / 2026-05
- accessed: 2026-06-11
- reliability: A
- why-this-tier: academic surveys
- claims:
  - C1: LLMs are non-deterministic — same input can yield different outputs; fabricated but plausible prices/trends can occur without grounding data ("without current market data, an LLM might generate a plausible-sounding but entirely fabricated price or trend").
  - C2: Agentic-trading review (2605.19337): of 77 LLM-trading-agent studies, only 19 met minimal empirical standards, 2 reported reproducible protocols, only 1 documented transaction costs, none achieved full reproducibility — evaluation/execution-semantics gaps can mask agent failures.
  - C3: Treating agent state as LLM "memory" (subject to forgetting/hallucination) is a critical vulnerability; better as structured tool-exposed store.
- notes: grounds the hallucination/non-determinism technical-risk claim; also a reproducibility caution (contradicts vendor performance hype — flag for SKEPTIC/P2).
