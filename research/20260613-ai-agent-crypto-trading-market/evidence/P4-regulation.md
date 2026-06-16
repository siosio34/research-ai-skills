# P4 — 규제 (Regulation) Evidence Ledger
KQ5: 자동매매/AI 트레이딩 규제 경계 (한국 중심 + 미국). Accessed 2026-06-13 KST.

---

## [P4-1] 가상자산이용자보호법 시행 보도자료 (금융위) — 시세조종·불공정거래 처벌근거
- url: https://www.fsc.go.kr/po010101/82682 / type: 규제기관 보도자료(1차) / published: 2024-07-18 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 금융위원회 공식 보도자료 = 1차 규제기관 소스.
- claims:
  - C1 [fact]: 가상자산이용자보호법은 2024년 7월 19일 시행. 시세조종 등 불공정거래행위 조사·처벌 근거를 신설. (verbatim: "시세조종 등 불공정거래행위에 대한 조사 및 처벌근거")
  - C2 [fact]: 가상자산거래소는 이상거래 상시감시·당국 통보 의무. (verbatim: "가상자산거래소는 이상거래를 상시감시하고, 불공정거래행위로 의심되는 경우 금융당국에 통보하는 등의 조치를 취해야 한다.")
  - C3 [fact]: 형사처벌 "1년 이상의 징역 또는 부당이득의 3~5배 상당 벌금"; 부당이득 50억 이상은 5년 이상~무기징역. 과징금 부당이득 2배.
  - C4 [fact]: 규제는 신고된 가상자산사업자 통한 거래에 적용. P2P·장외거래는 "적정한 시장감시가 이루어지지 않음"을 명시.
- contradicts: / notes: C4가 핵심 — 규제는 신고 거래소 시장 내 행위 대상. 개인이 거래소에서 봇 매매해도 시세조종 금지 조항은 적용됨(행위 주체 불문).

---

## [P4-2] 코인 자동매매 시세조종 운용업체 대표 징역 3년 (서울신문) — 봇 시세조종 첫 유죄
- url: https://www.seoul.co.kr/news/society/2026/02/05/20260205010001 / type: 보도(판결) / published: 2026-02-05 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 1심 판결 보도. 판결문 직접 아님이나 구체적 사실관계.
- claims:
  - C1 [fact]: 자동매매 프로그램으로 거래량 부풀리기·허위주문. 일일 거래량 16만 코인→245만 코인 급증, 89%가 대표 거래. 2024.7~10 기간. 가상자산이용자보호법 시세조종 위반.
  - C2 [fact]: 대표(35세) 징역 3년+벌금 5억+추징 8.46억. 공범 징역 2년 집유 3년.
  - C3 [interpretation]: 가상자산이용자보호법 시행(2024.7) 후 fast-track 절차로 송치된 첫 사건. (verbatim: "저해해 시장의 신뢰를 심각하게 훼손했다")
  - C4 [fact]: 약 71억 부당이득 주장은 입증부족으로 무죄.
- contradicts: / notes: 봇을 시세조종 도구로 쓴 케이스. 정상적 차익·추세매매와 구별되는 것은 "허위주문·자전성 거래량 부풀리기" 의도.

---

## [P4-3] 자동매매 프로그램 판매 = 미등록 투자일임업 (뉴스토마토/FSS) — 투자일임 경계
- url: https://www.newstomato.com/ReadNews.aspx?no=1085590 / type: 보도(FSS 적발사례) / published: 2025 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 금감원 적발사례 인용 보도. 주식 사례지만 투자일임 판단 논리는 자산군 불문 동일.
- claims:
  - C1 [fact]: "고객 컴퓨터에 자동매매 프로그램을 설치해 업체 주문 내역과 연동해 주문을 실행하는 방식"은 미등록 투자일임업에 해당.
  - C2 [interpretation]: 투자일임 판단 핵심은 "decision control" — 미등록자는 의견 제공(자문)은 가능하나 매매 실행·판단 권한 수임은 불가. 자동 실행·동기화 주문은 사실상 자금 운용.
  - C3 [fact]: FSS, 미등록 투자일임 적발 2020년 4건→급증(전체 위반의 23.3%, 325% 증가).
- contradicts: / notes: 자본시장법 제17조 미등록 투자자문/투자일임 금지. 가상자산은 자본시장법 '금융투자상품' 아님 → 직접 적용 논란(아래 follow-up). 단 운용 구조 자체는 유사수신·사기로 의율 가능.

---

## [P4-4] CFTC·SEC AI/알고 트레이딩 가이드라인 2025 (Sidley) — 미국 입장
- url: https://www.sidley.com/en/insights/newsupdates/2025/02/artificial-intelligence-us-financial-regulator-guidelines-for-responsible-use / type: 로펌 해설 / published: 2025-02 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 대형 로펌 규제 해설, 1차 자료(CFTC advisory, SEC 집행) 인용.
- claims:
  - C1 [fact]: CFTC 2024-12-05 staff advisory — AI에 "existing, technology-neutral rules" 적용. 신규 규제 대신 기존 규칙(리스크관리·기록보존·공시·고객보호) 준수 강조.
  - C2 [fact]: SEC Two Sigma 집행(2025-01) — 자동매매 모델 신뢰성 확보/문서화 정책 미비는 투자자문업자 fiduciary duty of care 위반 가능.
  - C3 [fact]: SEC "AI washing" 집행 4건(최근 1년) — AI 능력 과장 표현 제재 우선순위.
  - C4 [fact]: SEC examiner는 firm이 AI 사용 감독 정책·절차 구비했는지 점검.
