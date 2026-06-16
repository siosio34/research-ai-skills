# P2 — 성과 근거 (Performance Evidence) Ledger
KQ3: LLM/에이전트 트레이딩이 실제 수익을 낸다는 신뢰할 수 있는 근거가 있는가?
accessed: 2026-06-13 KST. Recency: 2025-01 onward prioritized.

---

## [P2-1] Alpha Arena Season 1 (nof1.ai) — 실거래 LLM 트레이딩 대회 결과
- url: https://www.iweaver.ai/blog/alpha-arena-ai-trading-season-1-results/ / type: experiment writeup (secondary, aggregating nof1 data) / published: 2025-11 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 실제 자금·실거래 결과를 집계하나 1차 출처(nof1)가 아닌 2차 매체. 수치는 여러 매체 교차 일치.
- claims:
  - C1 [fact]: 6개 LLM이 각 $10,000 실자금으로 Hyperliquid 암호화폐 무기한선물(perp)을 17일간(2025-10-18~11-04) 동일 프롬프트·데이터로 거래. (verbatim: "Starting Capital: $10,000 per model; Duration: October 18 – November 4, 2025 (17 days); Cryptocurrency perpetual contract trades on the decentralized exchange Hyperliquid")
  - C2 [fact]: 최종 수익률 — Qwen3 MAX +22.3%, DeepSeek V3.1 +4.89%, Claude Sonnet 4.5 −30.81%, Grok 4 −45.3%, Gemini 2.5 Pro −56.71%, GPT-5 −62.66%. (verbatim: "Qwen 3 MAX: +22.3% ... GPT-5: -62.66%")
  - C3 [fact]: 6개 중 4개가 손실 마감(2개만 수익). 거래 횟수는 모델당 38~238회로 적음(Qwen ~43 trades, win rate ~30.2%). (verbatim: "Qwen 3 MAX: +22.3% (~43 trades; win rate ~30.2%)")
- contradicts: — / notes: 수수료/슬리피지는 실거래이므로 자동 반영됨(가산점). 그러나 표본 17일·수십 거래로 통계적 유의성 없음 → [P2-2],[P2-3]과 연결. 레버리지 사용(perp)으로 변동성 증폭.

## [P2-2] Protos — "LLM 암호화폐 트레이딩 대회, LLM이 암호화폐 거래 못한다는 결론" (비판)
- url: https://protos.com/llm-crypto-trading-contest-finds-llms-cant-trade-crypto/ / type: methodology critique / published: 2025-11 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 회의적 시각의 언론 분석. nof1 조직자 인용 포함.
- claims:
  - C1 [fact]: 조직자 스스로 초기 PnL이 거래비용에 지배됐다고 인정 — 에이전트가 과도거래하고 작은 이익을 수수료가 잠식. (verbatim: "PnL (profit and loss) was dominated by trading costs in early runs as agents over-traded and took quick, tiny gains that fees erased")
  - C2 [fact]: 수수료 부담 — Qwen3 MAX $1,654, Gemini $1,331(시작자본의 ~13%) 지불. (verbatim: "QWEN3 MAX paid $1,654 in fees (highest); Gemini paid $1,331 in fees")
  - C3 [fact]: 전체 승률 25~30%에 불과. (verbatim: "Overall win rate: 25-30% across all models")
- contradicts: P2-1의 "수익 났다" 서사를 비용·승률 관점에서 약화 / notes: 수익 모델조차 수수료가 총수익에 근접 → 비용 반영 시 엣지 미미.

## [P2-3] Alpha Arena 회의론 — "performance art", 운/분산 (nof1 자체 인정 포함)
- url: https://medium.com/@denoiser/nof1s-alpha-arena-the-first-ai-research-lab-focused-on-financial-markets-e376e228003f (+ datawallet.com 교차) / type: critique + organizer admission / published: 2025-11 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 핵심 회의론(표본·분산) + nof1 본인의 caveat 인용. 단일 블로그라 B.
- claims:
  - C1 [opinion]: 단기 암호화폐 시장은 비정상(non-stationary)·카오스계로 랜덤이 신호를 압도 → 몇 주간 6개 모델 실행은 분산을 측정할 뿐. (verbatim: "running six AI models through a few weeks of crypto trading measures little more than variance")
  - C2 [fact]: nof1 스스로 초기 성과가 운일 수 있다고 경고. (verbatim: "early results 'may be the result of luck'")
  - C3 [fact]: nof1이 run-to-run 순위·상관 변동을 관찰, 안정적 결론 기준 미달로 추가 검증 중. 시즌1은 향후 더 엄격한 통계·통제 도입 예정. (verbatim: "run-to-run variation in both rankings and inter-model correlations ... more rigorous follow-ups to meet their bar for stable conclusions")
