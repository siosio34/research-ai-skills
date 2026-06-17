# E1 — Vera Rubin DRAM 축소: 수혜주 엔티티 스윕 (Evidence Ledger)

주제: Vera Rubin DRAM 축소 — 악재인가 기회인가 / 서브에이전트: 엔티티 스윕(종목 망라)
accessed: 2026-06-17 / 작성: 2026-06-17

기술 맥락(grading 근거, load-bearing):
- SOCAMM2 = LPDDR5X 기반 탈부착 서버 메모리 모듈, NVIDIA가 메모리 3사와 공동개발. Vera CPU에 다수 슬롯. **와이어본딩(구리)+모듈 PCB**가 핵심 BOM이며 ABF substrate가 아님 → 모듈 PCB(심텍·티엘비)·본딩와이어(엠케이전자)가 직접 수혜, ABF 기판은 제한적.
- HBM4 base-die-on-logic 전환: SK하이닉스는 HBM4 베이스다이를 TSMC 로직공정(N12FFC+ 주력/N5 고성능)에 위탁, 삼성은 자체 4나노 파운드리. → 파운드리(TSMC·삼성파운드리)가 신규 수혜 주체.
- "DRAM 축소" 트리거 = SemiAnalysis(6/4~6/8): NVIDIA가 Vera Rubin NVL72 CPU측 SOCAMM 192GB→96GB(랙당 ~54TB→28TB, -50%) 축소. **HBM4는 불변**(20.7TB, 대역폭 ~3배). LPDDR5X 공급부족으로 랙 출하 가속 목적 해석 우세 — 수요붕괴 아님.

ledger 형식: E1-# / url / type / published / accessed:2026-06-17 / reliability(A-D) / why-this-tier / claims[fact|forecast] / notes

---

## 카테고리 1·2 — 메모리 3사 + SOCAMM2/모듈 PCB·기판

E1-1 / https://news.skhynix.co.kr/mass-production-socamm2-192gb/ / company IR newsroom / published:2026-04-20 / accessed:2026-06-17 / A / SK하이닉스 공식 보도자료(1차) / claims:[fact] SOCAMM2 192GB(1c LPDDR5X) Vera Rubin 최적화 양산 개시; 대역폭 2배+·에너지효율 75%+ vs DDR5 RDIMM / notes: 하이닉스 직접 근거.

E1-2 / https://www.koreaherald.com/article/10721149 / 영자 일간(Korea Herald) / published:2026-04-20 / accessed:2026-06-17 / A / 주류 매체, SK하이닉스 인용 / claims:[fact] SOCAMM2 192GB for Vera Rubin; 메모리 계층 HBM4→SOCAMM→DDR5 RDIMM→CXL / notes: 계층 구조 확인.

E1-3 / https://www.newspim.com/news/view/20260616000058 / 증권사(대신증권) 모닝리포트 relay(뉴스핌) / published:2026-06-16 / accessed:2026-06-17 / B / 브로커리지 분석 매체 relay, 최신 / claims:[forecast] 심텍 2Q'26 OP 465억(+738% YoY), 2026 OP 1,539억(+1,196%), TP 160,000 BUY; [fact] 심텍 NVIDIA SOCAMM2에 삼성·SK·Micron 전부와 참여 / notes: 심텍 실적 thesis. 수치는 forecast.

E1-4 / https://www.thelec.kr/news/articleView.html?idxno=52980 / 전문 trade press(디일렉) / published:2026-03-03 / accessed:2026-06-17 / A / 고신뢰 반도체 trade / claims:[fact] 티엘비(TLB) SOCAMM2 기판 퀄 메모리 3사 중 2곳 통과(2026-02); [forecast] Q4'26 매출화, 2027 매출 ~20%, ASP ~5배 server board, 400억 capex 베트남 / notes: TLB 직접 근거 최강.

E1-5 / https://www.etnews.com/20260529000206 / 전자신문 citing 메리츠증권 / published:2026-05-29 / accessed:2026-06-17 / B / 주류+브로커리지 / claims:[fact] 코리아써키트(007810) FC-BGA+SoCAMM/LPDDR 기판 동시공급 가능 유일 국내사; [forecast] 메리츠 TP 112k→160k, OP +131.4%(2026)/+59.6%(2027) / notes: 코리아써키트 thesis.

E1-6 / https://stockstalker.co.kr/socamm/ / 리테일 테마주 블로그 / published:undated(2025~26) / accessed:2026-06-17 / D / 1차 출처 없음, 티커 나열 / claims:[narrative] SOCAMM 관련주 TOP10: 원익홀딩스·레이크머티리얼즈·에이팩트·마이크로컨텍솔·심텍홀딩스·쓰리에이로직스·디아이 등 / notes: 테마 flag 용도만. 저신뢰.

