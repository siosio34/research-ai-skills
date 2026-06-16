# Research Brief — AI 에이전트 코인 자동매매 **시장 분석** (deep)

## Locked inputs
- topic: AI 에이전트 기반 암호화폐(코인) 자동매매 — **시장 분석** 중심(시장 규모·구조·주체·자금 흐름·도구 생태계·성과 실체·리스크·규제·전망)
- language: 한국어 (고정)
- depth: **deep** (관점 6개 + 회의론자 + 핵심 주장 verifier 2~3) (고정·최고 등급)
- audience: 시장을 평가/진입 검토하는 개발자·운용자·의사결정자 (개인 운용 우선, 서비스화·투자 판단 보조; **투자 권유 아님** 명시)
- recency: ON — 2025-01 이후 소스 우선, 모든 주장·수치에 날짜 명기. 기준일 **2026-06-13 KST**
- length: long-form (본문 ≈ 3,000–6,000 단어)

## 강화된 파이프라인 (이번 run 적용)
- **#1 재귀 breadth→depth**: 각 관점 서브에이전트는 1-pass 평면검색 금지. round1 breadth(3–5 각도) → learnings/follow-up 추출 → round2+ depth(각도 절반씩, 깊이 최대 3). notes에 `learnings:`/`open follow-ups:` 명시.
- **#2 gap-driven 재fan-out (supervisor)**: Phase 3에서 저신뢰 KQ·미해결 모순·단일출처 주장·미답 follow-up을 gap으로 스캔 → gap당 타깃 서브에이전트 추가 spawn → 재합성. gap 0 또는 3라운드까지.

## Expanded keywords
AI agent crypto trading, LLM trading agent, autonomous/agentic trading, AI trading bot,
crypto algo trading, ElizaOS (ai16z), Virtuals Protocol, Freqtrade/FreqAI, Hummingbot,
Jesse, OctoBot, 3Commas, Composer, Coinbase AgentKit/Base onchain agent, MEV,
backtest overfitting, paper trading, Alpha Arena (nof1.ai), TradingAgents, FinGPT/FinRL,
prompt injection wallet, API key security, AI trading scam/rug, market size TAM,
AI agent token market cap, DeFAI, intent-based trading,
가상자산 자동매매, 코인 자동매매 봇, AI 트레이딩 에이전트, 김프 차익거래,
특정금융정보법, 가상자산이용자보호법, 투자일임, SEC/CFTC AI trading

## Key questions
1. **KQ1 (기술/구조)** — "AI 에이전트" 자동매매는 룰베이스/퀀트 봇과 기술적으로 무엇이 다르고, 2026년 중반 현재 실제 아키텍처는? (LLM 역할: 시그널 vs 실행 vs 포트폴리오)
2. **KQ2 (도구 생태계)** — 개발자가 쓸 도구/프레임워크(오픈소스·상용·온체인)의 성숙도·유지보수·채택 신호는?
3. **KQ3 (성과 실체)** — LLM/에이전트 트레이딩이 실제 수익을 낸다는 신뢰할 근거가 있나? 학술·공개 실거래 실험(Alpha Arena 등)·검증 데이터와 방법론적 한계.
4. **KQ4 (리스크/보안)** — 핵심 리스크: 환각·비결정성, API키/지갑 보안, 프롬프트 인젝션, 백테스트 과최적화, 수수료/슬리피지, "수익 보장" 스캠.
5. **KQ5 (규제)** — 한국(특금법·이용자보호법·투자일임·시세조종) + 미국(SEC/CFTC) — 개인 운용 vs 타인자금 운용/서비스화 차이.
6. **KQ6 (시장 규모·구조·자금흐름)** — "AI 에이전트 트레이딩" 시장은 얼마나 크고 어디로 흐르나? AI-agent 토큰 시장(ai16z·Virtuals) 시총 부침, DeFAI 내러티브, 봇 시장 규모, 자금·채택 추세. **시장 분석의 1급 객체.**
7. **KQ7 (심리/내러티브)** — 리테일·개발자·트위터/레딧/국내 커뮤니티가 실제로 어떻게 느끼나(기대·환멸·FOMO·사기 피로). mood가 시장(특히 토큰)을 움직이므로 1급 객체로 측정.
8. **KQ8 (도입 판단)** — 시장을 평가/진입할 때: 어떤 조건이면 할 만하고, 무엇으로 시작하며(페이퍼→소액), 무엇을 절대 피하나?

## Perspectives (deep = 6 + skeptic)
- **P1 tech-architecture** — LLM 에이전트 트레이딩 실제 구조(데이터→시그널→리스크→실행 루프에서 LLM 위치), CEX API 봇 vs 온체인 DeFi 에이전트, 프레임워크 구현 방식·성숙도·최근 유지보수. (KQ1, KQ2)
- **P2 performance-evidence** — 성과 근거: 학술 연구, 공개 실거래 실험(Alpha Arena 등), 검증 가능 성과와 방법론적 한계(생존편향·과최적화·비용 반영). (KQ3)
- **P3 risk-security** — 리스크·보안: 환각·오주문, API키/에이전트 지갑 보안 사고, 프롬프트 인젝션, AI 트레이딩 사기 사례·규모, MEV/슬리피지. (KQ4)
- **P4 regulation** — 규제: 한국·미국 자동매매/AI 트레이딩 규제(개인 vs 투자일임/서비스화), 거래소 API 약관. (KQ5)
- **P5 market-economics** — **시장 규모·구조·자금흐름**: AI-agent 토큰 시장(ai16z·Virtuals·DeFAI) 시총/거래량 추이, 봇·자동매매 시장 규모 추정, 벤더·자금 조달, 채택 지표, 시장 주체 지도. (KQ6, KQ2 일부)
- **P6 sentiment-narrative** — **심리·내러티브**: X/레딧/디스코드/국내 커뮤니티의 실제 정서(기대 vs 환멸), 인플루언서·벤더 내러티브, 사기 피로, 내러티브 사이클(2024 광풍→2025 조정). first-class object (mood가 토큰가를 움직임). (KQ7)
- **SKEPTIC** — 반대 근거 전담: "AI 봇 수익" 주장 검증, 성과 실험 재현성 공격, 벤더·인플루언서 COI 감사, AI 에이전트 트레이딩 거품론. + deep verifier 2~3(가장 load-bearing 주장 refute). (전 KQ)

## Notes
- 비교표 후보 축: 도구별(유형, LLM 통합 방식, 거래소 지원, 백테스트, 보안 모델, 유지보수, 적합 용도) + 시장 세그먼트별(토큰 내러티브 / 실거래 봇 / 온체인 DeFAI / 호스팅 상용).
- 모든 성과·시총 수치는 출처의 자금 규모·기간·수수료 반영 여부·기준일 기록.
- "투자 조언 아님" 고지 필수. 사기 패턴은 방어 목적 서술만.
- 국내(특금법·세금·김프·국내 커뮤니티) + 영문 소스 모두 커버.
