# EXP-E-primary — 1차 출처(primary source) 업그레이드 대장

임무: 핵심 종목 수치를 A등급 1차 출처(기업 IR·실적발표·뉴스룸·정부 공식채널·시장조사 원자료)로 못 박는다.
기준일(accessed): 2026-06-15. 모든 엔트리 동일 accessed. 환각 수치 금지 — 확인 못 한 건 "1차 확인 실패, 2차 유지"로 정직 기록.

방식 메모: DART 동적 검색페이지(dsab007)는 WebFetch에서 "조회결과 없음"으로 렌더 실패(동적 JS). 따라서 DART 원문 직접 캡처는 실패, 기업 공시를 1차 보도한 매체로 대체. SK하이닉스·삼성전자·NVIDIA·Counterpoint는 공식 뉴스룸/원자료 직접 접근 성공 → A 확정.

---

## [EE-1] SK하이닉스 FY2025 실적 공시 (공식 뉴스룸 / IR)
- url: https://news.skhynix.com/sk-hynix-announces-fy25-financial-results/
- type: filing (기업 공식 실적발표, IR과 동일 원자료)
- published: 2026-01-28 / accessed: 2026-06-15
- reliability: **A** (발표 주체 본인의 공식 채널, 분기 결산 발표)
- why-this-tier: 회사가 직접 게시한 FY25 결산 보도자료. 동일 내용 PR Newswire/Morningstar로 교차됨. 기존 ledger에서 B(언론·검색종합)였던 47.2조를 **1차로 승격**.
- claims:
  - C1 [fact]: SK하이닉스 FY2025 연결 **매출 97조1,467억원(97.1467조)**, **영업이익 47조2,063억원(47.2063조)**, **영업이익률 49%**, **순이익 42조9,479억원(42.9479조)**. 역대 최대. (날짜: FY2025 결산, 발표 2026-01-28)
  - C2 [fact]: **4Q25 매출 32조8,267억원, 영업이익 19조1,696억원(QoQ +68%), 영업이익률 58%, 순이익 15조2,460억원.** (날짜: 4Q2025)
  - C3 [fact]: "HBM revenue more than doubled year-on-year" — HBM 매출 전년比 2배 이상, 기록적 실적에 핵심 기여. (DRAM 내 HBM)
  - C4 [fact]: HBM4 — "completed the preparation stages to mass produce HBM4 for the first time in the industry in September last year(2025-09)", 대량생산 진행 중.
  - C5 [fact]: 주주환원 — FY25 총배당 2.1조원(주당 3,000원), 자사주 1,530만주(~12.2조원) 소각.
- notes: ★핵심 "47.2조" **1차 확정(A)**. 단 "HBM 비중(%)"·"LTA(장기공급계약)" 구체 수치는 이 보도자료에 **없음 → 1차 확인 실패, EE-7(Counterpoint)·EE-8로 보완, LTA는 2차 유지.**

## [EE-2] SK하이닉스 47.2조 vs 삼성 — TrendForce 분석 (교차검증)
- url: https://www.trendforce.com/news/2026/01/28/news-sk-hynix-smashes-records-in-2025-beats-samsung-with-krw-47-2t-operating-profit/
- type: vendor (시장조사기관 분석, 1차 결산수치 인용)
- published: 2026-01-28 / accessed: 2026-06-15
- reliability: A- (TrendForce 자체 분석이나 인용 수치는 회사 결산 원자료)
- why-this-tier: EE-1의 47.2조를 독립 교차. 삼성 대비 1위 사실 확정.
- claims:
  - C1 [fact]: SK하이닉스 2025 영업이익 **47.21조원(49% 마진)** — 삼성전자 잠정 **43.53조원** 상회, 국내 상장사 최대.
  - C2 [fact]: SK하이닉스 자평 "HBM3E·HBM4 둘 다 동시에 안정 공급 가능한 유일 업체".
- notes: HBM 점유율 %·NVIDIA HBM4 공급비중은 본문에 없음(헤드라인 참조만). 점유율은 EE-7로.

