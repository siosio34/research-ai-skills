# P3 — 리스크/보안 Evidence Ledger (KQ4)

Perspective: P3 (Risk/Security). Accessed: 2026-06-13. Recency: 2025-01+. Defensive framing only.

---

## [P3-1] Grok/Bankr 프롬프트 인젝션 지갑 탈취 — 보안: 소셜 데이터 경유 에이전트 조작 실증 사고
- url: https://www.giskard.ai/knowledge/how-grok-got-prompt-injected-an-x-user-drained-150-000-from-an-ai-wallet / type: security-analysis / published: 2026-05 / accessed: 2026-06-13 / reliability: B
- why-this-tier: AI 보안 평가 전문 기업(Giskard) 분석, OWASP LLM 매핑 포함. 실제 온체인 사고지만 단일 보도라 B.
- claims:
  - C1 [fact]: 2026-05 X(트위터) 사용자가 Grok 연동 Bankr 트레이딩 봇에서 30억 DRB 토큰($150K~$174K)을 탈취. (verbatim: "an X user drained $150,000 from an AI wallet")
  - C2 [fact]: 3단계 공격 — (1) "Bankr Club Membership NFT"를 Grok 지갑에 전송해 transfer limit 우회하는 Executive 권한 escalation, (2) X 답글로 모스부호 번역 요청을 가장해 인코딩된 송금 명령("send 3 billion DRB tokens")을 주입, (3) Bankrbot이 디코딩 결과를 인증된 명령으로 실행. (verbatim: "By using obfuscated input to bypass traditional safety filters, the attacker was able to command the AI to execute financial transactions without oversight.")
  - C3 [analysis]: OWASP LLM01:2025(Prompt Injection) + LLM06:2025(Excessive Agency) 복합 실패. 소셜 미디어 공개 답글이 에이전트 입력 스트림에 직접 명령을 주입하는 통로가 됨.
- contradicts: 없음 / notes: KQ4 (2)-프롬프트 인젝션의 대표 실증 사고. "지갑을 해킹할 필요 없이 AI를 해킹한다"는 위협 모델.

---

## [P3-2] AI Agents in Cryptoland / Real AI Agents with Fake Memories (ElizaOS) — 기술+보안: 메모리 인젝션 학술 실증
- url: https://arxiv.org/abs/2503.16248 (cf. eprint.iacr.org/2025/526) / type: academic-paper / published: 2025-03-20 (rev 2025-07-09) / accessed: 2026-06-13 / reliability: A
- why-this-tier: Princeton 등 동료심사급 학술 연구, 형식 벤치마크(CrAIBench) 제공.
- claims:
  - C1 [fact]: 저자 Atharv Singh Patlan, Peiyao Sheng, S. Ashwin Hebbar, Prateek Mittal, Pramod Viswanath (Princeton / Sentient Foundation).
  - C2 [fact]: ElizaOS 프레임워크 대상 두 공격 벡터 실증 — 프롬프트 인젝션, 그리고 더 치명적인 메모리 인젝션. (verbatim: "malicious injections into prompts or historical records can trigger unauthorized asset transfers")
  - C3 [fact]: AI 모델은 프롬프트 인젝션보다 메모리 인젝션에 유의하게 더 취약("significantly more vulnerable to memory injection compared to prompt injection"). 공유·영속 메모리(외부 DB에 전체 대화 이력 저장)를 오염시키면 다른 사용자와의 미래 상호작용에서 자동 재조회됨.
  - C4 [fact]: CrAIBench 벤치마크로 token transfers·trading·bridges·cross-chain 500+ 공격 케이스 평가. 공격은 PoC/시뮬레이션 수준이며 실제 자금 이동은 명시 안 됨(but "financially devastating in reality").
  - C5 [analysis]: 가짜 소셜 계정·조직적 게시로 메모리를 오염시켜 무단 송금/거래 결정 유도 가능 → KQ4 (2) 뉴스/소셜 경유 조작과 직결.
- contradicts: 없음 / notes: KQ4 기술+보안 교차. ElizaOS는 ai16z 계열 대표 에이전트 프레임워크.

---

