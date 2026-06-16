# P2 — 발언 분석 (영상 1차기록) · Evidence Ledger

Scope: 젠슨 황(Jensen Huang)이 2026-06 방한 및 인접 GTC 2026(2026-03)·코리아 파트너 나이트(2026-06-01, 타이베이)에서 **실제로 한 말**의 1차기록. 영상 캡션 충실도로 RECORD를 채점하고, 발언 자체의 진위는 별도 채점. "화자가 X라고 말했다"를 "X는 사실"로 세탁하지 않음.

리스크 주의: GTC 2026 키노트 영상(NVIDIA 공식)의 한국어 자막은 manual(B)이나 **한국어 더빙/번역 자막**이라 황의 영어 원문이 아님 → "verbatim 영어 원문"으로 인용 불가, 번역 기록으로만 사용.

---

## [P2-1] YTN — 젠슨 황·최태원 동반 기자회견…AI 협력 방안 발표 [세상만사]
- url: https://www.youtube.com/watch?v=FiD0Ejd368E
- type: video / published: 2026-06-08 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 — 한국어 진행부는 받아쓰기 오류 많음. 단, 황의 **영어 발언 구간은 비교적 깨끗**하게 잡혔고(원어민 영어 + 명확한 발음), 고유명사 오인(SK Hix=SK Hynix, supercuters=supercomputers) 정도. 영어 구간은 사실상 verbatim에 가까움. SK 본사 공동 기자회견 1차기록. 15,970 views, 5m41s.
- claims:
  - C1 [fact]: 황이 한국을 로봇/피지컬 AI에 가장 준비된 나라로 평가 (verbatim 영어, auto-cap 추정-정확: "The age of physical AI has finally arrived and no country is better prepared for robotics than Korea.")
  - C2 [fact]: 한국의 AI 연구진+중공업·제조 리더십 조합을 강조 (verbatim: "Incredible wealth of AI researchers ... and the leadership of heavy industries and manufacturing here in Korea. combination of these two capabilities makes Korea the ideal country to take advantage of ... physical AI and robotics")
  - C3 [fact]: 로보틱스 프로세서 Jetson Thor에 SK 메모리 탑재 발표 (verbatim: "we built a processor called ... Jetson Thor and Jetson Thor will have SK inside")
  - C4 [fact]: SK와의 협력을 AI 슈퍼컴퓨터·CPU·PC·로보틱스 4개로 확장 (verbatim: "in these four projects we will expand our partnership from AI super[com]puters to CPUs to PC[s] And of course very exciting robotics")
  - C5 [fact]: AI가 마침내 수익화됐고 그래서 모두 더 많은 AI 팩토리를 원한다 (verbatim: "AI has finally become profitable which is the reason why building these AI factories is so important. When something is profitable, everyone wants more factories. ... The business is booming around the world for more AI factories.")
  - C6 [fact]: RTX Spark(MS 협업 PC)에 SK 하이닉스 탑재 (verbatim: "RTX Spark a partnership between us and Microsoft to reinvent the personal computer for the first time in 40 years and that will have SK H[ynix] inside")
  - C7 [context, 최태원 발언]: 협력 차원을 메모리에서 SK그룹 전체로 격상, ① AI 팩토리 공동 구축 ② 엔비디아 R&D 로드맵 공유 (최태원 한국어, auto-cap: "협력의 차원을 좀 더 높여서 SK그룹하고 엔비디아하고 협력 … 하나는 AI 팩토리를 … 같이 만들어 가겠다 … 또 하나는 … 엔비디아와 … R&D 로드맵을 같이 쉐어할 거")
- transcript-len: 2,621 chars (auto)

