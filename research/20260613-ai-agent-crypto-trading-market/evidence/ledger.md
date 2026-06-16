# Consolidated Evidence Ledger — 글로벌 인덱스 (S1..Sn)

기준일 2026-06-13 KST. 각 소스의 전체 claim·verbatim은 perspective별 `evidence/P*.md` / `SKEPTIC.md` / `VERIFY-*.md` / `GAP-korea.md`에 보존. 본 파일은 보고서 인용([S#])↔소스 매핑의 단일 인덱스. reliability: A=동료심사/1차데이터·규제기관, B=공식/1차성, C=평판 2차, D=일화/홍보.

> ⚠️ Verifier 교정 반영: **S42(ai16z 전손)는 사장된 레거시 컨트랙트** — 실제 살아있는 토큰은 S45(ELIZAOS, 시총 ~$5.3M, ≈-99.8%). **S18(Grok 사고)는 80~88% 반환됨.** **S25($17B 스캠)은 추정치**(온체인 확정 $14B).

## P1 · 기술/아키텍처
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S1 | Agentic Trading: When LLM Agents Meet Financial Markets (서베이·재현성 감사, n=77) | arxiv.org/html/2605.19337v1 | A | P1-1 |
| S2 | TradingAgents — 멀티에이전트 LLM 프레임워크(논문+repo, 백테스트 수치 포함) | arxiv.org/abs/2412.20138 ; github.com/TauricResearch/TradingAgents | B | P1-2, P2-5 |
| S3 | WebCryptoAgent — 크립토 2-tier(LLM 전략층+비LLM Shock Guard) | arxiv.org/html/2601.04687v1 | A | P1-3 |
| S4 | Freqtrade / FreqAI — 퀀트/ML 베이스라인(LLM 없음) | github.com/freqtrade/freqtrade | B | P1-4 |
| S5 | Hummingbot — CEX+DEX MM/arb, MCP로 Claude·Gemini 브리지 | github.com/hummingbot/hummingbot | B | P1-5 |
| S6 | Coinbase AgentKit — 온체인 실행 레일(LLM은 toolkit 밖) | github.com/coinbase/agentkit | B | P1-6 |
| S7 | ElizaOS(ex-ai16z) — DeFAI 프레임워크 + 리브랜딩·집단소송 | github.com/elizaOS/eliza | C | P1-7 |
| S8 | Virtuals Protocol(GAME) — 토큰화 에이전트 런치패드 | virtuals.io | C | P1-8 |

## P2 · 성과 근거
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S9 | Alpha Arena Season 1(nof1.ai) 실거래 결과 집계 | iweaver.ai/blog/alpha-arena-ai-trading-season-1-results | B | P2-1 |
| S10 | Protos — "LLM이 암호화폐 거래 못한다" 비판(조직자 비용 인정) | protos.com/llm-crypto-trading-contest-finds-llms-cant-trade-crypto | B | P2-2 |
| S11 | Alpha Arena "performance art"·운/분산 비판(nof1 caveat) | medium.com/@denoiser/...e376e228003f | B | P2-3 |
| S12 | StockBench(오염통제 실시장 벤치마크, 14모델) — 비용 미반영 | arxiv.org/abs/2510.02209 | A | P2-4 |
| S13 | "LLM이 장기적으로 시장을 이기는가"(20년·100+종목 재평가) | arxiv.org/html/2505.07078v5 | A | P2-6, V2-4 |
| S14 | DeepFund(누수통제 라이브, NeurIPS 2025) — frontier 모델 NET LOSS | arxiv.org/abs/2505.11065 | A | P2-7, V2-3 |
| S15 | FinRL — 비-LLM DRL 크립토 백테스트(비용 반영, 1개월) | arxiv.org/pdf/2111.09395 | B | P2-8 |
| S16 | Agent Market Arena "When Agents Trade"(라이브 4자산) — PRO 최강 후보, 비용모델 미공개 | arxiv.org/abs/2510.11695 | B | V2-1 |
| S17 | Alpha Arena 시즌 간 우승자 비일관성(S1→S1.5 역전) | gncrypto.news/...season-1-5-winner ; mexc.co/news/245743 | B | V2-2 |

## P3 · 리스크/보안
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S18 | Grok/Bankr 모스부호 프롬프트 인젝션 — 실제 온체인 사고(80~88% 반환) | slowmist.medium.com/...4d832d1bfc73 ; giskard.ai/knowledge/how-grok-got-prompt-injected | A- | P3-1, V3-1 |
| S19 | CrAIBench/ElizaOS — 메모리 인젝션>프롬프트 인젝션(학술 PoC, 실손실 아님) | arxiv.org/abs/2503.16248 | A | P3-2, V3-2 |
| S20 | TradeTrap — LLM 환각·상태변조 -61% 손실(통제 실험, 주식) | arxiv.org/html/2512.02261v1 | A | P3-3 |
| S21 | LLM Router 취약점 — 자격증명 탈취·$500K 지갑 드레인 | coindesk.com/tech/2026/04/13/...expose-wallets | B | P3-4 |
| S22 | LiteLLM 공급망 변조(월 9,500만 DL) — 지갑·키 스틸러 | cryptoslate.com/hackers-sneak-crypto-wallet-stealing-code... | B | P3-5 |
| S23 | OpenClaw 파싱 오류 오전송 $250K | kucoin.com/news/flash/openclaw-ai-agent-incident... | C | P3-6 |
| S24 | AI 생성 YouTube MEV봇 러그풀 $1M+(SentinelLABS) | coindesk.com/tech/2025/08/07/weaponized-trading-bots-drain-usd1m... | B | P3-7 |
| S25 | Chainalysis 2025 — 스캠 $17B 추정($14B 온체인 확정), AI스캠 4.5배 | chainalysis.com/blog/crypto-scams-2026 ; decrypt.co/354624 | A | P3-8, V3-3 |
| S26 | Blofin — 백테스트 edge decay 50~80%·MEV 10~20%·슬리피지(거래소 교육) | blofin.com/en/academy/...automation-risk-in-crypto-bot | C | P3-9 |
| S27 | DEXX 개인키 평문 $21M·DeBot 250K USDT(집계) | deepstrike.io/blog/crypto-crime-report-2025 | C | P3-10 |

## P4 · 규제
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S28 | 금융위 — 가상자산이용자보호법 시행(불공정거래 처벌근거) | fsc.go.kr/po010101/82682 | A | P4-1 |
| S29 | 코인 자동매매 시세조종 운용업체 대표 징역 3년(동법 첫 유죄) | seoul.co.kr/news/society/2026/02/05/20260205010001 | B | P4-2 |
| S30 | 자동매매 프로그램 판매=미등록 투자일임업(FSS 적발) | newstomato.com/ReadNews.aspx?no=1085590 | B | P4-3 |
| S31 | CFTC·SEC AI/알고 트레이딩 가이드(기술중립) — 미국 | sidley.com/...2025/02/artificial-intelligence-us-financial-regulator | B | P4-4 |
| S32 | 미국 크립토 봇 SaaS=투자자문업 등록(Path/Hedgehog 사례) | altrady.com/...how-to-stay-compliant-crypto-trading-bots | C | P4-5 |
| S33 | 자본시장법 §3 — 가상자산 비(非)금융투자상품·규제공백 | kimchang.com/...idx=27589 ; journal.kiso.or.kr/?p=12709 | B | P4-6 |
| S34 | 유사수신행위 규제법 — 가상자산까지 확대(2024.5.28) | law.go.kr/...lsiSeq=261099 | A | P4-7 |
| S35 | 업비트 Open API 약관 — 개인 봇 허용 + 위탁/대리매매 금지 | upbit.com/service_center/open_api_guide | B | P4-8 |

## P5 · 시장 규모/구조
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S36 | CoinGecko — AI Agent Market Map "Hype Ends, Technology Continues"(정점 ~$16B, -90%+) | coingecko.com/learn/ai-agent-market-map-hype-ends-technology-continues | A | P5-1 |
| S37 | CoinGecko AI Agents 카테고리 라이브 — 시총 $3.34B, 631코인 | coingecko.com/en/categories/ai-agents | A | P5-2, V1-4 |
| S38 | CoinGecko DeFAI 카테고리 라이브 — 시총 $764M(당일 -38.7%) | coingecko.com/en/categories/defai | A | P5-3 |
| S39 | 시장조사사 — 트레이딩 봇 SW 시장 ~$1.4~1.6B(★$985B 이상치 사용금지) | verifiedmarketresearch.com/product/crypto-trading-bot-market | C | P5-4 |
| S40 | Finbold(CoinGecko 2024 연간) — Q4'24 +220% $15.4B, 1월초 $20B 정점 | finbold.com/...crypto-ai-agents-market-cap-rises-220-in-q4-2024 | B | P5-5 |
| S41 | Virtuals 정점·채택·붕괴(ATH $5.14→~$420M, -87~91%) | coingecko.com/en/coins/virtual-protocol ; messari.io | B | P5-6 |
| S42 | ai16z 레거시 컨트랙트 시총 $549K(=사장, ⚠️S45로 교정)·집단소송 | coingecko.com/en/coins/ai16z ; cryptopolitan.com/...sued-fake-ai-hype | B | P5-7 |
| S43 | aixbt 제품 트랙션(구독 매출, X 100만, 자가보고) | aiagentstore.ai/ai-agent/aixbt-by-virtuals | C | P5-8 |
| S44 | 3Commas(220K MAU)/Cryptohopper — 호스팅 봇 SaaS 실체 | 3commas.io/blog/cryptohopper-vs-3commas | C | P5-9 |
| S45 | ELIZAOS 실토큰(시총 ~$5.3M, ≈-99.8%) + AI16Z→ELIZAOS 1:6 스왑 | coingecko.com/en/coins/elizaos ; bitget.com/support/articles/12560603842595 | A | V1-1,2,3 |

## P6 · 심리/내러티브
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S46 | CoinGecko Crypto×AI 심리 설문(n=2,632, 제품 46.9% bullish) — 최대 대표성 | coingecko.com/research/publications/crypto-ai-sentiment | B | P6-1 |
| S47 | ai16z/VIRTUAL 폭락·스마트머니 이탈(2025-01 변곡점) | crypto.news/ai-tokens-ai16z-virtual-plunge-profit-leaders-dump | B | P6-2 |
| S48 | BeInCrypto — AI 에이전트 베어마켓, DeFAI 대체 내러티브 | beincrypto.com/crypto-ai-agent-bear-market-defai | C | P6-3 |
| S49 | "자동매매의 허상"(국내 블로거) — "미디어 자동매매 99% 사기" | brunch.co.kr/@urbantrader/15 | C | P6-4 |
| S50 | 코인 자동매매봇 실수익률·후기(국내) — 연 8~15%, 조건부 | bilberry1004.com/entry/...코인-자동매매봇-실수익률 | C | P6-5 |
| S51 | Hacker News — 개발자 회의(백테스트=섀도복싱, 엣지 없음) | news.ycombinator.com/item?id=25490441 | C | P6-6 |
| S52 | Bitsgap 2026 — 벤더 자기-디플레이션("실행 아닌 리서치용") | bitsgap.com/blog/ai-trading-agents-vs-trading-bots-in-2026 | C | P6-7 |
| S53 | 섹터 회복·DeFAI 주류화(2026, 이해당사자 발언) | coindesk.com/business/2026/05/07/defi-is-not-dead... | C | P6-8 |

## SKEPTIC · 스틸맨/추가
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S54 | LLM=리서치/감성 증강층 학술 합의 + 2026 Springer formulaic-alpha(시뮬) — PRO 스틸맨 | (SKEPTIC.md 참조) | B | SK-5 |

## GAP-korea · 국내 특화 (gap-driven 재fan-out 산출)
| S# | 소스 | url | tier | 출처ID |
|---|---|---|---|---|
| S55 | 금융위 — FIU 신고 27개사 외 가상자산 취급업자 전부 불법(우산 경보) | fsc.go.kr/no010101/85774 | A | GK-1 |
| S56 | 서울경찰청 — 'AI 추천종목 600% 수익' 99억 리딩방 9명 구속(주식) | imnews.imbc.com/...6829426 ; sedaily.com/article/20054359 | B | GK-3 |
| S57 | 금감원 소비자경보 '주의'(2025-09) — 유튜브 고수익·원금보장 명의도용 | nongmin.com/article/20250911500315 | B | GK-4 |
| S58 | 업비트 2025-11-27 핫월렛 445억 유출(봇·API 원인 아님) | khan.co.kr/article/202511272058005 | B | GK-5 |
| S59 | 3Commas API 키 10만개 유출 — 봇↔거래소 API 구조 리스크 | m.boannews.com/html/detail.html?idx=113169 | B | GK-6 |
| S60 | 클리앙 — 자작 봇 3년 후기(자작=현실적 기대, 타인운용 불신, 2021) | clien.net/service/board/cm_vcoin/16089574 | C | GK-7 |
| S61 | 코인판 — 봇 후기(하락장 한계, 2017) | coinpan.com/free/3215242 | D | GK-8 |
| S62 | 금감원 — 가상자산 불공정거래 실시간 감시 AI 도입(당국의 방어 AI) | financialpost.co.kr/...idxno=257681 | B | GK-9 |

(중복 dedup: GK-2 자동매매=미등록 투자일임 → **S30**, GK-10 자동매매의 허상 → **S49**)

---
**총 62개 글로벌 소스** (P1~P6 53 + SKEPTIC 스틸맨 1 + GAP-korea 8, 중복 제거 후). 소스 플로어(deep ≥ 30) 충족. A급 19, B급 27, C급 14, D급 2.
