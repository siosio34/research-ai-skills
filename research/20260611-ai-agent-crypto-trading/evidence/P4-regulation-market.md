# Evidence — P4 regulation-market

> 면책: 본 항목들은 리서치 기록이며 법률 자문이 아님. 각 출처의 권위 수준(tier)을 함께 기록.

## [P4-1] 가상자산 이용자 보호 등에 관한 법률 (국가법령정보센터)
- url: https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=261099
- type: docs (법령 원문)
- published: 2023-07-18 제정, 2024-07-19 시행
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 국가법령정보센터의 법령 원문 — 1차 규범 자료
- claims:
  - C1: 시세조종(통정·가장매매, 매매 성황 오인 유발·시세 변동/고정 매매)과 부정거래(부정한 수단·계획·기교, 거짓 기재, 거짓 시세 이용)를 금지한다(불공정거래행위 금지, 제10조).
  - C2: 위반 시 "1년 이상의 유기징역 또는 그 위반행위로 얻은 이익 또는 회피한 손실액의 3배 이상 5배 이하에 상당하는 벌금"(벌칙), 금융위는 이익·회피손실액의 2배에 상당하는 과징금 부과 가능(제17조 과징금).
- notes: 자본시장법과 달리 봇/알고리즘 자체를 금지하는 조항은 없음 — 행위(시세조종·부정거래) 기준 규제. 조문 세부 번호는 검색 요약+금융위 보도자료로 교차 확인.

## [P4-2] 금융위원회 보도자료 — 가상자산시장 시세조종 혐의자 수사기관 고발 (2025-11-05)
- url: https://www.fsc.go.kr/no010101/85607
- type: docs (규제기관 보도자료)
- published: 2025-11-05
- accessed: 2026-06-11
- reliability: A
- why-this-tier: 금융위원회 공식 보도자료 — 규제기관 1차 자료
- claims:
  - C1: 금융위는 제19차 정례회의에서 2건의 가상자산 시세조종 혐의자들을 수사기관에 고발 의결(2025-11-05).
  - C2: 혐의 수법에 자동매매 프로그램(API) 악용이 명시됨. (verbatim: "API를 통해 소량의 시장가 매수와 시장가 매도를 반복(1초당 수회, 수십 분 동안 지속)하여 거래량을 인위적으로 부풀리는")
  - C3: 수백억 원 자금으로 "미리 정한 목표가격까지 가격을 견인하기 위해 고가매수(Cycle)를 반복"하는 수법도 적발.
  - C4: 적용 법규는 가상자산이용자보호법 제17조(과징금)·제19조(벌칙) — "1년 이상의 유기징역 또는 벌금(위반행위로 얻은 이익의 3∼5배) 및 과징금(위반행위로 얻은 이익의 2배)".
- notes: 봇 운용자에게 가장 직접적인 함의 — API 봇으로 거래량 부풀리기/워시트레이딩성 반복 매매는 실제 고발 사례가 존재.

## [P4-3] 금융위원회 — 가상자산 불공정거래행위 혐의자 고발 및 첫 과징금 부과 (2025-09-03)
- url: https://www.fsc.go.kr/po010103/85233
- type: docs (규제기관 보도자료)
- published: 2025-09-03
- accessed: 2026-06-11 (검색 결과 요약 경유)
- reliability: A
- why-this-tier: 금융위 공식 자료. 단, 본문 직접 열람 아님(검색 요약) — 세부 수치 인용 시 재확인 필요
- claims:
  - C1: 2025-09-03 금융위가 가상자산 시세조종·부정거래 혐의자들을 검찰 고발하고, 부정거래 행위자에 대해 가상자산이용자보호법상 첫 과징금 부과를 의결.
- notes: 2024-07 법 시행 이후 집행이 2025년 들어 본격화되었음을 보여주는 사례.