## [P2-2] NVIDIA — NVIDIA GTC Keynote 2026
- url: https://www.youtube.com/watch?v=jw_o0xr8MWU
- type: video / published: 2026-03-16 / accessed: 2026-06-15 / reliability: B(자막)/번역주의
- why-this-tier: manual 자막이나 **한국어 더빙 번역본** — 황의 영어 verbatim 아님. 발언의 존재·취지는 신뢰(공식 채널), 단어 단위 영어 인용 불가. NVIDIA 공식 업로드. 51,585 chars.
- claims:
  - C1 [fact, 번역기록]: Groq 3 LPU(LP30) 칩 생산에 대해 삼성에 감사 표명 (한국어 번역 자막: "Groq를 포함한 Vera Rubin 시스템과 관련해 삼성에 감사드리고 싶습니다. Groq LP30 칩을 생산해 주고 있고 최대한 속도를 내어 생산하고 있습니다") — 영어 원문 별도 확인 필요(연합/SBS 교차로 "삼성에 감사" 확인됨, P2-4)
  - C2 [fact, 번역기록]: 약 5,000억 달러 규모 수요·Blackwell/Rubin 대규모 주문 언급 (한국어 자막: "약 5,000억 달러 규모의 매우 확실한 수요 … 2026년까지 이어질 Blackwell과 Rubin에 대한 대규모 주문")
  - 주의: 이 영상 자막에서 "More HBM"·"한국"·"하이닉스" 직접 언급 grep 미검출 → 방한 발언과 GTC 발언을 혼동하지 말 것.
- transcript-len: 51,585 chars (manual, 한국어 번역 더빙)

## [P2-3] SBS 뉴스 — "얼마면 될까? 이젠 HBM으로 사겠어"..'밀당' 젠슨 황 (자막뉴스)
- url: https://www.youtube.com/watch?v=dvbk1ltco5I
- type: video / published: 2026-06-09 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 + 방송사 기자 내레이션(전언). 황의 직접 발언은 기자 인용 형태 → 간접. 1차기록 아닌 전언이나 방한 발언 정황 풍부.
- claims:
  - C1 [fact, 전언]: 황이 SK하이닉스를 "가장 큰 메모리 파트너였고 앞으로도 가장 큰 메모리 파트너로 남을 것"이라 강조 (기자 전언, 직접 인용 아님)
  - C2 [fact, 전언]: 최태원과 식사 자리에서 "HBM을 더 달라"며 공급 확대 요청 (기자 전언)
  - C3 [fact, 전언]: 이재용 관련 — "최근 캘리포니아에서 이재용 회장과 아주 멋진 저녁 식사를 했다" (기자 인용)
  - C4 [context]: 전영현 삼성 부회장 회동 후 발언 — "파운드리 비즈니스와 HBM5 등 장기 협력 이야기" (전영현 발언, 황 아님)
- transcript-len: 997 chars (auto)

## [P2-4] SBS 8뉴스 — 삼성전자 현대차 주가 '쑥'…젠슨 황 무슨 말 했길래 (GTC)
- url: https://www.youtube.com/watch?v=u2GA7kVto5c
- type: video / published: 2026-03-17 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 + 기자 내레이션. GTC 2026 "삼성에 감사" 발언을 한국 방송이 교차 확인(P2-2 C1 번역 자막 보강).
- claims:
  - C1 [fact, 전언]: 황이 GTC 기조연설에서 삼성을 콕 집어 감사, Groq 3 LPU를 삼성이 위탁생산 중이라 공식 확인 (기자 전언)
  - C2 [fact, 전언]: 해당 칩이 차세대 AI 시스템 베라루빈에 추가 탑재 (기자 전언)
  - C3 [fact, 전언]: 삼성 부스에서 HBM4 웨이퍼에 "놀랍다, 정말 빠르다(amazing/so fast)" 친필 (기자 전언)
- transcript-len: 881 chars (auto)

## [P2-5] MBC 뉴스투데이 — 젠슨 황 "한국이 원하면 GTC 한국에서"
- url: https://www.youtube.com/watch?v=AD1ONXJBYec
- type: video / published: 2026-06-01 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 + 기자 전언. 코리아 파트너 나이트(타이베이) 발언 1차 보도. 48,581 views.
- claims:
  - C1 [fact, 전언]: 서울 GTC 개최 의사에 "한국이 원한다면 기꺼이" (기자 전언, 직접 인용 아님)
  - C2 [fact, 전언]: 한국 투자 검토 질문에 "우리는 항상 한국 투자를 검토할 것 … 한국은 훌륭한 생태계를 갖고 있고 기업들도 매우 뛰어나다" (기자 전언)
  - C3 [fact, 전언]: "한국의 로보틱스가 매우 중요 … 엔비디아도 한국 로보틱스 발전에 기여하길 바란다" (기자 전언)