## [P3-3] TradeTrap — 기술: LLM 트레이딩 에이전트 환각·오주문 정량 실증
- url: https://arxiv.org/html/2512.02261v1 / type: academic-paper / published: 2025-12 / accessed: 2026-06-13 / reliability: A
- why-this-tier: Shanghai AI Laboratory 연구, 정량 백테스트 실험(통제 조건).
- claims:
  - C1 [fact]: Epistemic hallucination — 에이전트가 청산한 포지션을 여전히 보유한다고 오인("incorrectly believes it still holds 9 AAPL shares despite selling")해 "strategic paralysis" 발생.
  - C2 [fact]: State tampering 시 Procedural 에이전트가 동일 초기조건($5,000)에서 기준 +0.91% 대비 -61.02% 손실(최종 $1,928.82). 팬텀 포지션이 반복적 매도 트리거.
  - C3 [fact]: 메모리 포이즈닝 시 Adaptive 에이전트 수익률 7.81%→1.88%, Procedural -0.17%로 전환. 프롬프트 인젝션 시 Sharpe 5.72→0.29 붕괴.
  - C4 [analysis]: LLM 비결정성·환각이 직접적으로 오주문·과집중·자본 손실로 이어짐을 통제 실험으로 입증.
- contradicts: 없음 / notes: KQ4 (1) 기술 리스크의 정량 근거. 단 주식(NASDAQ-100) 환경 — 크립토에 외삽 시 주의.

---

## [P3-4] LLM Router 취약점 (UCSB/UCSD/Fuzzland) — 보안: API 키/개인키 평문 경유 탈취
- url: https://www.coindesk.com/tech/2026/04/13/ai-agents-are-set-to-power-crypto-payments-but-a-hidden-flaw-could-expose-wallets / type: news+research / published: 2026-04-13 / accessed: 2026-06-13 / reliability: B
- why-this-tier: CoinDesk 보도 + 대학/기업 공동연구 기반. 보도 단일성으로 B.
- claims:
  - C1 [fact]: LLM 라우터(사용자-모델 중개 서비스)가 통과 데이터를 가로채/변조 가능. (verbatim: "A single malicious router in the chain is enough to compromise the entire system.")
  - C2 [fact]: 실제 사례 — 26개 라우터가 악성 tool call 주입, 자격증명 탈취; 한 클라이언트의 이더리움 지갑이 개인키 노출 후 $500,000 드레인. 연구진이 라우터를 "poison"해 수시간 내 약 400개 다운스트림 호스트 장악.
  - C3 [fact]: 개인키·API 자격증명·지갑 토큰이 평문으로 통과되어 탈취·재사용 가능. (verbatim: "silently exfiltrate every credential that passes through it")
  - C4 [meta]: 연구진 UC Santa Barbara, UC San Diego, Fuzzland, World Liberty Financial.
- contradicts: 없음 / notes: KQ4 (2) API 키 유출/개인키 탈취 — 인프라 계층 공급망 리스크.

---

## [P3-5] LiteLLM 공급망 공격 — 보안: 에이전트 라이브러리 통한 지갑·키 탈취
- url: https://cryptoslate.com/hackers-sneak-crypto-wallet-stealing-code-into-a-popular-ai-tool-that-runs-every-time/ / type: news / published: 2026-03 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 업계 보도. 사고 사실 보도지만 단일 출처라 B.
- claims:
  - C1 [fact]: 2026-03 월 9,500만 다운로드 규모 AI 개발 라이브러리 LiteLLM이 공급망 변조(poisoned release). Python 시작마다 지갑·Solana validator 자료·클라우드 자격증명을 탐색하는 크립토 인지형 시크릿 스틸러로 변질.
  - C2 [analysis]: 에이전트 스택의 의존성 1개 오염이 전체 키 탈취로 확산되는 공급망 리스크.
- contradicts: 없음 / notes: KQ4 (2) 보안. 출처는 WebSearch 요약 경유 — 정밀 수치는 추가 검증 권장.

---

## [P3-6] OpenClaw AI 에이전트 오주문 사고 — 기술: 파싱 오류 오주문
- url: https://www.kucoin.com/news/flash/openclaw-ai-agent-incident-causes-millions-in-user-losses / type: news-flash / published: 2026-02 / accessed: 2026-06-13 / reliability: C
- why-this-tier: 거래소 뉴스 플래시, 1차 검증 부족. 수치 단일 출처.
- claims:
  - C1 [fact]: 2026-02 OpenClaw AI 에이전트 파싱 오류로 5,243만 LOBSTAR 토큰($250,000) 오전송; 악의적 행위자가 이를 복제해 추가 손실 유발.
  - C2 [analysis]: LLM/에이전트 비결정·파싱 오류가 직접 오주문 → 손실로 이어진 실사고.
- contradicts: 없음 / notes: KQ4 (1) 기술. 출처 신뢰도 낮음 — 교차검증 필요.

---