## [P4-4] 특정금융정보법상 가상자산사업자 해당 여부 — 금융위/FIU 유권해석·신고 매뉴얼
- url: https://www.fsc.go.kr/no010101/78323 (미신고 가상자산사업자 유의사항), https://casenote.kr/금융위원회·금융감독원/5ca704c60a (가상자산사업자 해당 여부 판단), https://www.fsc.go.kr/comm/getFile?srvcId=BBSTY1&upperNo=75409&fileTy=ATTACH&fileNo=6 (신고 매뉴얼)
- type: docs (규제기관 자료·유권해석)
- published: 2021–2023 (매뉴얼·해석), 보도자료는 2023 이후
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: 금융위·FIU 공식 자료. notes: stale — verify (특금법 자체는 유효하나 해석례 날짜가 recency 윈도 이전)
- claims:
  - C1: "고객으로부터 이체받은 가상자산을 다른 가상자산과 매매·교환하여 수익을 창출하는 서비스를 제공하고 수수료를 수취하는 경우" 가상자산 보관·관리 또는 매도·매수·교환 대행에 해당하여 특금법상 가상자산사업자(VASP)에 해당할 소지가 있음.
  - C2: 가상자산사업자는 특금법 제7조에 따라 FIU 신고 의무가 있고, 미신고 영업 시 같은 법 제17조에 따라 "5년 이하의 징역 또는 5천만원 이하의 벌금".
- notes: 핵심 경계선 — 자기 자금 봇 운용은 신고 대상 아님 / 타인 코인을 받아 운용·대행하면 VASP 신고 대상이 될 소지(미신고 시 형사처벌). 개인 개발자의 "서비스화" 리스크의 1차 근거.

## [P4-5] 금융위원회 — 오픈채팅방 등에서 활동하는 "불법" 가상자산 취급업자 주의
- url: https://www.fsc.go.kr/no010101/85774
- type: docs (규제기관 보도자료)
- published: 2025년경 (게시번호상 2025-11 이후 추정; 정확 일자 미확인)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: 금융위 공식 경보
- claims:
  - C1: FIU에 정식 신고된 가상자산사업자는 27개뿐이며, 그 외 국내 고객 대상 가상자산 영업은 불법.
  - C2: 텔레그램·오픈채팅·유튜브 등 SNS에서 불법 가상자산 취급업자(대리매매·수익 보장형)가 확산 중이라고 경고.
- notes: "원금 보장 + 고수익 약속" 구조는 유사수신행위 규제(유사수신행위법) 대상이라는 금융당국의 반복된 경고와 일치(KDI eiec.kdi.re.kr/policy/materialView.do?num=237501 참조).

## [P4-6] 코인 리딩방·유사투자자문 규제 공백 및 2024 개정 자본시장법
- url: https://decentlaw.io/kr/news/555 , https://www.daeryunlaw-comp.com/insights/71 , https://www.fsc.go.kr/no010101/81575
- type: blog (법무법인 해설) + docs (금융위 보도참고)
- published: 2024-08 전후 (개정법 시행 2024-08-14)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 법무법인 공식 해설 + 금융위 보도참고. 법 해석은 2차 자료
- claims:
  - C1: 2024-08-14 시행 개정 자본시장법으로 유사투자자문업 규제가 강화되어, 1:1 투자조언·매매 타이밍 지시·수익 보장 행위는 등록 투자자문업자(투자일임은 투자일임업자)만 가능.
  - C2: 다만 자본시장법의 투자자문·일임 규제는 '금융투자상품'을 전제로 하며, 가상자산은 원칙적으로 금융투자상품이 아니어서 코인 전용 리딩·조언은 자본시장법 투자자보호 장치의 사각지대에 있음(법무법인 해설 기준). 피해 시 법적 구제 수단이 제한적.
- contradicts: (부분 긴장) P4-4 C1 — 자본시장법 공백이라 해도 '타인 자산을 받아 운용'하면 특금법 VASP 규제·유사수신 규제가 별도로 적용될 수 있음. 즉 "규제 공백 = 합법"이 아님.
- notes: 봇 시그널 판매/리딩방형 서비스의 법적 지위가 가장 흐릿한 영역. 미해결 쟁점으로 기록.

