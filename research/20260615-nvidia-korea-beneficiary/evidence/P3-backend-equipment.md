# P3 — 반도체 후공정·장비·소재 (Evidence Ledger)

기준일/accessed: 2026-06-15. 관점: HBM/AI칩 밸류체인 한국 장비·소재·부품사 수혜 연결고리 검증.
신뢰도: A=원문공시/IR, B=주류 산업지·통신사 1차취재, C=일반매체/2차, D=벤더주장·독립검증 없음/투자블로그.

---

## [P3-1] 한미반도체, SK하이닉스 442억 HBM4 TC본더 첫 공급 (디일렉)
- url: https://www.thelec.kr/news/articleView.html?idxno=57772
- type: 산업전문지(디일렉)
- published: 2026-06-08 / accessed: 2026-06-15
- reliability: B / why-this-tier: 디일렉은 반도체 후공정 전문 1차취재 매체. 공시 기반 수치이나 대수·납기는 매체 해석.
- claims:
  - C1 [fact]: 한미반도체가 SK하이닉스에 442억원 규모 'TC본더 4.5 그리핀' 공급 계약 체결. 설치처는 "SK하이닉스 청주 후공정 패키징 테스트(P&T) 공장".
  - C2 [fact]: 용도는 HBM4 생산공정. 해당 HBM4는 "엔비디아 AI 연산 플랫폼 베라 루빈(Vera Rubin)"에 탑재.
  - C3 [fact]: 계약금액은 한미반도체 지난해 연결 매출의 약 7.6% 수준. 2026-01에 96억원 규모 선행 공급계약 존재.
  - C4 [fact]: 경쟁사로 한화세미텍 언급(하이브리드 본딩 통합시스템 공급).
- contradicts: 없음
- notes: 엔비디아(베라 루빈)→SK하이닉스 HBM4→한미 TC본더로 이어지는 **명시적 직접 연결고리**. P3에서 매출 연결이 가장 강한 사례.

---

## [P3-2] SK하이닉스 수주 한미반도체 "2분기부터 실적 개선" (파이낸셜뉴스)
- url: https://www.fnnews.com/news/202606081356395082
- type: 종합경제지
- published: 2026-06-08 / accessed: 2026-06-15
- reliability: B / why-this-tier: 주류 경제지, 공시+증권사 추정 인용. 전망치는 증권사 추정(C급 성격).
- claims:
  - C1 [fact]: 442억원 TC본더(그리핀) 계약, 납기 2026-09-02. 1월 96억원 대비 약 4.6배.
  - C2 [estimate]: 상상인증권 정민규 연구원 — 2분기 매출 2,276억원·영업이익 1,103억원, "1분기 대비 V자 반등", 이익률 48% 전망.
  - C3 [fact]: 올해 SK하이닉스와의 두 번째 공시 계약.
- contradicts: 1분기 실적쇼크(P3-3)와 대비 — 수주는 견조하나 매출 인식 시차 존재.
- notes: 전망치 자체는 벤더/증권사 주장 → 실적 확인 전까지 estimate 태깅.

---

## [P3-3] 한미반도체, HBM 열압착 70%+ 점유·시총 19.4조·1분기 쇼크 (한국경제)
- url: https://www.hankyung.com/article/2026022391801
- type: 종합경제지
- published: 2026-02-23 / accessed: 2026-06-15
- reliability: B / why-this-tier: 주류 경제지 산업기획. 시총·점유율 수치, 단 점유율은 업계 통용치.
- claims:
  - C1 [fact]: 한미반도체 시총 19조4,436억원(2026-02-23 기준, 1년 전 8조원대 대비 +131%), 영업이익률 40%+.
  - C2 [fact]: 한미반도체 HBM 열압착(TC본더) 장비 시장 70%+ 점유.
  - C3 [fact]: 리노공업 시총 3조179억→7조3,240억(+140%); 이오테크닉스 시총 4조5,336억.
  - C4 [fact]: 원익IPS — "4세대 HBM용 웨이퍼 증착장비 공급사", 시총 1조847억→5조5,907억(1년).
  - C5 [context]: "반도체 경쟁축이 미세화가 아닌 3차원 패키징·적층으로 이동" → 후공정 병목 부각.
- contradicts: 없음(시총은 테마+실적 혼재 — 단순테마 vs 실수주 구분 필요).
- notes: 1분기 영업익 85억(쇼크) 보도 별건 존재(daum.net/v/20260518101916356, stale 주의).

