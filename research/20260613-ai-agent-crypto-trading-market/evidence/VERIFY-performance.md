# VERIFY-performance.md — REFUTATION ATTEMPT (V2)
Target CLAIM (skeptical): "비용·기간·표본을 통제하면 LLM/에이전트 트레이딩이 buy-and-hold를 안정적으로 이긴다는 신뢰할 수 있는 독립 근거는 없다. Alpha Arena에서 6개 중 4개 손실, 조직자도 운일 수 있다고 인정. 장기(20년) 재평가 논문에서 LLM 우위가 소멸한다."

VERIFIER mandate: find the STRONGEST evidence AGAINST the skeptic (i.e. credible, cost-controlled, independent evidence that LLM/agent trading reliably beats baselines). Default to skepticism.
accessed: 2026-06-13 KST.

---

## [V2-1] Agent Market Arena / "When Agents Trade" (arXiv 2510.11695) — STRONGEST PRO-SIDE candidate
- url: https://arxiv.org/abs/2510.11695 (+ moonlight review https://www.themoonlight.io/en/review/when-agents-trade-live-multi-market-trading-benchmark-for-llm-agents) / type: academic live benchmark (arXiv preprint, not peer-reviewed) / published: 2025-10 / accessed: 2026-06-13 / reliability: B+
- why-this-tier: 라이브·실시간·다자산 벤치마크로 PRO 측 최강 후보. 단 arXiv 프리프린트, 표본 협소.
- claims:
  - C1 [fact]: 라이브 평가 4개 자산만(TSLA, BMRN, ETH, BTC), 초기화 5/1–7/31, 라이브 트레이딩 8/1 개시 → 실질 라이브 창 ~2~3개월. (per moonlight review)
  - C2 [fact]: ★PRO 주장은 2차 매체發 과장 — 논문 abstract 자체는 "consistently outperform"를 주장하지 않음. abstract verbatim: "it remains unclear whether they can reason and adapt in live markets ... agent frameworks display markedly distinct behavioral patterns ... whereas model backbones contribute less to outcome variation."
  - C3 [fact]: moonlight 리뷰: "no single LLM or agent consistently outperformed across all assets." 자산·에이전트쌍별로 성과 크게 갈림. InvestorAgent(GPT-4.1) TSLA Sharpe 6.47, DeepFundAgent CR TSLA 8.61%/BMRN 9.45%(체리픽 우량 사례).
  - C4 [gap]: ★거래비용/수수료 모델링 여부 abstract·리뷰 모두 미공개(undisclosed). 비용 통제 입증 안 됨.
- contradicts: 회의 주장에 부분 반박(라이브에서 일부 에이전트가 B&H 상회) BUT C2~C4로 "안정적으로 이긴다"는 입증 실패 / notes: TSLA Sharpe 6.47은 P2-5(TradingAgents)와 동일한 "quiet window" 의심. 2~3개월·4자산 → 통계적 유의성 부족.

## [V2-2] Alpha Arena 시즌 간 일관성 — PRO 서사의 결정적 반증
- url: https://www.gncrypto.news/news/mystery-model-alpha-arena-season-1-5-winner/ + https://www.mexc.co/en-NG/news/245743 / type: news aggregation of nof1 live results / published: 2025-11 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 시즌별 실거래 결과 교차. 일관성 검증의 핵심.
- claims:
  - C1 [fact]: S1(crypto perp) 우승 Qwen3 MAX +22%, 2위 DeepSeek +4.89%. 6개 중 4개 손실 → 회의 주장의 "4/6 손실" 정확.
  - C2 [fact]: S1.5(US stock tokens, trade.xyz, ~2주, 8개 모델) 우승 Mystery Model(=Grok 4.20) "12.11% return, $4,844 across four contests." Grok 4.20 ROI 22.27%.
  - C3 [fact]: ★시즌 간 우승자 완전 교체 — S1 우승 Qwen은 S1.5에서 6위로 추락(−29.36%), DeepSeek는 +4.89%→−24.51%로 반전. "different models dominated each season." 동일 모델의 시즌 간 우위 일관성 0.
  - C4 [fact]: 실거래·실자금이므로 수수료/슬리피지 자동 반영(비용 통제는 충족). 단 표본 17일/2주.
- contradicts: "특정 LLM이 트레이딩에 우수하다"는 PRO 해석 정면 반박 / notes: 시즌 간 순위 역전은 P2-3(nof1 "운일 수 있다")의 분산 가설을 실증.

## [V2-3] DeepFund (arXiv 2505.11065, NeurIPS 2025 poster) — 누수통제 라이브, 결과는 NET LOSS
- url: https://arxiv.org/abs/2505.11065 / type: academic live benchmark (NeurIPS 2025 accepted) / published: 2025-05 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 동료심사 통과(NeurIPS), pretraining-cutoff 이후 데이터로 누수 차단. PRO 측이 기대할 라이브 트랙레코드.
- claims:
  - C1 [fact]: 9개 flagship LLM 라이브 평가 — 첨단 모델(DeepSeek-V3, Claude-3.7-Sonnet)조차 NET 거래손실. (verbatim sense: "even cutting-edge models ... incur net trading losses ... underscoring the present limitations of LLMs for active fund management")
  - C2 [fact]: 백테스트 "time travel"(학습 코퍼스 미래정보 누수)가 과대낙관 추정 유발 → 라이브로 가야 진실. cutoff 이후 데이터만 사용.
- contradicts: PRO 측 라이브 수익 주장 / notes: ★감사·라이브·동료심사 3박자 갖춘 가장 신뢰할 벤치마크가 NET LOSS 보고 → 회의 주장 강화.

## [V2-4] 20년 재평가 (arXiv 2505.07078) — "소멸"은 과장, 정확히는 "현저히 약화"
- url: https://arxiv.org/abs/2505.07078 / type: academic meta-evaluation / published: 2025-05 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 보고서가 인용한 핵심 회의 근거의 문구 정밀 검증.
- claims:
  - C1 [fact]: abstract verbatim: "previously reported LLM advantages deteriorate significantly under broader cross-section and over a longer-term evaluation." → "deteriorate significantly"(현저히 약화)이지 "vanish entirely"(완전 소멸) 아님. 보고서의 "소멸" 표현은 미세하게 과장.
  - C2 [fact]: 실패 양상 — bull market에서 과도 보수적(언더퍼폼), bear market에서 과도 공격적(대규모 손실). 20년·100+종목. 생존편향·data-snooping 지적.
- contradicts: PRO / notes: ★보고서가 진술 톤을 조정해야 함 — "장기 평가 시 LLM 우위가 현저히 약화(소멸 수준)된다"가 정확.

---

## VERDICT: PARTIALLY (회의 주장은 대체로 옳으나 표현 2건 수정 필요)
- 비용 통제 라이브 실증(Alpha Arena 실거래·DeepFund) = LLM 우위 없음/NET LOSS. 회의 핵심 성립.
- PRO 최강 후보(AMA 2510.11695)도 abstract가 "consistent outperform" 미주장 + "no single agent consistently outperformed across all assets" + 비용모델링 미공개 + 4자산/2~3개월 → 안정적 우위 입증 실패.
- 수정 필요 1: "Alpha Arena 6개 중 4개 손실"은 S1 한정 정확하나, S1.5는 8개 모델·2주·다른 시장이므로 "S1에서"라고 명시할 것.
- 수정 필요 2: 20년 논문은 "소멸(vanish)"이 아니라 "현저히 약화(deteriorate significantly)" — 문구 완화 권고.