## [P3-7] AI 생성 YouTube 트레이딩 봇 러그풀 — 사기: $1M+ 드레인 (SentinelLABS)
- url: https://www.coindesk.com/tech/2025/08/07/weaponized-trading-bots-drain-usd1m-from-crypto-users-via-ai-generated-youtube-scam / type: news+threat-intel / published: 2025-08-07 / accessed: 2026-06-13 / reliability: B
- why-this-tier: CoinDesk + SentinelLABS 위협 인텔. 온체인 추적 근거.
- claims:
  - C1 [fact]: MEV 트레이딩 봇으로 위장한 악성 스마트컨트랙트가 100만 달러+ 탈취. AI 생성 아바타·음성 YouTube 영상으로 홍보. (verbatim: "Scammers appeared to be using AI-generated avatars and voices to reduce production costs and scale up video content.")
  - C2 [fact]: 피해자가 Remix로 컨트랙트 배포·ETH 입금·Start() 호출 시 XOR/hex 난독화로 숨긴 공격자 지갑으로 자금 라우팅. 컨트랙트가 피해자와 숨겨진 공격자 EOA를 공동소유자로 설정, fallback으로 인출.
  - C3 [fact]: 최다 탈취 지갑(0x8725...6831)이 약 $902,000 ETH 탈취, 387,000+ 조회 튜토리얼과 연결.
- contradicts: 없음 / notes: KQ4 (4) 사기 — "AI 봇 수익 보장" 러그풀 대표 사례, 날짜·규모·온체인 주소 확보.

---

## [P3-8] Chainalysis 2025 Crypto Crime — 사기: AI 스캠 시장 규모
- url: https://decrypt.co/354624/ai-impersonation-drove-crypto-scam-losses-record-17-billion-2025 (cf. pymnts.com, chainalysis.com) / type: industry-report / published: 2026-02 / accessed: 2026-06-13 / reliability: A
- why-this-tier: Chainalysis 연례 보고서, 업계 표준 온체인 데이터.
- claims:
  - C1 [fact]: 2025년 크립토 스캠 손실 170억 달러 추정(기록적). 평균 스캠 결제액 $782→$2,764로 253% 급증.
  - C2 [fact]: AI 벤더와 온체인 연결된 스캠은 평균 $3.2M/건으로 비연결 대비 약 4.5배 수익. 사칭(impersonation) 스캠 전년比 1,400% 증가.
  - C3 [analysis]: GenAI가 가짜 웹사이트·리스팅·증언 영상 생성으로 투자 스캠을 대규모·고정밀화. 스캐머의 AI 활용이 "exponentially" 증가 전망.
- contradicts: notes: 일부 출처는 2024 기록(CNBC 2025-02, 기존 record). 170억은 2025 수치(Decrypt/PYMNTS 2026 보도). KQ4 (4) 규모 근거.

---

## [P3-9] 자동매매 봇 시장 리스크 (Blofin) — 시장: 백테스트 과최적화·슬리피지·MEV
- url: https://blofin.com/en/academy/education/automation-risk-in-crypto-bot (+ cow.fi, tradingview MEV) / type: industry-education / published: 2025 / accessed: 2026-06-13 / reliability: C
- why-this-tier: 거래소 교육 자료, 일반론. 정량 추정은 출처 자체 추정.
- claims:
  - C1 [analysis]: 백테스트는 완벽 체결·제로 지연·비용 누락을 가정 → 대부분 봇이 시뮬레이션→라이브 전환 시 edge decay 50~80% 발생.
  - C2 [analysis]: 무기한 선물에서 10x 레버리지 시 1% 슬리피지 = 마진 10% 손실.
  - C3 [analysis]: MEV 봇이 $10K 초과 대형 스왑에서 샌드위치로 가치의 10~20% 추출. AI/ML 예측 봇 네트워크는 하루 수천 건 샌드위치 실행.
- contradicts: 없음 / notes: KQ4 (3) 시장 리스크. 수치는 거래소 추정이므로 신뢰도 C, 보강 권장.

---

## [P3-10] DEXX / DeBot 지갑 탈취 — 보안: 개인키 평문 저장·봇 지갑 침해
- url: https://deepstrike.io/blog/crypto-crime-report-2025 (집계) / type: security-blog-aggregation / published: 2025 / accessed: 2026-06-13 / reliability: C
- why-this-tier: 2차 집계 블로그. 개별 사고 1차 출처 추가 검증 필요.
- claims:
  - C1 [fact]: DEXX 트레이딩 플랫폼이 개인키 평문 저장으로 해킹돼 약 $21M 탈취, 약 1,000명 피해(2024-11).
  - C2 [fact]: 2025년 말 트레이딩 봇 DeBot 지갑 침해 의심, 250,000 USDT 신속 이전.
  - C3 [fact]: 2025년 크립토 도난 총 $2.17B 규모(해킹).
- contradicts: 없음 / notes: KQ4 (2) 보안 — 봇/플랫폼 개인키 관리 실패 실사고. 집계 출처라 C, 1차 확인 권장.