- contradicts: / notes: 미국은 기술중립적 = 봇이라서 별도 규제 아님, 행위가 자문업/증권법 위반인지로 판단.

---

## [P4-5] 미국 크립토 봇 SaaS = 투자자문업 등록 (WebSearch synthesis + 사례) — 서비스화 경계(US)
- url: https://www.altrady.com/crypto-trading/regulation-security-crypto-trading/how-to-stay-compliant-crypto-trading-bots / type: 업계 해설+사례 / published: 2025 / accessed: 2026-06-13 / reliability: C
- why-this-tier: 업계 컴플라이언스 가이드+실등록 사례(Path, Hedgehog). 1차 아님→C.
- claims:
  - C1 [interpretation]: 봇이 개인 맞춤 추천 또는 고객 자산 운용(재량/discretionary)을 제공하면 investment adviser 등록 필요. 단순 도구 판매는 비해당 가능.
  - C2 [fact]: Path, Hedgehog Advisers LLC 등은 SEC 등록 investment adviser로 크립토 로보어드바이저 운영.
  - C3 [interpretation]: 판단 기준은 "discretionary management or personalized advice for a fee" 여부.
- contradicts: / notes: 한국 자본시장법 투자일임 논리와 유사하나, 미국은 가상자산이 증권이면 IA법 직접 적용. CFTC 관할(디지털 커머디티)은 별도.

---

## [P4-6] 자본시장법 §3 가상자산 비(非)금융투자상품 + 1·2단계 입법 (김앤장/KISO) — KR 규제공백
- url: https://www.kimchang.com/ko/insights/detail.kc?sch_section=4&idx=27589 ; https://journal.kiso.or.kr/?p=12709 / type: 로펌 해설+학술지 / published: 2023~2024 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 대형로펌+심사학술지. 법령 해석 신뢰.
- claims:
  - C1 [fact]: 가상자산은 자본시장법상 금융투자상품/증권에 포함되지 않음. (verbatim: "securities and other financial investment products do not include virtual assets, creating insufficient legal protection")
  - C2 [fact]: 가상자산이용자보호법은 1단계법(이용자보호+불공정거래 규제 중심). 스테이블코인·이해상충 등은 2단계 입법 과제.
  - C3 [fact]: 불공정거래 금지(미공개정보·시세조종·부정거래)의 적용 주체는 "누구든지"(개인 포함). 자전거래 금지는 주로 "가상자산사업자가 자기/특수관계인 발행 가상자산 거래"로 규정.
  - C4 [interpretation]: 투자일임·유사수신은 이 법이 직접 규율하지 않음 → 가상자산 일임에는 자본시장법 투자일임 규정이 직접 적용되기 어려운 규제공백 존재.
- contradicts: / notes: ★핵심 불확실성: 크립토 '일임 운용'은 자본시장법 미적용 가능 → 유사수신/사기/특금법(무신고 영업)으로 의율되는 구조.

---

## [P4-7] 유사수신행위 규제법, 가상자산까지 확대 (2024.5.28) (FSC/법령/로펌) — 타인자금 모집형 봇
- url: https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=261099 ; FSC 유사수신 Q&A / type: 법령+규제기관 / published: 2024-05 / accessed: 2026-06-13 / reliability: A
- why-this-tier: 국가법령정보센터+금융위 Q&A = 1차.
- claims:
  - C1 [fact]: 유사수신행위는 인가·허가·등록·신고 없이 불특정 다수로부터 자금을 조달하는 것을 업으로 하는 행위. 2024.5.28부터 조달 대상에 "가상자산" 명시 확대.
  - C2 [fact]: "원금과 수익을 보장한다"며 코인 투자금 모집 = 유사수신 해당. 5년 이하 징역. 사기 결합 또는 피해 5억↑시 특경법(무기 또는 3년↑).
- contradicts: / notes: ★서비스화 봇이 '원금/수익 보장+타인 자금 모집'이면 유사수신. 단순 봇 구독 판매(자기자금 운용)는 비해당 가능.

---

## [P4-8] 업비트 Open API 안내/약관 — 개인 봇 운용 거래소 차원 허용 + 금지행위
- url: https://www.upbit.com/service_center/open_api_guide / type: 거래소 약관(1차, 사적) / published: 운영중 / accessed: 2026-06-13 / reliability: B
- why-this-tier: 거래소 공식 약관. 사적 규범이나 1차.
- claims:
  - C1 [fact]: 업비트는 Open API 공식 제공(시세·잔고·주문·출금). 개인 자동매매(봇)는 거래소 차원에서 허용.
  - C2 [fact]: 약관상 금지행위로 시세조종·통정매매·자전(wash)·시장교란, 위탁/대리매매(delegation/proxy) 금지, 면책조항 포함.
  - C3 [fact]: 업비트는 "자동 트레이딩 및 투자 위탁 서비스 사기" 주의 별도 안내.
- contradicts: / notes: 개인이 자기 API키로 자기자금 봇 운용=허용. 타인 API키 위탁받아 대리매매=약관 위반+무신고 영업 리스크.