E1-7 / https://damnang2.substack.com/p/vera-rubins-dram-cut-in-half-is-the / 애널리스트 substack(SemiAnalysis relay) / published:2026-06-08 / accessed:2026-06-17 / B / 독립 분석, 2차 / claims:[fact] NVIDIA Vera Rubin NVL72 CPU측 SOCAMM 192→96GB(~54TB→28TB, -50%); HBM4 불변(20.7TB, 대역폭 ~3배); [forecast] LPDDR5X 부족→랙 출하 가속 목적, 수요붕괴 아님 / notes: "악재 vs 기회" 프레이밍 핵심.

E1-8 / https://wccftech.com/micron-volume-production-hbm4-gen6-ssds-socamm2-nvidia-vera-rubin-platform/ + investors.micron.com / 테크 프레스 + IR / published:2026-06 / accessed:2026-06-17 / A / Micron 공식 발표 광범위 보도 / claims:[fact] Micron 36GB HBM4 12H·PCIe Gen6 SSD·192GB SOCAMM2 Vera Rubin용 volume production; 대역폭 2.3배·전력효율 +20% vs HBM3E / notes: Micron 직접 근거.

E1-9 / techtimes/videocardz (Jensen Huang Seoul) / published:2026-06-02 & 06-05 / accessed:2026-06-17 / B / 주류 테크 프레스 / claims:[fact] 삼성·SK·Micron 3사 모두 HBM4 공급사 퀄 확정, Q3'26 출하; [forecast] 할당 SK 60~70%·삼성 25~30%·Micron 잔여 / notes: 3사 직접 확인.

E1-10 / https://www.thelec.kr/news/articleView.html?idxno=56922 / 디일렉 / published:2026-05-20 / accessed:2026-06-17 / A / trade press / claims:[fact] 대덕전자 AI 기판 8,000억+ 투자(FC-CSP/FC-BGA/MLB) AI서버向; SOCAMM2/HBM4 명시 없음 / notes: 대덕전자 간접 강등 근거.

E1-11 / https://www.theviewers.co.kr (기업탐방 심텍) / published:2025-09-25 / accessed:2026-06-17 / B / 기업 프로필 / claims:[fact] 심텍 = SOCAMM 메모리 3사 전부 first-vendor 지위 유일, 모듈 PCB+기판; 고객 삼성·SK·Micron+ASE/Amkor/JCET / notes: 심텍 직접 근거 최강.

E1-12 / news.nate.com (해성디에스, SK증권) 2025-12-17 + kbthink 2026-02-13 / 브로커리지 relay / published:2025-12~2026-02 / accessed:2026-06-17 / C / 다소 오래됨, 간접 / claims:[fact] 해성디에스 DDR4/DDR5 패키지기판+리드프레임; [forecast] LPDDR/GDDR 퀄 진행, SOCAMM2 확정 수주 없음 / notes: 해성디에스 간접/테마.

---

## 카테고리 3·4 — 테스트·검사·소켓 + HBM4 TSV·본딩

E1-13 / https://www.thelec.kr/news/articleView.html?idxno=50886 / 디일렉 / published:2026-01-14 / accessed:2026-06-17 / A / 수주 금액·일자 구체 / claims:[fact] SK하이닉스 HBM TC본더 발주: 한미반도체 96억·한화세미텍 동급, ~6대 청주 2026-04-01 납기; ASMPT 7세트(~300억) 다변화; TC+하이브리드 dual-track HBM4E까지 / notes: 본더 3파전 핵심.

E1-14 / https://www.datatooza.com/article/...80 / 분석(리테일성) / published:2026-06-11 / accessed:2026-06-17 / C / 테마성, 고객 미확인 / claims:[fact] 고영 SOCAMM2 검사장비 수주 최초; [forecast] 고객 SK하이닉스 추정 "추가확인 필요" / notes: 고영 고객 미공개.

E1-15 / https://www.venturesquare.net/1074761 / 뉴스/PR / published:2026-04-08 / accessed:2026-06-17 / B / 스타트업/IPO 프레스 / claims:[fact] 아테코(Ateco, 비상장) NVIDIA Vera Rubin용 SOCAMM2 ATE 테스트 핸들러 양산 납품; IPO 추진(미래/IBK) / notes: NVIDIA 직접 고객, 비상장.

