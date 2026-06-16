# 00-brief — AI 에이전트 코인 거래 시장·서비스 분석

## Locked inputs
- topic: AI 에이전트로 암호화폐(코인)를 거래하는 시장과 서비스 분석
- language: 한국어 (fixed)
- depth: deep (fixed) — 8 perspectives + skeptic + 3 verifiers
- audience: 실무/전문가 독자 (크립토·트레이딩·AI 에이전트 이해 보유; 투자자·빌더·애널리스트)
- recency: ON (테크/시장/뉴스 토픽) — 최근 12~18개월 우선, 모든 수치·날짜 명기. 기준일 2026-06-14
- length: long-form (3,000~6,000 단어)

## 토픽 확장 (동의어·인접어·엔티티)
- 영문: AI trading agents, autonomous crypto agents, agentic trading, DeFAI (DeFi+AI), agentic finance, on-chain AI agents, AI agent tokens, agent launchpad, agent frameworks, autonomous wallets
- 한글: AI 트레이딩 봇, 자율 에이전트, 에이전트형 디파이, 온체인 AI 에이전트, AI 에이전트 토큰
- 카테고리: (a) 전통 트레이딩 봇(3Commas, Cryptohopper, Pionex, Gunbot) (b) LLM 기반 에이전트형(DeFAI) (c) 온체인 자율 에이전트(지갑 보유·자율 실행) (d) 에이전트 발행 런치패드/프레임워크
- 핵심 엔티티(검증 필요): Virtuals Protocol, ai16z/ElizaOS, Fetch.ai(ASI Alliance), Bittensor(TAO), Olas/Autonolas, Griffain, Wayfinder, Almanak, Giza, Theoriq, Truth Terminal, Bankr, aixbt, Hyperliquid, Freqtrade, MCP+크립토
- 사이클 맥락: 2024 4Q~2025 "AI agent szn" 폭발, 2025 조정, 2026 현재 상태

## Key questions (보고서가 답해야 할 것)
1. "AI 에이전트로 코인을 거래한다"는 실제로 무엇을 의미하나? (단순 봇 vs LLM 에이전트 vs 온체인 자율 에이전트 — 정의·스펙트럼)
2. 시장 지형과 규모: 카테고리별 주요 서비스·플랫폼, AI 에이전트(토큰) 시장 규모·추세는?
3. 기술적으로 어떻게 작동하나? (LLM + 지갑 + 온체인 실행, TEE, MCP, 프레임워크 ElizaOS/Virtuals GAME, 데이터·시그널)
4. 실제로 돈을 버나? 성과·실증·트랙레코드 — 백테스트 vs 라이브, 검증 가능한 수익 증거가 있나?
5. 리스크: 보안 취약점·지갑 탈취·프롬프트 인젝션·환각·시장 조작·러그풀·과대광고는 어느 정도인가?
6. 규제·법률: SEC/MiCA/AML, 자율 에이전트의 법적 책임·라이선스, 한국 규제 맥락은?
7. 센티먼트·내러티브: 크립토 커뮤니티가 AI 에이전트 트레이딩을 어떻게 보는가(첫째가는 객체로서의 군중 심리·하이프 주기)?
8. 투자/사업 기회: 어떻게 노출을 얻나(토큰·플랫폼·빌드), VC 자금·승자 후보, 무엇을 조심해야 하나?

## Perspectives (8 — deep)
- **P1 정의·스펙트럼**: "AI 에이전트 코인 거래"의 정확한 정의와 유형 스펙트럼(룰베이스 봇→ML→LLM 에이전트→온체인 자율). mission: 무엇을 분석 대상으로 삼는지 규명, 용어 혼선 정리.
- **P2 시장 지형·플랫폼**: 카테고리별 주요 서비스·플랫폼·런치패드, 시장 규모·점유. mission: 누가 무엇을 제공하는지 지도 그리기.
- **P3 기술 아키텍처**: 에이전트 작동 방식(LLM+지갑+실행, TEE, MCP, 프레임워크, 데이터/시그널, 백테스팅). mission: 기술적 실체와 한계.
- **P4 성과·실증**: 실제 수익성 증거 — 라이브 트랙레코드, 백테스트 과적합, 벤치마크, 검증 가능성. mission: "정말 돈 버나"에 답.
- **P5 리스크·회의론(다운사이드)**: 보안(지갑탈취·프롬프트인젝션·익스플로잇)·환각·조작·러그풀·하이프·생존편향. mission: 강세론·과대광고를 깬다.
- **P6 규제·법률**: SEC/CFTC/MiCA/AML/KYC, 자율 에이전트 책임·라이선스, 한국(특금법·가상자산이용자보호법) 맥락. mission: 합법성·규제 리스크.
- **P7 센티먼트·내러티브**: CT(crypto twitter)·레딧·디스코드, "AI agent szn" 하이프/피로, 토큰 모멘텀. mission: 군중 심리(객체로서) 계측.
- **P8 투자·사업 기회**: 노출 경로(토큰/플랫폼/빌드), VC 자금·라운드, 승자·생존 후보, 진입 가드. mission: 실행 가능한 기회와 함정.

## 비교/분류 축 (합성 단계에서 확정)
유형(봇/LLM에이전트/온체인자율) · 주요 서비스 · 자율성 수준 · 자산 수탁 방식(CEX API/논커스터디얼/에이전트지갑) · 수익 증거 강도 · 보안 모델(TEE 등) · 토큰 유무·시총 · 규제 노출 · 타깃 사용자(리테일/프로/DAO) · 리스크 등급

## 주의
- 토큰 가격·시총은 변동 극심 → 모두 날짜 스탬프, 다중 출처 교차.
- 벤더/프로젝트 자기보고 성과는 B(주장 존재)/D(진실)로 등급.
- 한국 투자자 관점(접근성·규제) 1개 섹션 이상 포함.
