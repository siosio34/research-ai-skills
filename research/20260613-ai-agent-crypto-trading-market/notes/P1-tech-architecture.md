# P1 — 기술/아키텍처 Notes (KQ1, KQ2)

Accessed 2026-06-13 KST. Depth: 3 rounds (breadth 5 → depth 3 → depth 2), 8 strong sources read in full.

---

## learnings: (atomic findings)
- L1. LLM 트레이딩 루프는 4단: Perception → Memory → Reasoning → Action/Execution. LLM은 **Reasoning(의사결정) 계층**에 위치하는 것이 기본형이다. [P1-1 C1]
- L2. 추론은 compute 예산으로 3분류: Reactive(ms, 룰만, **LLM 불가**) / Reflective(초, CoT) / Strategic(분~시간, tree search). 즉 HFT 핫패스에는 LLM이 들어갈 수 없다. [P1-1 C3]
- L3. 실전 크립토 에이전트(WebCryptoAgent)는 명시적으로 2-tier: 느린 Strategic(시간 단위, LLM) + 빠른 Tactical "Shock Guard"(초 단위, 非LLM). 리스크/긴급청산은 ATR·Kelly·서킷브레이커 등 **고전 퀀트 코드**가 담당. [P1-3 C1,C2]
- L4. 룰베이스/퀀트와의 차이는 "루프 위치"가 아니라 "엔진": 둘 다 시그널 단계에 있지만, 퀀트(FreqAI)는 예측 모델이 reasoning chain 없이 수치만 출력, LLM은 자연어 추론 trace + 경험 학습 루프를 추가. [P1-1 C4, P1-4 C1]
- L5. 멀티에이전트 LLM 프레임워크(TradingAgents)는 트레이딩 회사 모방(분석가→불/베어 토론→트레이더→리스크매니저). 그러나 **백테스트/시뮬레이션 전용, 라이브 실행 없음.** [P1-2 C1,C2]
- L6. 성숙도 신호(2026 활발 유지보수): Freqtrade 51.4k★ v2026.5.1(6/3), Hummingbot 18.9k★ v2.14(4/21), TradingAgents 85.7k★ v0.2.5(5월), ElizaOS 18.3k★(5/5), AgentKit 1.2k★. [P1-2,4,5,6,7]
- L7. CEX-API 봇(Freqtrade/Hummingbot)은 고전 엔진이 코어, LLM은 옵션/브리지(Hummingbot MCP로 Claude·Gemini 연동). [P1-4,5]
- L8. 온체인 DeFAI(AgentKit)는 LLM을 toolkit 밖에 두고, 결정→**action provider(결정적 핸들러)+지갑**으로 실행. LLM이 체인에 직접 주문하지 않음. [P1-6 C1,C2]
- L9. **재현성이 분야 최대 병목**: 19개 closed-loop 연구 중 거래비용 모델 명시 1/19, 재현 artifact 0/19가 R3. 보고된 수익률 대부분 신뢰 불가. [P1-1 C5]
- L10. LLM 에이전트 고유 실패모드: 환각 전파, perception 룩어헤드 편향, 메모리 Oracle Fallacy, Lost-in-the-Middle. [P1-1 C6]
- L11. **하이프-실체 괴리(서프라이즈):** ElizaOS 전신 AI16Z 2026-04 사기 집단소송, VIRTUAL ~$5B→~$0.63(-87%). 프레임워크는 실재하나 자율매매 수익성·토큰 경제는 붕괴/미검증. [P1-7 C4, P1-8 C2]