## [EE-3] 삼성전자 4Q·FY2025 실적 (공식 반도체 뉴스룸)
- url: https://news.samsungsemiconductor.com/global/samsung-electronics-announces-fourth-quarter-and-fy-2025-results/
- type: filing (기업 공식 실적발표)
- published: 2026-01-29 / accessed: 2026-06-15
- reliability: **A** (삼성 공식 뉴스룸)
- why-this-tier: 회사 공식 결산. 기존 ledger의 삼성 HBM/DS 관련 B 항목을 1차로 승격.
- claims:
  - C1 [fact]: 삼성전자 **FY2025 매출 333.6조원, 영업이익 43.6조원.** (날짜: FY2025)
  - C2 [fact]: **4Q25 매출 93.8조원(QoQ +9%), 영업이익 20.1조원** — 분기 최대. (날짜: 4Q2025)
  - C3 [fact]: **DS(반도체)부문 4Q25 매출 44.0조원, 영업이익 16.4조원.** 메모리사업 분기 매출·영업이익 사상 최대(HBM·고부가 제품 확대 + 가격 상승).
  - C4 [fact]: HBM4 — "on track to begin delivering HBM4 products this quarter(2026 1Q), including industry-leading **11.7Gbps**", 하이엔드 HBM 리더십 재확립 목표.
- notes: DS부문 FY2025 연간 매출/영업이익은 이 뉴스룸 발표에 분리 미명시(언론 종합: DS 매출 130.1조·영업이익 24.9조 — 2차). 핵심 분기/연간 전사 + DS 4Q는 **1차 확정(A)**.

## [EE-4] NVIDIA 공식 뉴스룸 — Korea Joins AI Industrial Revolution (26만 GPU)
- url: https://blogs.nvidia.com/blog/korea-ai-apec-ceo-summit/
- type: vendor (발표 주체 엔비디아 공식 보도)
- published: 2025-10-31 / accessed: 2026-06-15
- reliability: **A** (1차, 발표 주체 본인 — 마케팅 톤·상한표기 주의)
- why-this-tier: 26만 GPU 발표 원문. 기존 V1-1과 동일 URL 재확인(배분 verbatim 재캡처).
- claims:
  - C1 [fact]: 헤드라인 verbatim "Samsung, SK Group, Hyundai, NAVER and Korea's government to deploy **260,000** NVIDIA GPUs".
  - C2 [fact]: 배분 verbatim — 정부(MSIT) "**as many as 50,000**"; Samsung "**up to 50,000**"; SK Group "**up to 60,000**"; Hyundai "**50,000** NVIDIA Blackwell GPUs"; NAVER "**more than 60,000**"; LG 수량 미명시(모델·양자 협력만).
  - C3 [fact]: **딜 금액·달러 총액은 본문에 없음**(이번 fetch 재확인).
- notes: ★핵심 "26만 GPU" **1차 확정(A)**. 단 상한표기 합(50+50+60+50+60)=27만 ↔ 헤드라인 26만 → "26만"은 반올림/한국측 정리치(EE-5와 정합). "SK 5만"은 한국측 수치, 엔비디아 원문은 "최대 6만". **14조/$10B 금액은 1차 출처에 없음 → 언론 추산, 2차 유지.**

## [EE-5] 대한민국 정책브리핑 (korea.kr) — GPU 26만장·정부분 5만 (정부 1차)
- url: https://www.korea.kr/news/policyNewsView.do?newsId=148954462
- type: gov (정부 공식 정책채널)
- published: 2025-11경 / accessed: 2026-06-15
- reliability: **A** (정부 공식 채널)
- why-this-tier: 26만 배분·성격 규정의 정부 1차 근거. 동적페이지지만 본문 텍스트 검색 확인됨(제목 "GPU 26만 장과 내년도 AI 예산 확대가 갖는 의미").
- claims:
  - C1 [fact]: 엔비디아로부터 **26만 장** GPU 도입, **정부분 5만 장**. 삼성/현대차/네이버 등 기업 AI 데이터센터 포함.
  - C2 [fact]: 정부 5만은 국가 AI 인프라, 삼성은 차세대 반도체 공장, 현대차는 AI팩토리·자율주행, 네이버는 초거대 AI 활용 계획(=의향·계획 표현, 확정 계약 아님).
- notes: ★ "26만 / 정부 5만" **정부 1차 확정(A)**. 성격은 "단계별 구입"(기존 V1-2와 정합). 총액·단가 정부 미기재.

## [EE-6] 한미반도체 442억 TC본더 공급계약 공시 (DART 공시 1차보도)
- url: https://www.hankyung.com/article/202606083479i (1차보도); https://alphabiz.co.kr/news/view/1065570884906117 (공시분석)
- type: filing (DART 단일판매·공급계약 공시 → 동적페이지 직접캡처 실패, 1차보도로 대체)
- published: 2026-06-08 / accessed: 2026-06-15
- reliability: A-/B+ (공시 자체는 A급 사실, 직접 DART 원문 캡처 실패로 한 단계 보수화)
- why-this-tier: DART dsab007 동적검색 WebFetch 렌더 실패 → 공시 당일 1차보도·공시분석으로 수치 확정. 금액·기간·매출비중은 공시 의무필드 = 사실.
- claims:
  - C1 [fact]: 2026-06-08 한미반도체 단일판매·공급계약 공시. 계약금액 **442억(44,200,000,000원)**, 장비 **TC BONDER 4.5 GRIFFIN(HBM4 생산용)**, 계약기간 **~2026-09-02**.
  - C2 [fact]: 계약금액은 **2025 연결매출 5,766억8,461만원의 7.66%**.
  - C3 [fact]: 고객사 SK하이닉스(언론·공시분석 일관, HBM4 증설용). 업계 추정 14~15대(대당 ~30억).