E1-16 / https://www.straightnews.co.kr/...294276 / 분석 / published:2026-02-05 / accessed:2026-06-17 / B / claims:[fact] TC본더 점유율 Q3'25 한미 71.2%·세메스 13.1%·한화 3.2%; 한화 SK하이닉스 HBM4 ~9억 수주(2026-01, 한미와 parity); 특허소송 구두변론 2026-04-09; [forecast] 한미 wide TC본더·하이브리드 2027말; 한화 2세대 하이브리드 출하 / notes: 본더 점유율·소송.

E1-17 / https://www.ebn.co.kr/...1653348 / 뉴스 / published:2025-02-27 / accessed:2026-06-17 / A / 고객 명시 공시성 / claims:[fact] ISC SOCAMM 러버타입 소켓 완성, 삼성·SK하이닉스·Micron 공급; 오킨스·마이크로컨텍솔 핀타입→러버 전환 / notes: ISC 직접 근거.

E1-18 / https://www.pinpointnews.co.kr/...431050 / 분석 / published:2026-02-21 / accessed:2026-06-17 / B / claims:[fact] 오킨스전자 HBM/SOCAMM 테스트소켓·포고핀 성장 진입; [forecast] 2026E 매출 1,405억·OP 207억 / notes: 오킨스 실적연동.

E1-19 / https://www.datanews.co.kr/...143548 / 뉴스 / published:2026(Q1) / accessed:2026-06-17 / B / claims:[fact] 2025 TC본더 수주: 한화 805억 > 한미 536억; 한미 글로벌 71.2%(12월); [forecast] 하이브리드본더 HBM4E(7세대)·HBF / notes: 한화 수주액 한미 추월.

E1-20 / https://zdnet.co.kr/view/?no=20260610151635 / 뉴스 / published:2026-06-10 / accessed:2026-06-17 / A / claims:[fact] 한화세미텍 SK하이닉스 HBM4(6세대) TC본더 공급 확정 / notes: 한화 HBM4 직접 근거.

E1-21 / https://www.thelec.kr/...45188 + nate 2026-04-19 / 뉴스 / published:2026-04-19 / accessed:2026-06-17 / A / claims:[fact] ASMPT HBM4 12단 TC본더 다수 수주, SK하이닉스 +7세트(헤드 2개); [forecast] TC본더 시장 $759M→$1.6B(2028, ~30%/yr), ASMPT TC 매출 +146% YoY; 삼성 ASMPT+BESI 하이브리드 검토 / notes: ASMPT 직접 근거.

E1-22 / digitaltoday/pinpointnews (이오테크닉스) / published:2024~2026 / accessed:2026-06-17 / B / claims:[fact] 이오테크닉스 HBM 패키징용 레이저 다이싱·마킹·드릴링; [forecast] 기계식 대비 점유율 확대 / notes: 이오테크닉스 실적연동.