## open follow-ups: (열렸으나 미종결)
- F1. AgentKit/ElizaOS 지갑 보안모델(MPC vs server wallet vs key custody) — repo readme엔 명시 없음. 실행 단계 키 탈취/프롬프트 인젝션 리스크 정량화 미해결. (→ P5/리스크 관점에 위임 권장)
- F2. CEX 거래소 네이티브 에이전트 인프라(Kraken Rust CLI 2025-11 134커맨드, Binance 7 skills 2026-03, OKX Agent Trade Kit, Coinbase agentic wallet) — 1차 검증 못함. 채택 신호로 추가 조사 가치.
- F3. Jesse/OctoBot 1차 repo 신호(별·릴리스) 미확보(OctoBot 비교글 403). 2차 정보만 보유.
- F4. TradingAgents류 백테스트 우위가 라이브에서 재현되는지 독립 검증 사례 — 미발견(L9가 시사: 거의 없음).
- F5. Reflective LLM zero-shot crypto(arXiv 2407.09546), TradingGroup, Coinvisor(RL+chatbot) 등 추가 아키텍처 변형 — 미독해.

---

## KQ1 — LLM은 데이터→시그널→리스크→실행 루프에서 정확히 어디에 있나?

**핵심 답: LLM은 "느린 추론/의사결정(Reasoning) 계층"에 위치하며, 주로 시그널 생성과 포트폴리오/리스크 판단을 담당하고, 실제 주문 실행과 저지연 리스크 차단은 결정적(deterministic) 비-LLM 코드가 맡는다.**

- 표준 구조는 Perception→Memory→Reasoning→Action 4단계이고 LLM은 Reasoning에 들어간다 [P1-1 C1]. 시스템마다 시그널 생성 / 포트폴리오 배분 / 리스크 제약 / 실행 오케스트레이션 중 어디까지 LLM이 관여하는지가 달라진다 [P1-1 C2].
- 지연시간 제약이 결정적: Reactive(ms) HFT 층은 LLM 불가, LLM은 Reflective(초)·Strategic(분~시간)에만 가능 [P1-1 C3]. → 따라서 **주문 실행/마이크로구조 핫패스에 LLM이 직접 들어가는 아키텍처는 사실상 없다.**
- 실전 크립토 설계의 모범(WebCryptoAgent): LLM은 시간 단위 Strategic Tier에서 멀티모달 Evidence Document를 추론, 초 단위 충격 대응은 비-LLM Shock Guard, 포지션 사이징·서킷브레이커는 고전 퀀트(ATR·Kelly) [P1-3 C1,C2]. **놀랍게도 리스크 계층은 LLM이 아니라 전통 수식이다.**
- 멀티에이전트형(TradingAgents)은 분석가/연구원/트레이더/리스크매니저 역할을 모두 LLM으로 채우지만 — **실행은 시뮬레이션뿐, 라이브 브로커리지 연동 없음** [P1-2 C1,C2]. 즉 "LLM이 포트폴리오 매니저까지 한다"는 건 연구 프레임 안에서다.
- 온체인에서도 LLM은 실행 주체가 아니라 의도 생성기: AgentKit은 LLM 결정을 action provider+지갑으로 라우팅하며 LLM이 체인에 직접 주문하지 않는다 [P1-6 C1].

**시그널 vs 실행 vs 포트폴리오 위치 정리:**
- 시그널 생성: LLM의 1차 영역(가장 흔함). [P1-1, P1-2, P1-3]
- 포트폴리오/리스크 판단: LLM이 "제안"하지만 최종 사이징·한도는 결정적 퀀트 규칙이 게이트. [P1-3 C2]
- 주문 실행: 거의 항상 非-LLM(connector/action provider/Shock Guard). [P1-3, P1-5, P1-6]

---

## KQ2 — 룰/퀀트 봇과의 기술 차이, CEX vs 온체인, 프레임워크 성숙도

### (a) 룰베이스/퀀트 vs LLM — 기술적 차이
- **같은 루프 위치(시그널), 다른 엔진.** FreqAI는 시그널 층에서 고전 ML/RL(자가재훈련, 10k+ 피처)로 *언제 거래할지*를 출력하고 봇이 *어떻게 실행할지*를 처리; **LLM 없음** [P1-4 C1].
- LLM 에이전트가 추가하는 것: 명시적 추론 체인(자연어 rationale) + 경험 저장·반성 학습 루프 [P1-1 C4]. 퀀트는 "추론 체인·적응성 없이 가격/수익 예측만" 한다 [P1-1 C4].
- 비용: LLM은 ms 단위 불가(지연), 그래서 HFT/마켓메이킹 핫패스는 여전히 룰/Cython 코드 영역(Hummingbot) [P1-1 C3, P1-5 C2].