- notes: ★ "442억" 금액·날짜·매출비중 = 공시 의무필드 **사실 확정(A급 사실)**, 단 DART 원문 직접 캡처는 **실패**라 reliability는 A-로 표기. "엔비디아 베라 루빈 연결"은 공시 문구 아님(VERIFY-hanmi와 정합, 해석/2차). 2025 연결매출 5,766억도 공시 기재치(A급 사실).

## [EE-7] Counterpoint — Global DRAM & HBM Market Share Quarterly (1차 데이터)
- url: https://korea.counterpointresearch.com/global-dram-and-hbm-market-share-quarterly/
- type: data (시장조사기관 자체 추적 원자료)
- published: 분기 갱신(최신 Q1 2026 기준) / accessed: 2026-06-15
- reliability: **A** (시장조사 1차 데이터, 매출기준 산정)
- why-this-tier: HBM 점유율 원자료 직접 접근 성공. 기존 ledger S76(메타정보 비어있던 A 항목)을 수치로 채움.
- claims:
  - C1 [fact]: **HBM 점유율(Q1 2026, 매출기준): SK하이닉스 58%, 삼성 21%, 마이크론 21%.** SK는 전년동기 69%에서 하락.
  - C2 [fact]: **DRAM 점유율(Q1 2026): 삼성 38%, SK하이닉스 29%, 마이크론 22%, CXMT 8%, 난야 2%.** 삼성이 SK를 9%p 앞섬.
- notes: ★HBM 점유율 **1차 확정(A)**. 단 분기(Q1 2026)가 최신이라 "2025 연간 점유율"과는 시점 다름 주의. TrendForce 2025연간 추정(SK 59%·삼성/마이크론 각 ~20%)은 별도 B 유지.