E1-23 / alphasquare market-report (인텍플러스, iM증권) / published:2026-01-05 / accessed:2026-06-17 / B / claims:[fact] 인텍플러스 후공정 3D 외관검사·HBM 검사; [forecast] 핵심 모멘텀=대만 CoWoS 검사 진입(H1'26 말 가시성) — SOCAMM 아님 / notes: SOCAMM 직접 아님, 테마 flag.

E1-24 / nate 2026-03-04 (엑시콘) / 뉴스 / published:2026-03-04 / accessed:2026-06-17 / A / claims:[fact] 엑시콘 삼성과 302억 테스트장비(CLT+SSD Tester) 계약(2026-02-27~12-31); SOCAMM2 명시 없음 / notes: 실적연동, SOCAMM2 직결 과대평가 주의.

---

## 카테고리 5·6·7·8 — 패키징/소재 + 파운드리 + 장비 + 글로벌

E1-25 / https://www.businesspost.co.kr/BP?command=article_view&num=433678 / 언론 / published:2026-03-23 / accessed:2026-06-17 / B / 업계 정통 익명소스 / claims:[fact] SK하이닉스 HBM4 베이스다이 TSMC 12나노 제조; 삼성 자체 4나노 베이스다이(AMD향 포함); [forecast] 메모리→파운드리 경쟁 전이 / notes: 파운드리 신규 수혜 근거.

E1-26 / https://www.thefairnews.co.kr/articleView.html?idxno=77775 / 언론(심층) / published:2026-05-25 / accessed:2026-06-17 / B / 종목 명시·특허 분석 / claims:[fact] HBM4 후공정/검사 국산화 수혜: 한미반도체·한화세미텍·와이씨·디아이·고영; [forecast] AMAT/BESI/ASMPT 원천특허가 운명 결정 / notes: 후공정 종목 분류.

E1-27 / https://www.thefairnews.co.kr/articleView.html?idxno=73719 / 언론 / published:2026 초 / accessed:2026-06-17 / B / claims:[fact] 전공정 증착/식각 섹터: 원익IPS·주성엔지니어링·유진테크 / notes: 장비 섹터 분류.

E1-28 / https://www.mt.co.kr/...2026060408500519308 / 언론 / published:2026-06-04 / accessed:2026-06-17 / B / 회사 기대감 인용 / claims:[fact] 엠케이전자 본딩와이어=LPDDR5X/SOCAMM2 패키징 필수소재; [forecast] LPDDR5X 확산시 수요증가 / notes: 엠케이전자 실적연동.

E1-29 / https://www.kedglobal.com/...ked202506100008 / 영문 언론 / published:2025-06-10 / accessed:2026-06-17 / B / NVIDIA 인증 보도 / claims:[fact] Micron NVIDIA SOCAMM 양산인증 최초 획득(삼성·하이닉스 미인증 시점), 서버당 4모듈/256 DRAM / notes: Micron 선행.

E1-30 / trendforce 2026-04-20 ; videocardz / 시장조사/언론 / published:2026-04-20 / accessed:2026-06-17 / A / 1차 발표 추적 / claims:[fact] SK하이닉스 192GB SOCAMM2 1c 양산(Rubin); 삼성 3월 양산; Micron 256GB 샘플 / notes: 3사 양산 타임라인.

E1-31 / https://www.rambus.com / businesswire 20260422 / 기업 보도자료 / published:2026-04-22 / accessed:2026-06-17 / A / 1차 IR / claims:[fact] Rambus SOCAMM2 서버모듈 칩셋(SPD Hub+전압레귤레이터) 9.6Gb/s 출시 / notes: 모듈 필수 컨트롤러, 글로벌.

E1-32 / news1.kr/6067482 ; heraldcorp 10766689 / 언론 / published:2026-06-11 / accessed:2026-06-17 / B / 수주 보도 / claims:[fact] 한미반도체 SK하이닉스 442억 HBM4 TC본더 4.5 그리핀 계약; 한화세미텍 3·5월 805억 수주 / notes: 한미·한화 HBM4 수주 갱신.

E1-33 / bloter.net/articleView?idxno=654467 ; nate 20250217 / 언론 / published:2025-02~2026 / accessed:2026-06-17 / B / claims:[fact] 에이팩트 SOCAMM2 모듈 테스트장비 상반기 설치, 삼성/SK하이닉스 협력사 / notes: 에이팩트 실적연동.

E1-34 / creditnews.kr/articleView?idxno=2116 / 언론 / published:2026 / accessed:2026-06-17 / B / claims:[fact] 주성엔지니어링 ALD 글로벌 4위, HBM 적층 박막 핵심공급사 / notes: 주성 실적연동.

E1-35 / infotechlead.com/...96467 ; techflow flash / 영문 언론 / published:2026-06 / accessed:2026-06-17 / C / 본문 미확보, 헤드라인만 / claims:[fact/주장] NVIDIA Vera Rubin SOCAMM 용량 축소(55TB→28TB 루머), LPDDR5X 공급부족, MU 하락 / notes: 루머성, E1-7과 교차.

E1-36 / asiae.co.kr/...2026052909502637795 / 언론 / published:2026-05-29 / accessed:2026-06-17 / B / 사정기관 / claims:[fact] 엠케이전자·엘티메탈·덕산하이메탈 소재 담합 의혹 압수수색 / notes: 소재주 리스크 flag.

E1-37 / techtimes 20260602 ; nvidia dev blog ; digitimes 20260609 / 언론/1차 / published:2026-06-02 / accessed:2026-06-17 / A / GTC 확정 / claims:[fact] Vera Rubin 풀생산, HBM4 공급사 삼성·SK·Micron 확정, 삼성 HBM4 선출하 / notes: 3사 HBM4 확정.

---

## 데이터 공백 (추가확인 필요)
1. 고영 SOCAMM2 검사장비 PO 고객사·금액(공식공시 없음, C급).
2. 네패스·하나마이크론·SFA의 SOCAMM2 모듈조립 실수주 여부.
3. 글로벌 OSAT(ASE/Amkor)의 SOCAMM2 조립 배정.
4. SOCAMM 용량 축소(192→96GB)의 모듈 개수 영향 — 개수까지 줄면 심텍·티엘비 하향 위험.