- contradicts: P2-1의 순위를 "스킬 증거"로 보는 해석 / notes: "다음 주 재실행하면 리더보드가 뒤집힐 수 있다"는 표본편향. 시즌1.5(12월, Mystery Model +12.11%/2주)도 동일 한계.

## [P2-4] StockBench (arXiv 2510.02209) — 오염 없는 실시장 LLM 주식 트레이딩 벤치마크
- url: https://arxiv.org/abs/2510.02209 (html v2) / type: academic benchmark / published: 2025-10 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 데이터 오염 통제(학습 cutoff 이후 데이터), 14개 모델, 명시적 메트릭. 동료심사 전 arXiv지만 방법론 견고.
- claims:
  - C1 [fact]: 2025-03-03~06-30(82 거래일), GPT-5·Claude-4-Sonnet·O3·Qwen3·DeepSeek·Kimi-K2 등 14개 모델 평가. (verbatim: "March 3 to June 30, 2025 (four months, 82 trading days)")
  - C2 [fact]: 10개 모델이 buy-and-hold(수익 0.4%, MDD −15.2%, Sortino 0.0155) 상회, 4개(GPT-5·DeepSeek-V3·Qwen3-Coder·GPT-OSS-20B) 미달. 최고 Kimi-K2 1.9% 수익·MDD −11.8%. (verbatim: "Most tested models outperform the passive buy-and-hold baseline, which achieves a modest 0.4% return with a −15.2% drawdown")
  - C3 [fact]: 거래비용·슬리피지·유동성 제약 미반영. (verbatim: "does not model 'trading costs, slippage, or liquidity limits'")
  - C4 [fact]: 추론(reasoning) 모델이 더 나은 성과를 보장하지 않음. (verbatim: "Reasoning model does not guarantee better performance")
- contradicts: — / notes: ★중요 caveat — 베이스라인 수익 0.4%(거의 횡보장)이라 "초과"의 절대 크기 미미(최고 1.9%). 비용 반영 시 엣지 소멸 가능. 정적 QA 성과 ≠ 트레이딩 성과.

## [P2-5] TradingAgents (arXiv 2412.20138) — 멀티에이전트 LLM 트레이딩 프레임워크
- url: https://arxiv.org/abs/2412.20138 (via beginnersinai.org 분석) / type: academic + secondary analysis / published: 2024-12 (v7 2025-06) / accessed: 2026-06-13 / reliability: B
- why-this-tier: 인용 많은 프레임워크 논문이나 백테스트 창이 짧고(3개월) 비용 미반영 의심. 2차 분석으로 수치 보강.
- claims:
  - C1 [fact]: 2024-01-01~03-29(3개월), AAPL/GOOGL/AMZN/NVDA/MSFT/META 대상 백테스트. 누적수익 AAPL 26.62%·GOOGL 24.36%·AMZN 23.21%, Sharpe AAPL 8.21·GOOGL 6.39·AMZN 5.60, MDD 0.91~2.11%. (verbatim: "Cumulative Return AAPL 26.62% ... Sharpe Ratio AAPL 8.21 ... Max Drawdown 0.91%")
  - C2 [fact]: Buy&Hold·MACD·KDJ&RSI·ZMR·SMA 5개 룰베이스 베이스라인 상회. (verbatim: "Five rule-based strategies: Buy & Hold, MACD, KDJ&RSI, ZMR, and SMA")
  - C3 [opinion]: Sharpe 5.6~8.21은 전문 운용 기준(2~3이 우수) 훌쩍 상회 → 일반화 엣지보다 조용한 테스트 구간 반영일 가능성. 저자도 풀백 거의 없던 구간 탓이라 인정. (verbatim: "the exceptionally high SR resulted from the phenomenon that there were few pullbacks ... much more likely to reflect a quiet test window than a generalizable edge")
- contradicts: P2-6(장기 평가 시 엣지 소멸) / notes: 3개월·소수 우량주·비용 미반영 → 과최적화/체리피킹 의심. 공식 repo도 "백테스트 결과가 발표 수치와 일치 보장 안 됨" 명시.