## [EE-8] TrendForce — HBM 점유율 2025 추정 (보조, 시점 보완)
- url: https://www.trendforce.com/presscenter/news/20260506-13033.html (기존 S43); 검색종합(TrendForce 2025 HBM)
- type: data (시장조사기관)
- published: 2025~2026 / accessed: 2026-06-15
- reliability: B (연간 추정치·검색종합, 원 보고서 유료)
- why-this-tier: Counterpoint(Q1'26 분기)와 시점 보완용. 2025 연간 SK 59% 추정.
- claims:
  - C1 [estimate]: TrendForce 2025 연간 HBM 점유율 추정 — SK하이닉스 ~59%, 삼성·마이크론 각 ~20%.
  - C2 [estimate]: Q2 2025 시점 추정은 SK 46~49%·삼성 42~45%·마이크론 4~6% 등 출처·시점별 편차 큼.
- notes: 편차 큼 → estimate 태깅 유지(2차). 점유율 A 확정치는 EE-7(Counterpoint Q1'26) 사용 권장.

## [EE-9] HD현대일렉트릭·효성중공업·LS일렉트릭 수주잔고 (3Q25, 언론종합)
- url: https://www.sedaily.com/NewsView/2H0I41MC9B
- type: news (전력기기 빅4 수주잔고 종합)
- published: 2025경(3Q25 기준) / accessed: 2026-06-15
- reliability: B (언론종합 — 회사 IR 분기보고서 원문 직접 캡처 실패)
- why-this-tier: 개별사 수주잔고를 1차로 못 박으려 했으나 각사 DART 분기보고서(동적) 직접 캡처 실패. 서울경제 종합치로 수치 확정, reliability B 유지.
- claims:
  - C1 [fact]: 3Q25말 수주잔고 — **효성중공업 13조8,500억, HD현대일렉트릭 12조4,800억, LS일렉트릭 4조600억, 일진전기 2조6,500억**, 빅4 합산 **33조400억**(5~6년치 일감).
  - C2 [fact]: 효성중공업 멤피스 초고압변압기 증설 $1.57억(~2,300억)/2028, HD현대일렉트릭 앨라배마 1,850억 추가투자/2027 가동.
- notes: 개별 수주잔고는 **1차 확인 실패(회사 IR 원문 미캡처) → 2차(B) 유지.** HD현대일렉트릭 2026 수주목표 $4.222억(~6.11조, +10.5%)은 증권사 분석발 → estimate/2차.

## [EE-10] 이수페타시스 4Q25/2025 실적·고객믹스 (증권사·언론, 1차확인 실패)
- url: https://www.hanaw.com/download/research/FileServer/WEB/industry/enterprise/2026/02/03/ISU_260203.pdf (하나증권); https://www.smedaily.co.kr/news/articleView.html?idxno=296431 (엔비디아 비중); https://www.thelec.kr/news/articleView.html?idxno=19527 (고객사)
- type: vendor (증권사 리포트) + news
- published: 2026-02-03(4Q25 리뷰), 2024-07(엔비디아 비중 stale) / accessed: 2026-06-15
- reliability: B (증권사 리뷰·언론 — 회사 IR/DART 직접 미캡처)
- why-this-tier: 회사 IR 공시페이지(petasys.com/kor/ir) 동적, 분기실적·고객별 비중은 회사가 공식 분리공시하지 않음 → 증권사·언론치로만 확인.
- claims:
  - C1 [fact]: **4Q25 매출 2,987억(YoY +32.1%), 영업이익 565억(YoY +122%, OPM 18.9%)** — 분기 최대(하나증권 리뷰).
  - C2 [fact]: 2025-12부터 주요 고객사향 매출인식 기준 변경(출하→수령), 분기 영향 ~200억.
  - C3 [estimate]: 2025 연간 추정 매출 1조1,098억·영업이익 2,096억(증권사 전망).
  - C4 [estimate/stale]: 엔비디아 매출비중 40.44%(1분기 기준, 2024-07 보도 — STALE), 엔비디아 요구주문 20%만 소화. 고객: 구글·엔비디아·MS·인텔·앤트로픽.
- notes: ★이수페타시스 분기실적·고객믹스 **1차 확인 실패 → 2차(B) 유지.** 고객별 매출비중은 회사 미공시라 1차 불가. 수치는 증권사·언론.

---

## 종합: 1차(A) 확정 vs 2차 유지

### A등급 1차로 확정(승격)
- **SK하이닉스 47.2조 (영업이익) + 매출 97.1조·4Q 19.17조** → EE-1 공식 뉴스룸 **확정(A)**. EE-2 교차.
- **삼성전자 FY25 영업이익 43.6조·4Q 20.1조·DS 4Q 16.4조** → EE-3 공식 뉴스룸 **확정(A)**.
- **NVIDIA 26만 GPU 발표 + 배분 verbatim(정부5/삼성5/SK최대6/현대5/네이버6+)** → EE-4 엔비디아 뉴스룸 **확정(A)**.
- **정부 26만/정부분 5만** → EE-5 korea.kr **확정(A)**.
- **HBM 점유율 SK 58%/삼성 21%/마이크론 21% (Q1'26)** → EE-7 Counterpoint **확정(A)**.
- **한미 442억·계약기간·매출비중 7.66%·2025연결매출 5,766억** → EE-6 공시 의무필드 = **A급 사실**(단 DART 원문 직접 캡처 실패로 reliability A- 표기).

### 1차 확인 실패 → 2차 유지(정직 기록)
- **SK하이닉스 HBM 비중(%)·LTA(장기공급계약)** → 공식 보도자료에 수치 없음. 점유율은 EE-7로 대체, LTA는 2차.
- **이수페타시스 분기실적·고객믹스(엔비디아 40%대 등)** → 회사 미공시, 증권사·언론치만. **2차(B) 유지**(EE-10).
- **HD현대일렉트릭/효성/LS 개별 수주잔고·가이던스** → 회사 IR 분기보고서 원문 직접 캡처 실패. 서울경제 종합치(B) 유지(EE-9).
- **14조원/$10B GPU 딜 금액·단가** → 엔비디아·정부 1차 출처에 없음. 언론 추산, **2차 유지**.
- **삼성 DS부문 FY25 연간 매출/영업이익** → 뉴스룸 분리 미명시, 언론종합(2차).
- **TrendForce 2025연간 HBM 점유율** → 유료보고서·편차 큼, estimate(2차).

### 방식 한계
- DART 동적검색페이지(dsab007) 및 각사 IR 동적페이지(petasys.com 등)는 WebFetch에서 JS 미렌더로 직접 캡처 실패 → 해당 항목은 공시 1차보도/증권사 리뷰로 보수적 대체, reliability를 한 단계 낮춰 표기.