---

## [P3-4] 한미반도체 "국내외 HBM4 본더 전량 수주 자신"·하이브리드본딩 로드맵 (ZDNet)
- url: https://zdnet.co.kr/view/?no=20250730154252
- type: IT전문지
- published: 2025-07-30 / accessed: 2026-06-15 / **다소 stale(11개월 전, 로드맵 발언)**
- reliability: C / why-this-tier: 회사 IR 발언 인용 多 → 벤더주장 성격.
- claims:
  - C1 [vendor-claim]: 주요 HBM 고객사의 모든 HBM4용 TC본더 수주 자신.
  - C2 [vendor-claim]: 하반기 20단 이상 고적층 HBM5/HBM6 대응 '와이드 TC본더' 출시 예정.
  - C3 [vendor-claim]: 하이브리드 본딩 — 고객사와 장비 공동개발, 16단+ 초고적층 대비 핵심모듈 개발 중. HBM4·4E부터 플럭스리스 본딩 적용 전망.
  - C4 [fact]: 인천에 1,000억원 투자, 연면적 4,415평 하이브리드 본더 공장(2026년 말 완공 목표).
- contradicts: 하이브리드본딩 양산 시점은 미확정 — 현재는 TC본딩이 주력. 하이브리드는 미래 옵션.
- notes: 벤더주장 다수 → D~C. P3-1이 일부(HBM4 본더 수주) 부분 검증.

---

## [P3-5] 에이직랜드 2025년 매출 728억·영업손실 276억, 2026 글로벌 수주 (파이낸스스코프)
- url: https://www.finance-scope.com/article/view/scp202603130006
- type: 금융매체
- published: 2026-03-13 / accessed: 2026-06-15
- reliability: C / why-this-tier: 실적은 공시 기반이나 매체 2차정리, 수주 세부 비공개.
- claims:
  - C1 [fact]: 에이직랜드 2025 매출 728억원, 영업손실 276억원(적자).
  - C2 [fact]: 2026-01 약 254억원 스토리지 컨트롤러 양산계약; 2월 브레인칩(BrainChip) 신규개발계약; 3월 말레이시아 고객사 신규계약.
  - C3 [fact]: **엔비디아·TSMC 직접 언급 없음** — 회사는 "양산 전환 준비 한 해"로 설명.
- contradicts: 시장은 'TSMC VCA·엔비디아 ASIC 수혜'로 보지만 실적은 적자·고객 비공개 → **테마성 > 실수주 검증** 영역.
- notes: 에이직랜드는 국내 유일 TSMC VCA(가치사슬협력사) 디자인하우스로 알려짐(별건). 엔비디아 직접 매출 연결고리 미확인.

---

## [P3-6] 가온칩스 2025 매출 685억(-29%)·영업손실 167억, 2나노 최초수주 (복합)
- url: https://wealthmoa.com/gaonchips-399720-stock-forecast-2026/ ; https://news.nate.com/view/20250217n03801
- type: 투자블로그/통신사
- published: 2026 추정/2025-02-17 / accessed: 2026-06-15
- reliability: D(블로그)~C(뉴스핌) / why-this-tier: 실적수치 블로그 출처 → 공시 재확인 필요.
- claims:
  - C1 [fact-needs-verify]: 가온칩스 2025 매출 685.1억원(-29% YoY), 영업손실 167.2억원.
  - C2 [fact]: 2024년 2나노 공정개발 완료·첫 수주, "공식 2나노 수주 최초 글로벌 디자인하우스".
  - C3 [fact]: 3나노 이하 매출비중 2023년 0%→2024년 약 25%.
- contradicts: 2나노 리더십(미래)과 2025 적자(현재) 괴리. 삼성 파운드리 생태계 의존(엔비디아는 TSMC 중심).
- notes: 가온칩스=삼성 파운드리 진영, 에이직랜드=TSMC 진영. 엔비디아 직접 수혜는 둘 다 **간접·미검증**.

---