## [P2-6] "LLM 투자전략이 장기적으로 시장을 이기는가?" (arXiv 2505.07078) — 장기·대규모 재평가
- url: https://arxiv.org/html/2505.07078v5 / type: academic critique/meta-evaluation / published: 2025-05 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 20년·100+종목 장기 평가로 기존 LLM 트레이딩 연구의 과장을 체계적으로 반증. 가장 강한 회의 근거.
- claims:
  - C1 [fact]: 넓고 긴 평가에서 LLM 우위가 사라지며, 다수 결론이 선택적·취약한 설정에 기인. (verbatim: "LLM advantages reported in recent studies often vanish under broader and longer evaluations, indicating that many conclusions are driven by selective or fragile setups")
  - C2 [fact]: 20년·100+종목에서 Buy-and-Hold가 LLM을 일관되게 동률 이상. 6개월→20년 확장 시 우위 소멸. (verbatim: "traditional strategies like Buy-and-Hold consistently matched or exceeded LLM performance")
  - C3 [fact]: 기존 연구 결함 — 생존편향(상장폐지 누락→연 0.1~0.9% 과대), <1년 짧은 창·<10종목, 체리픽(TSLA·AMZN), 수수료 누락. FinMem은 과도거래로 FinAgent 대비 5~9배 수수료. (verbatim: "FinMem's trading generated fees 'five to nine times higher' than FinAgent, destroying value through overtrading")
- contradicts: P2-4·P2-5의 단기 초과수익 주장 / notes: ★KQ3의 핵심 반론 — 비용·기간·종목 통제 시 LLM 엣지 미입증.

## [P2-7] StockBench 외 — 메모리·데이터누수 통제 벤치마크 ("time travel" 문제)
- url: https://arxiv.org/html/2505.11065v2 (DeepFund) + arxiv 2605.28359 (Memory-Controlled) / type: academic / published: 2025 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 백테스트 데이터누수("시간여행")를 정면으로 다룸. LLM 트레이딩 성과 평가의 구조적 함정 규명.
- claims:
  - C1 [fact]: 역사적 백테스트는 LLM이 학습 코퍼스의 미래정보를 "시간여행"으로 활용해 정보누수·과대낙관 추정 유발. (verbatim: "leveraging future information embedded in their training corpora, thus resulting in possible information leakage and overly optimistic performance estimates")
  - C2 [fact]: 누수 통제해도 누적수익은 종목선택 스킬의 노이즈 프록시 — 시장 베타·스타일 노출·유리한 레짐 반영일 수 있음. (verbatim: "positive performance may simply reflect market beta, persistent style exposure, or a favorable regime")
  - C3 [fact]: DeepFund는 각 모델 pretraining cutoff 이후 데이터만 사용해 누수 차단. (verbatim: "data published after each model's pretraining cutoff ... to ensure fair and leakage-free evaluations")
- contradicts: cutoff 이전 데이터로 한 모든 백테스트(P2-5 포함)의 신뢰성 / notes: 2024-01~03 백테스트(P2-5)는 다수 frontier 모델 cutoff 이내 → 누수 위험.

## [P2-8] FinRL — 암호화폐 DRL(비-LLM) 벤치마크, 비용 반영 백테스트
- url: https://arxiv.org/pdf/2111.09395 (+ FinAI Contest 2025: open-finance-lab.github.io) / type: academic framework / published: 2021 (contests 2023-2025) / accessed: 2026-06-13 / reliability: B
- why-this-tier: LLM 아닌 DRL이나 KQ3 대조군. 비용 반영 백테스트 명시. 단 단일 1개월 구간.
- claims:
  - C1 [fact]: 거래비용 반영, 상위10 암호화폐, 2021-10-01~10-30 백테스트에서 PPO 누적수익 103% vs 동일가중 99% vs BTC buy&hold 93%. (verbatim: "with transaction costs (from 2021/10/01 to 2021/10/30), the portfolio with the PPO algorithm ... achieved the highest cumulative return of 103%, compared to ... BTC buy-and-hold strategy with 93%")
  - C2 [fact]: FinAI Contest 2025는 FinRL-DeepSeek로 LLM 신호를 DRL에 통합하는 암호화폐 태스크 운영(230+ 참가, 100+ 기관). (verbatim: "FinRL-DeepSeek for Crypto Trading where participants ... integrating LLM-generated signals")
- contradicts: — / notes: 단일 1개월(2021 강세장 끝물)·BTC 대비 +10%p로 표본 협소. 비용 반영은 가산점이나 일반화 한계.