## [P4-7] 가상자산 과세 — 2027-01-01 시행 확정 방침 (아시아경제, 2026-05-11)
- url: https://www.asiae.co.kr/article/2026051109524277542
- type: news (주요 매체)
- published: 2026-05-11
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 주요 경제지 보도, 기재부 관계자 발언 인용
- claims:
  - C1: 정부는 가상자산 과세를 2027-01-01부터 예정대로 시행하기로 했고, 2026년 7월 세법개정안에 추가 유예를 담지 않을 방침. (verbatim: "가상자산 과세를 예정대로 내년 1월1일부터 시행하기 위해 구체적 과세 기준을 국세청 고시로 마련해 공개할 계획")
  - C2: 과세 내용: 연 250만원 초과 가상자산 소득에 기타소득 20%(지방소득세 포함 22%) 분리과세.
  - C3: 과세는 2020년 도입 후 2022→2023→2025→2027로 세 차례 연기됨(직전 연기는 2024-07 세법개정안, 국회 의결로 확정 — 한경 2024-07-24 https://www.hankyung.com/article/202407246900i).
- notes: 2026-06-11 기준 "2027-01 시행" 이 최신 상태. 봇 트레이더에게는 2027년부터 매 거래 손익 기록·신고 의무가 실무 이슈가 됨. 일부 보도(edaily 마켓인)는 "2027년 시행 불투명" 관측도 있었으나 2026-05 기재부 방침 보도가 더 최신.

## [P4-8] SEC의 "AI 워싱" 집행 — CETU 신설 및 AI 트레이딩 봇 사기 기소
- url: https://www.whitecase.com/insight-alert/sec-fy-2025-review-transformative-year-sec-enforcement , https://nysba.org/regulating-ai-deception-in-financial-markets-how-the-sec-can-combat-ai-washing-through-aggressive-enforcement/ , https://tradersunion.com/news/cryptocurrency-news/show/2181324-sec-charges-crypto-ai-fraud-texas/ , https://finance.yahoo.com/news/sec-charges-fake-crypto-platforms-120656665.html
- type: news + blog (대형 로펌·변호사협회 분석, 매체 보도)
- published: 2025 (CETU 신설 2025-02; FY2025 리뷰)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: 로펌/NYSBA의 SEC 집행 분석은 권위 있는 2차 자료; 개별 사건은 매체 보도
- claims:
  - C1: SEC는 2025-02 Cyber and Emerging Technologies Unit(CETU)를 신설하고 "AI washing"(AI 역량 과장·허위 표시)을 즉시 우선순위로 지정.
  - C2: 2025-04 SEC·DOJ가 AI 스타트업 창업자를 AI 활용 허위 진술로 4,200만 달러 모집 혐의 기소.
  - C3: AI 트레이딩 봇 관련 암호화폐 사기 집행 사례: 텍사스 Privvy Investments(Nathan Fuller) — "AI 트레이딩 봇"으로 30~45일 내 40~50% 수익을 약속, 약 1,230만 달러 사기 혐의; 별건으로 가짜 크립토 플랫폼·"AI 투자클럽" 1,400만 달러 사기 기소.
- notes: 미국에서 "AI"를 내건 수익 약속은 그 자체가 집행 표적 — 서비스화 시 마케팅 문구 리스크의 근거.

## [P4-9] CFTC Customer Advisory — AI 사기 경고 (Release 8854-24)
- url: https://www.cftc.gov/PressRoom/PressReleases/8854-24
- type: docs (규제기관 권고)
- published: 2024-01-25
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: A
- why-this-tier: CFTC 공식 customer advisory. notes: stale — verify (2024 자료, recency 윈도 이전이나 기관 입장으로 유효)
- claims:
  - C1: CFTC는 "AI 기술이 미래나 급격한 시장 변화를 예측할 수 없다"며 AI를 내건 자동매매·수익 보장 권유를 사기 신호로 경고.
  - C2: CFTC는 AI를 표방한 상품 풀·디지털자산 "투자 프로그램" 사기로 고객들이 수천만 달러, 한 사건에서는 약 3만 BTC를 잃었다고 적시.
- notes: 미국에서 크립토 현물·파생 관련 AI 봇 사기는 SEC뿐 아니라 CFTC 관할로도 다뤄짐.

## [P4-10] EU — AI Act·MiCA와 알고리즘/AI 트레이딩 접점
- url: https://www.innreg.com/blog/eu-crypto-regulation-guide , https://www.legalnodes.com/article/mica-regulation-explained , https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica
- type: blog (컴플라이언스 전문업체) + docs (ESMA)
- published: 2025–2026
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: ESMA 공식 페이지 + 전문 컴플라이언스 업체 가이드
- claims:
  - C1: MiCA의 CASP(가상자산서비스업) 인가·행위 규제는 2024-12-30 전면 적용 — 타인 대상 크립토 운용·중개 서비스는 EU에서 인가 대상.
  - C2: EU AI Act는 트레이딩/금융서비스를 그 자체로 고위험(high-risk)으로 분류하지 않음(신용평가 등 일부만 고위험). 고위험 시스템 의무는 2026-08-02부터 단계 적용.
- notes: 개인 봇 운용에 대한 EU 차원의 직접 규제는 없음 — 접점은 '서비스화'(CASP) 및 투명성 의무 수준.

## [P4-11] ai16z/ElizaOS 집단소송 — "자율 AI는 사람이 운영" 주장 (2026-04-20 제소)
- url: https://www.claimdepot.com/cases/ai16z-class-action-alleges-founders-faked-ai-agent-misled-investors-in-26b-crypto-scheme , https://www.cryptopolitan.com/ai16z-elizaos-creators-sued-fake-ai-hype/
- type: news (소송 추적 사이트·크립토 매체)
- published: 2026-04 (제소 2026-04-20, SDNY)
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: C
- why-this-tier: 소장 내용 전달은 구체적이나 크립토 매체/애그리게이터 — 법원 기록 직접 확인 아님; 소장 주장은 일방 주장임
- claims:
  - C1: 2026-04-20 뉴욕남부연방지법에 Eliza Labs, 창업자 Shaw Walters, ai16z DAO 등을 상대로 한 집단소송 제기 — 26억 달러 규모 사기 주장.
  - C2: 소장은 "자율 AI 에이전트"로 홍보된 시스템이 실제로는 사람이 수동 운영했다고 주장하며, a16z(Andreessen Horowitz) 연관성 허위 암시("Marc AIndreessen" 에이전트명 등)를 지적.
  - C3: 2025-10~11 $AI16Z→$ELIZAOS 토큰 마이그레이션에서 총공급량을 11억→110억 개로 10배 확대했다고 주장; 손실 지갑 3,945개 이상 적시.
- notes: 소송상 '주장'이며 사실 확정 아님. 다만 "AI 에이전트" 마케팅과 실체의 괴리를 다투는 첫 대형 사건으로 의미.

## [P4-12] ELIZAOS(구 ai16z) 토큰 시세 — CoinGecko/CoinDesk
- url: https://www.coingecko.com/en/coins/elizaos , https://www.coindesk.com/price/ai16z
- type: data
- published: live (accessed 시점 데이터)
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 표준 시장 데이터 애그리게이터
- claims:
  - C1: 2026-06-11 기준 ELIZAOS 가격 약 $0.00076, 시가총액 약 $570만 — ATH $2.47 대비 사실상 -100%.
  - C2: ai16z는 2025-01 전후 시총 약 26억 달러 고점을 기록했으나 한때 8,600만 달러까지 하락(이후 토큰 스왑·리디노미네이션 포함).
- notes: 고점(2025-01) 대비 시총이 26억$→수백만$ 수준 — "AI 에이전트 토큰" 거품 붕괴의 대표 사례.

## [P4-13] Virtuals Protocol(VIRTUAL) 시세·실적 — CoinGecko + CoinStats 분석
- url: https://www.coingecko.com/en/coins/virtual-protocol , https://coinstats.app/ai/a/investment-analysis-virtual-protocol
- type: data + blog (AI 분석 리포트)
- published: live / 2026-05 (CoinStats)
- accessed: 2026-06-11
- reliability: B (시세) / C (CoinStats 분석 수치)
- why-this-tier: CoinGecko는 표준 데이터; CoinStats는 자동 생성 분석으로 검증 약함
- claims:
  - C1: 2026-06-11 기준 VIRTUAL $0.5728, 시총 $3.765억(122위), ATH $5.07(2025-01-02) 대비 -88.7%.
  - C2: (CoinStats, 2026-05) Virtuals는 연 $59M 매출·18,000개+ 에이전트 출시 실적이 있으나, 내러티브 냉각으로 2025-01→2025-06 매출이 96% 급감했다고 분석.
  - C3: 2026년에도 LayerZero→Chainlink CCIP 마이그레이션, EconomyOS 에이전트 트레이딩 플랫폼(주간 $10만 상금 대회) 등 개발은 지속.
- notes: ai16z 대비로는 살아남은 편이나 고점 대비 -89% — 토큰 가격과 "도구 실용성"의 괴리 사례. C2 수치는 독립 재검증 안 됨.

## [P4-14] 업비트 — Open API 제공·약관·자동매매 관련 공지
- url: https://docs.upbit.com/kr , https://global-docs.upbit.com/reference/rate-limits , https://www.upbit.com/service_center/notice?id=4528 (Open API 이용약관 개정, 10/30 적용), https://www.upbit.com/service_center/notice?id=819 (자동 트레이딩·투자 위탁 서비스 사기 주의)
- type: docs (거래소 공식 문서·공지)
- published: 상시 갱신 / 공지 개별 일자
- accessed: 2026-06-11
- reliability: B
- why-this-tier: 거래소 공식 자료(자사 이해관계 있음)
- claims:
  - C1: 업비트는 시세 조회·주문·출금까지 가능한 공식 Open API를 제공하며, IP·API 키 단위의 초당/분당 rate limit 정책을 문서화함(개발자센터에 AI 어시스턴트 도입 공지도 존재) — 즉 개인의 API 자동매매 자체는 공식 지원 범위.
  - C2: 동시에 업비트는 "자동 트레이딩 및 투자 위탁 서비스 사기에 주의해주시기 바랍니다" 공지로 제3자 봇·위탁 서비스 이용 위험을 공식 경고.
- notes: 약관 전문(금지행위 조항)은 페이지 렌더링 문제로 직접 인용 실패 — 개정 약관 원문 재확인 필요(open item). 시세조종성 호출 패턴은 P4-2처럼 거래소 약관 이전에 법으로 처벌됨.

## [P4-15] 빗썸 — 공식 자동매매(봇)·자동 차익거래 서비스
- url: https://www.bithumb.com/react/automatic-sale , https://v.daum.net/v/qIboAjSgTe (보도), https://www.hankyung.com/article/202103244694g (2021-03 오토트레이딩 출시)
- type: vendor (거래소 서비스 페이지) + news
- published: 오토트레이딩 2021-03; 자동 차익거래는 최근(보도 기준 "지난 9일", 정확 월 미확인)
- accessed: 2026-06-11 (서비스 페이지는 타임아웃, 보도·검색 요약 경유)
- reliability: B
- why-this-tier: 거래소 공식 서비스 존재는 확실; 세부 조건은 직접 열람 못함
- claims:
  - C1: 빗썸은 "자동매매(봇)" 카테고리의 공식 서비스를 운영하며, 국내 거래소 최초로 거래소 간 시세차를 자동 실현하는 "자동 차익거래" 서비스를 출시(이용자 모집 조기 마감 보도).
  - C2: API 키 기반으로 작동하며 일부 가상자산에 한해 지원.
- notes: 한국 거래소가 자동매매를 금지하기는커녕 공식 상품화하고 있다는 근거. 출시 일자 재확인 필요.

## [P4-16] 바이낸스·코인베이스 — 공식 봇 기능 및 API 정책
- url: https://www.binance.com/en/trading-bots , https://www.coinbase.com/learn/advanced-trading/how-to-connect-to-automated-trading-platforms , https://docs.cdp.coinbase.com/trade-api/welcome
- type: vendor (거래소 공식 페이지·문서)
- published: 상시 갱신
- accessed: 2026-06-11 (검색 요약 경유)
- reliability: B
- why-this-tier: 거래소 공식 문서(자사 서비스 홍보 성격)
- claims:
  - C1: 바이낸스는 그리드·DCA 등 네이티브 트레이딩 봇을 거래소 내 공식 기능으로 제공하며 API 자동매매를 지원.
  - C2: 코인베이스는 Advanced Trade API로 봇 거래를 공식 지원하고 3Commas·Bitsgap·Cryptohopper 등 외부 자동매매 플랫폼 연동을 안내하되, "제3자 봇 플랫폼의 적합성·보안에 대해 어떤 보증도 하지 않는다"는 면책을 명시. API 권한에서 출금 비활성화를 보안 모범사례로 권고.
- notes: 글로벌 메이저 거래소의 공통 기조 — 봇 허용+공식 상품화, 책임은 이용자/제3자에 귀속.
