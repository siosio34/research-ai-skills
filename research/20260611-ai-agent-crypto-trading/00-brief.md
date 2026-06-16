# Research Brief — AI 에이전트 기반 암호화폐 자동화 거래

## Locked inputs
- topic: AI 에이전트 기반 암호화폐(코인) 자동화 거래 — 기술 현황, 도구/프레임워크, 실제 성과 근거, 리스크, 규제
- language: 한국어
- depth: standard (관점 4 + 회의론자 패스)
- audience: 자동매매 도입을 검토하는 개발자 (개인 운용 우선, 서비스화 가능성도 염두; 투자 권유 아님을 보고서에 명시)
- recency: ON — 2025-01 이후 소스 우선, 모든 주장·수치에 날짜 명기. 기준일 2026-06-11
- length: long-form (본문 ≈ 3,000–6,000 단어)

## Expanded keywords
AI agent crypto trading, LLM trading agent, autonomous trading agent,
agentic trading, AI trading bot, crypto algo trading, ElizaOS (ai16z),
Virtuals Protocol, Freqtrade/FreqAI, Hummingbot, Jesse, OctoBot, 3Commas,
Composer, DeFi agent, onchain agent (Coinbase AgentKit, Base), MEV,
backtest overfitting, paper trading, Alpha Arena (nof1.ai), TradingAgents,
FinGPT/FinRL, prompt injection wallet, API key security, AI trading scam,
가상자산 자동매매, 코인 자동매매 봇, AI 트레이딩 에이전트, 김프 차익거래,
특정금융정보법, 가상자산이용자보호법, SEC/CFTC AI trading regulation

## Key questions
1. KQ1 — "AI 에이전트" 자동매매는 기존 룰베이스/퀀트 봇과 기술적으로 무엇이 다르고, 2026년 중반 현재 실제 아키텍처는 어떻게 생겼나? (LLM의 역할: 시그널 생성 vs 주문 실행 vs 포트폴리오 관리)
2. KQ2 — 개발자가 쓸 만한 도구/프레임워크는 무엇인가? (오픈소스: Freqtrade·Hummingbot·ElizaOS·AgentKit 등 / 상용·호스팅: 3Commas류 / 온체인 에이전트) 각각의 성숙도·유지보수 상태는?
3. KQ3 — LLM/에이전트 트레이딩이 실제 수익을 낸다는 신뢰할 만한 근거가 있는가? 학술 연구, 공개 실험(예: Alpha Arena 등 LLM 실거래 대회), 실거래 검증 데이터와 그 한계.
4. KQ4 — 핵심 리스크는 무엇인가? 기술 리스크(환각·비결정성, API 키/지갑 보안, 프롬프트 인젝션), 시장 리스크(백테스트 과최적화, 수수료/슬리피지, 변동성), 사기 리스크("AI 봇 수익 보장" 스캠).
5. KQ5 — 규제 경계는? 한국(특금법·가상자산이용자보호법·시세조종 규제) 중심 + 미국(SEC/CFTC) — 개인이 봇을 돌릴 때 vs 타인 자금 운용/서비스화할 때의 차이.
6. KQ6 — 도입 검토 개발자에게: 어떤 조건이면 시작할 만하고, 무엇으로 어떻게 시작하며(페이퍼 트레이딩→소액), 무엇을 절대 피해야 하나?

## Perspectives
- **P1 tech-stack** — 기술·아키텍처: LLM 에이전트 트레이딩의 실제 구조(데이터→시그널→리스크→실행 루프에서 LLM의 위치), 주요 오픈소스/상용 프레임워크의 구현 방식·성숙도·최근 유지보수, CEX API 봇 vs 온체인 DeFi 에이전트. (KQ1, KQ2)
- **P2 performance** — 성과 근거: 학술 연구(LLM 트레이딩 백테스트·실험), 공개 실거래 실험(Alpha Arena 등), 검증 가능한 성과 데이터와 방법론적 한계(생존 편향, 과최적화, 거래 비용 반영 여부). (KQ3)
- **P3 risk-security** — 리스크·보안: 환각·비결정성으로 인한 오주문, API 키·에이전트 지갑 보안 사고, 프롬프트 인젝션(뉴스/소셜 데이터 경유), AI 트레이딩 사기 사례·규모, MEV/슬리피지. (KQ4)
- **P4 regulation-market** — 규제·시장 구조: 한국·미국의 자동매매/AI 트레이딩 관련 규제 현황(개인 운용 vs 투자일임/서비스화), 거래소 API 약관, "AI 에이전트 토큰" 시장(ai16z·Virtuals)의 부침과 실거래 도구로서의 실체. (KQ5, KQ2 일부)
- **SKEPTIC** — 반대 근거 전담: "AI 봇으로 수익" 주장 전반의 검증, 성과 실험의 재현성 공격, 도구 벤더·인플루언서 COI 감사, AI 에이전트 트레이딩 거품론. (전 KQ)

## Notes
- 비교표 후보 축: 도구별(유형, LLM 통합 방식, 거래소 지원, 백테스트, 보안 모델, 유지보수 상태, 적합 용도).
- 성과 수치는 출처의 자금 규모·기간·수수료 반영 여부를 반드시 기록.
- 보고서에 "투자 조언 아님" 고지 필수. 사기 패턴은 방어 목적으로만 서술.
- 한국어권 소스(국내 규제·세금·김프)와 영문 소스를 모두 커버할 것.