## [P3-7] 파두 2025 매출 924억(+2배↑), Gen6·데이터센터 SSD (파두 IR)
- url: https://ir.fadu.io/news/400
- type: 회사 IR 공시
- published: 2026-02-12 / accessed: 2026-06-15
- reliability: A / why-this-tier: 회사 IR 공식 발표(실적 사실), 단 전망·해석은 회사주장.
- claims:
  - C1 [fact]: 파두 2025 연결 매출 924억원, 전년 대비 2배+ 증가.
  - C2 [fact]: 4분기 Gen6 컨트롤러 마지막 개발비 110억 집행 → 연간 600억원대 적자.
  - C3 [fact]: 컨트롤러 매출비중 2024 약 55%→2025 약 70%로 상승(수익성 개선).
  - C4 [company-claim]: 엔비디아의 'AI 데이터센터 추론용 스토리지 수요 확대' 언급을 성장동력으로 인용.
- contradicts: 매출 급증 vs 대규모 적자 병존. 엔비디아 직접 납품 아님 — 데이터센터 eSSD 시장 수혜(간접).
- notes: 별건 — 컴퓨텍스 Gen6 공개·누적수주 3,000억 돌파 보도(goodkyung.com). 2026.2초 이미 305억 우주항공 SSD 수주.

---

## [P3-8] 이오테크닉스, HBM·AI 레이저 장비 매출 반등 (핀포인트뉴스)
- url: https://www.pinpointnews.co.kr/news/articleView.html?idxno=356786
- type: 산업매체
- published: 2025-07-03 / accessed: 2026-06-15 / **다소 stale(약 1년 전)**
- reliability: C / why-this-tier: 회사 관계자 코멘트 중심, 매출수치 미제시.
- claims:
  - C1 [fact]: 이오테크닉스 장비를 삼성전자·SK하이닉스 외 TSMC·UMC·YMTC 등에 공급.
  - C2 [vendor-claim]: "HBM·고대역폭 패키지 라인 증설로 초정밀 마킹 기술 필수화 → 수혜 본격화".
  - C3 [vendor-claim]: 마킹·디싱·커팅 장비. "수요 살아날수록 고정비 부담 감소·수익성 개선 구조".
- contradicts: 구체 매출·HBM 노출 비중 미제시 → 연결고리 정성적.
- notes: 이오테크닉스의 HBM 연결은 레이저 마킹/그루빙 등 보조공정. 한미 대비 직접성 약함.

---

## [P3-9] 리노공업·이오테크닉스 HBM 테스트소켓·수율 수혜 (한국경제, P3-3 동일기사 보강)
- url: https://www.hankyung.com/article/2026022391801
- type: 종합경제지
- published: 2026-02-23 / accessed: 2026-06-15
- reliability: B
- claims:
  - C1 [fact]: 리노공업 — 초정밀 접촉핀(테스트핀) 세계 1위, 시총 +140%.
  - C2 [context]: 테스트소켓 세계시장 ISC·리노공업이 석권(별건 한경 202412222464i).
- contradicts: 없음
- notes: 리노공업은 AI칩 테스트 단계 노출(번인/파이널 테스트 소켓·핀). HBM 직접보다 AI 로직칩 테스트 수혜.

---

## [P3-10] AI 필수품 HBM 테스트소켓, ISC 양산 임박 (한국경제)
- url: https://www.hankyung.com/article/202412222464i
- type: 종합경제지
- published: 2024-12-22 / accessed: 2026-06-15 / **stale(1.5년 전)**
- reliability: C / why-this-tier: 양산 '임박' 시점 기사 → 현재 진행상황 재확인 필요.
- claims:
  - C1 [fact]: HBM 테스트소켓 시장에서 ISC·리노공업이 세계시장 주도.
  - C2 [forward-looking]: ISC HBM 테스트소켓 양산 임박(2024년 말 시점).
- contradicts: 없음
- notes: stale — 2026 양산 실적으로 검증 필요(open follow-up).

---

## [P3-11] 주성엔지니어링, ALD 세계 4위·HBM 핵심공급사 부상 (한국신용신문)
- url: https://www.creditnews.kr/news/articleView.html?idxno=2116
- type: 금융매체
- published: 2025년(추정)/ accessed: 2026-06-15
- reliability: C / why-this-tier: 테마성 기획, 점유율 인용.
- claims:
  - C1 [fact]: 주성엔지니어링 2024 기준 세계 ALD 장비 점유율 4위.
  - C2 [theme]: HBM 수요급증의 '숨은 수혜주'로 부각.