### (b) CEX API 봇 vs 온체인 DeFAI 에이전트
- **CEX-API 진영(Freqtrade, Hummingbot, Jesse, OctoBot):** 성숙·고전 엔진 코어, Python, 거래소 connector, 백테스트 중심. LLM은 옵션/브리지(Hummingbot MCP가 Claude·Gemini 연동) [P1-4, P1-5]. Hummingbot은 CEX+DEX(CLOB/AMM via Gateway) 모두 커버 [P1-5 C1].
- **온체인 DeFAI 진영(AgentKit, ElizaOS, Virtuals):** LLM-native 의도 생성 + 지갑/스마트컨트랙트 직접 보유·실행. AgentKit=에이전트당 지갑+50/30개 action(swap·DeFi·컨트랙트 배포) [P1-6]. ElizaOS=플러그인 swarm, 온체인+소셜 [P1-7 C1]. 그러나 **젊고 토큰 투기·법적 리스크와 엉켜 있음** [P1-7 C4, P1-8 C2].

### (c) 성숙도/2025-2026 채택 신호 (★=GitHub stars)
| 프레임워크 | 유형 | LLM 위치 | 성숙도 신호(2026) |
|---|---|---|---|
| Freqtrade/FreqAI | CEX 퀀트봇 | 시그널(고전 ML/RL, LLM無) | 51.4k★, v2026.5.1(6/3), 114릴리스 — 매우 성숙 [P1-4] |
| Hummingbot | CEX+DEX MM/arb | 룰 코어, LLM은 MCP 브리지 | 18.9k★, v2.14(4/21), 108릴리스 — 성숙 [P1-5] |
| TradingAgents | 멀티에이전트 연구 | 전 단계 LLM(시뮬만) | 85.7k★, v0.2.5(5월) — 채택多, 라이브無 [P1-2] |
| FinRL/FinGPT | RL+금융LLM | FinRL=RL 에이전트층 / FinGPT=감성·언어 | AI4Finance 비영리, 활발(2차) |
| ElizaOS | 온체인 DeFAI | LLM-native 의도+실행 | 18.3k★, 활발 / 단 사기소송·토큰붕괴 [P1-7] |
| Coinbase AgentKit | 온체인 실행 SDK | LLM 밖, action provider 실행 | 1.2k★, Solana·OpenAI SDK 지원 [P1-6] |
| Virtuals (GAME) | 에이전트 런치패드 | LLM 자율(plan/act) | 토큰 -87%, Unicorn 개편 [P1-8] |

---

## 서프라이즈 / 모순 메모
- **S1.** 가장 큰 서프라이즈: 잘 설계된 LLM 크립토 에이전트일수록 LLM을 **느린 전략 층에만** 두고 리스크·실행은 옛날 퀀트 수식(ATR/Kelly/서킷브레이커)으로 막는다 [P1-3]. "AI가 다 한다"는 마케팅과 정반대 — LLM은 두뇌, 실행/안전은 결정적 코드.
- **S2.** 채택(★)과 라이브 실행이 비례하지 않음 — 85.7k★ TradingAgents도 시뮬 전용 [P1-2]. 별 수 = 마케팅성 지표일 수 있음.
- **C(모순).** "ElizaOS가 Solana HFT를 지배한다"(D급 매체)는 사기 집단소송·토큰 붕괴와 모순 [P1-7 C4]. 자율매매 수익성 주장은 전반적으로 재현 불가 [P1-1 C5] — 분야 전체의 신뢰 캐비엇.
- **위임:** 지갑 키 보안·프롬프트 인젝션(F1)은 P5/리스크 관점, 거래소 네이티브 에이전트 인프라(F2)는 산업/채택 관점으로 넘기길 권장.