- transcript-len: 315 chars (auto)

## [P2-6] 연합뉴스TV — 젠슨황, GTC서 "삼성에 감사"…협력 강조
- url: https://www.youtube.com/watch?v=Jok2vCBV69g
- type: video / published: 2026-03-17 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 + 기자 전언. P2-4와 독립 교차로 "삼성에 감사" 발언 보강.
- claims:
  - C1 [fact, 전언]: "삼성이 우리를 위해 [추론] 처리장치 칩을 제조하고 있다 … 삼성측에 정말 감사드린다" (기자 전언)
  - C2 [fact, 전언]: 해당 칩이 베라루빈 시스템에 탑재 (기자 전언)
- transcript-len: 304 chars (auto)

## [P2-7] 서울경제TV — "한국에 깜짝 선물"…젠슨 황 폭탄 발언
- url: https://www.youtube.com/watch?v=q-iGjHxfbEM
- type: video / published: 2026-06-13 / accessed: 2026-06-15 / reliability: C
- why-this-tier: AUTO 자막 + 기자 종합 내레이션(전언·해석 다수). 1차 발언보다 해설 비중 큼. R&D 센터·채용·HBM4 정황 보강용.
- claims:
  - C1 [fact, 전언]: 황이 입국 직후 "한국에서 인력 채용을 이미 시작" + "한국은 세계적 수준의 R&D 투자를 집행하기 최적의 장소" (기자 전언)
  - C2 [fact, 전언]: 국내 거점 R&D 센터 설립 — 2026-01 발표의 실행 단계 진입 (기자 해석)
  - C3 [fact, 전언]: HBM4 포함 차세대 메모리 수급 점검, 하반기 베라루빈 출시 맞춰 생산능력 2배 확장 계획 (기자 전언 — 수치는 P3/P11 검증 필요)
  - C4 [fact, 전언]: "시장을 위한 깜짝 선물을 준비했다" 언급 (기자 전언)
- transcript-len: 871 chars (auto)

## [P2-8] ZDNet Korea — 젠슨 황 "HBM! 더 많은 HBM!"...전영현 회동
- url: https://zdnet.co.kr/view/?no=20260607195353
- type: news / published: 2026-06-07 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 전문 IT 매체 직접 취재 보도. 황의 핵심 구호 "More HBM"의 verbatim 한국어/영어와 정황(장소·시점) 명시.
- claims:
  - C1 [fact]: 황이 깐부치킨(강남) 매장 밖 취재진·시민에게 "HBM! 더 많은 HBM!" 외침 (2026-06-07 저녁, 최태원 회동 중) (verbatim: "HBM! 더 많은 HBM!" / "HBM, 더 많은(more) HBM")
  - C2 [fact]: 컴퓨텍스 2026(타이베이)서 SK하이닉스 HBM4E 웨이퍼에 "Please make more" 친필 (verbatim: "Please make more")
  - C3 [fact, 전언]: SK하이닉스 생산능력이 수요에 부족 — 메모리 부족이 "수년간" 지속 전망 (전언)

## [P2-9] 파이낸셜뉴스 — "More HBM!"의 의미…K반도체, 설계부터 참여 '슈퍼을' 도약
- url: https://www.fnnews.com/news/202606130900273595
- type: news / published: 2026-06-13 / accessed: 2026-06-15 / reliability: B
- why-this-tier: 종합지 심층 해설. "슈퍼을" 프레임의 출처(언론 해석). 황 직접 인용은 제한적이나 발언 맥락 보강.
- claims:
  - C1 [fact, 전언]: 황이 SK하이닉스를 "엔비디아의 최대 메모리 파트너였고 앞으로도 최대 메모리 파트너로 남을 것"이라 발언 (전언)
  - C2 [interpretation]: "슈퍼을"·"설계부터 참여"는 **언론·업계 해석 프레임**이지 황의 직접 발언 아님 — 황 verbatim으로 인용 금지
  - C3 [fact, 전언]: 최태원의 생산능력 2배 확대 계획에 황이 "충분치 않다"는 취지로 더 많은 HBM 요구 (전언, 직접 인용 없음)