- contradicts: P3-12 — 2025 3분기 누적 영업익 -54%(HBM 라인 초기엔 기존설비 이전 중심, 신규 발주 거의 없음).
- notes: 증착장비(ALD)는 HBM DRAM 전공정 노출. 후공정 아님. 단순테마 성격 강함.

---

## [P3-12] 원익IPS·주성·유진테크 ALD 수주 믹스 개선, 주성 영업익 -54% (EBN/59초경제/SK증권)
- url: https://www.ebn.co.kr/news/articleView.html?idxno=1711212 ; https://www.sks.co.kr/data1/research/qna_file/20240826143929688_0_ko.pdf
- type: 산업매체/증권사 리포트
- published: 2025~2026 / accessed: 2026-06-15
- reliability: C(EBN)~B(SK증권 리포트) / why-this-tier: 증권사 리포트는 1차분석이나 발행일 오래됨(2024-08).
- claims:
  - C1 [fact]: 주성엔지니어링 2025 3분기 누적 영업익 전년比 -54%(HBM 라인 투자 초기 기존설비 이전 중심, 신규 발주 적음).
  - C2 [estimate]: 주성 PER 25.1배 < 원익IPS 42.3배 < ASM 35.4배 < TEL 32.2배.
  - C3 [forward-looking]: 원익IPS "수주 업사이클 시작", 中 디스플레이 단독수주+메모리 훈풍.
- contradicts: P3-11(수혜주) vs 실적 부진 — HBM 증착장비 수혜는 **선반영/기대** 단계.
- notes: 전공정 증착장비군은 HBM CAPEX 사이클 레버리지이나 직접 엔비디아 연결 약함.

---

## [P3-13] 2025년 젠슨 황 방한·APEC 경주 한국 AI 이니셔티브 (나무위키/뉴스핌/ZDNet)
- url: https://namu.wiki/w/2025년_젠슨_황_방한 ; https://zdnet.co.kr/view/?no=20260530000339
- type: 위키/IT전문지
- published: 2025-10~2026-05 / accessed: 2026-06-15
- reliability: C(위키 종합)~B(ZDNet)
- claims:
  - C1 [fact]: 2025-10-30 젠슨 황 방한, 10-31 APEC CEO 서밋. 블랙웰 GPU 26만장(약 14조원) 한국정부·삼성·SK·현대차·네이버클라우드 우선공급 '한국 AI 이니셔티브' 발표.
  - C2 [fact]: 젠슨 황 2026-05말~6월 재방한(7개월만).
- contradicts: 발표는 GPU 공급·시스템 중심 — 후공정 장비사(한미 등) 직접 계약은 발표 내용에 없음(파생 수혜).
- notes: APEC 발표의 직접 수혜는 삼성/SK/현대/네이버. 후공정 장비사는 SK하이닉스 HBM 증산 → 한미 TC본더 발주로 이어지는 **2차 파생** 경로.

---

## [P3-14] HBM4·AI 특수, 이오테크·리노공업 뭉칫돈 / 한미 10조 클럽 (한국경제, P3-3 계열)
- url: https://www.hankyung.com/article/2026022391801
- type: 종합경제지
- published: 2026-02-23 / accessed: 2026-06-15
- reliability: B
- claims:
  - C1 [fact]: 삼성전자 4세대 HBM(HBM3E) 양산 성공 보도와 함께 관련 후공정·테스트 종목 주가 동반 상승.
- contradicts: 주가 동반상승=테마 동조화. 개별 수주 확인 필요.
- notes: 섹터 로테이션/테마 동조 증거. P3-1(개별 수주)와 대비.

---

## [P3-15] 파두 단일고객 의존·글로벌 확장, AI 데이터센터 eSSD (이코노믹리뷰/딜사이트)
- url: https://www.economicreview.kr/news/articleView.html?idxno=60241 ; https://dealsite.co.kr/articles/151374
- type: 경제매체
- published: 2025~2026 / accessed: 2026-06-15
- reliability: C
- claims:
  - C1 [fact]: 파두는 '단일 고객사' 의존 구조를 벗고 데이터센터·eSSD로 글로벌 확장 추진.
  - C2 [fact]: 3분기 매출 2.5배↑ — AI 데이터센터용 SSD 수요 급증.
- contradicts: 엔비디아 직접 고객 아님 — AI 인프라 확산의 간접 수혜.
- notes: 파두 연결고리는 'AI 서버 스토리지' 테마. 엔비디아 GPU와 직접 BOM 관계 아님.
