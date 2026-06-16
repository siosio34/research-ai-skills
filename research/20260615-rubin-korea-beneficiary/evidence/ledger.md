# 통합 증거 원장 (Consolidated Ledger) — 글로벌 S# ID

기준일 2026-06-15. 24개 perspective/sweep/verify 파일에서 인용 빈도순으로 병합. 등급: A=1차검증가능, B=권위적이나 자기이해/2차, C=커뮤니티/블로그, D=마케팅/출처불명. (해당 perspective의 로컬 ID는 `was:`로 추적 가능.)

## 충돌 테이블 (핵심)
| 질문 | 주장 A | 주장 B | 해소 |
|---|---|---|---|
| 내한 시점·26만 GPU | "2026-06 방한 때 26만장 발표" (다수 매체 뭉뚱그림) | 26만장은 2025-10-31 APEC 경주 발표(블랙웰), 2026-06 방한은 HBM4 퀄·SK파트너십·네이버 1GW | **B 채택** [S30,S31] — 두 이벤트 분리 |
| 내한 전후 낙폭 | "SK·삼성 -25% 동반조정" | 고점대비 약 -18~19%, 6/5~6/8 누적; 삼성 6/5 종가 32.9만(-6.4%) | **B 채택** [S41] — 과장 정정 |
| 디아이 웨이퍼테스터 | "998억 단일수주" | 997억(1월)+962.5억(3월)=누적 1,960억 | **B 채택** [S22] |
| 두산 CCL 루빈 | "루빈 단독공급" | "단독 유력"(EMC 탈락 기반 전망), 확정 아님 | **B 채택** [S26] |
| 삼성전기 | "주가가 목표가 추월" | 주가 174만 < TP(신한200/DB300); +300%는 목표가 상승률 혼동 | **B 채택** [S42] |
| HBM4 대역폭 | 13 TB/s | 22 TB/s (Rubin Ultra/세대 표기차) | 미해소 — 보고서서 양수치 병기 |

## A급 (1차/검증가능)
- **[S1]** Inside the NVIDIA Rubin Platform: Six New Chips, One AI Supercomputer — https://developer.nvidia.com/blog/inside-the-nvidia-rubin-platform-six-new-chips-one-ai-supercomputer/ · vendor/docs · 2026-01-05 · A · Rubin 확정 사양 SSOT(2다이, 336B Tr, TSMC 3nm, NVFP4 50PF, HBM4 288GB 8스택, Vera 88코어). was:P1-1
- **[S2]** NVIDIA Scaling AI Factories with Co-Packaged Optics — https://developer.nvidia.com/blog/scaling-ai-factories-with-co-packaged-optics-for-better-power-efficiency/ · vendor/docs · 2025-03 · A · CPO=scale-out 스위치(Quantum-X/Spectrum-X) 한정. was:P1-8/E2-S18
- **[S3]** NVIDIA Silicon Photonics product page — https://www.nvidia.com/en-us/networking/products/silicon-photonics/ · vendor · 2026 · A · Spectrum-X Photonics 200G/lane CPO 1차. was:P5
- **[S4]** NVIDIA Newsroom: South Korea AI Infrastructure — https://nvidianews.nvidia.com/news/south-korea-ai-infrastructure · vendor · 2025-10-31 · A · 26만+ GPU '한국 AI 인프라 이니셔티브' 1차 발표문(forward-looking). was:P8
- **[S5]** NVIDIA Newsroom: SK Telecom AI Infrastructure — https://nvidianews.nvidia.com/news/sk-telecom-ai-infrastructure · vendor · 2025-10 · A · SKT 소버린/AI팩토리 파트너십 1차. was:P8/P9
- **[S6]** SK하이닉스 뉴스룸: 2026 시장 전망 — https://news.skhynix.co.kr/2026-market-outlook/ · vendor · 2026 · A · HBM 슈퍼사이클·HBM4 일정 1차. was:P2-E4
- **[S7]** NAVER Corp 보도자료(AI 인프라/AI팩토리) — https://www.navercorp.com/media/pressReleasesDetail?seq=10034339 · vendor · 2026 · A · 네이버 글로벌 AI팩토리·정부 GPU. was:E4-S2
- **[S8]** NVIDIA 블로그(KR): NAVER AI Infrastructure — https://blogs.nvidia.co.kr/blog/naver-ai-infrastructure/ · vendor · 2026 · A · 네이버 협력 1차. was:P8
- **[S9]** NVIDIA Blog: Korea AI APEC CEO Summit — https://blogs.nvidia.com/blog/korea-ai-apec-ceo-summit/ · vendor · 2025-10-31 · A · APEC 발표 1차. was:P10
- **[S10]** NVIDIA: New Era in DC Networking with Silicon Photonics — https://developer.nvidia.com/blog/a-new-era-in-data-center-networking-with-nvidia-silicon-photonics-based-network-switching/ · vendor/docs · 2025 · A · 광 스위치 1차. was:P5
- **[S11]** 삼성전기 뉴스룸(FC-BGA/MLCC) — https://m.samsungsem.com/global/newsroom/news/view.do?id=8382 · vendor · 2026 · A · FC-BGA·MLCC 1차. was:P4-S1
- **[S12]** SK Telecom Newsroom(피지컬AI/제조) — https://news.sktelecom.com/225819 · vendor · 2026-06 · A · GTC 키노트 제조 피지컬AI 파트너 1차. was:P9

## B급 (권위적/2차) — Rubin 사양·로드맵
- **[S13]** Nvidia's Vera Rubin platform in depth — Tom's Hardware — https://www.tomshardware.com/pc-components/gpus/nvidias-vera-rubin-platform-in-depth-inside-nvidias-most-complex-ai-and-hpc-platform-to-date · news · 2026 · B · 심층 사양. was:P1-2
- **[S14]** Rubin Ultra NVL576 Kyber 600kW — DataCenterDynamics — https://www.datacenterdynamics.com/en/news/nvidias-rubin-ultra-nvl576-rack-expected-to-be-600kw-coming-second-half-of-2027/ · news · 2026 · B · 600kW 랙 2027 H2. was:P1-3
- **[S15]** Huang Shares NVIDIA Roadmap: NVL1152, Scale-Up CPO — HPCwire/AIwire — https://www.hpcwire.com/aiwire/2026/03/18/huang-shares-nvidia-roadmap-showing-more-chips-nvl1152-scale-up-cpo/ · news · 2026-03-18 · B · scale-up CPO=Feynman 2028. was:P1-6
- **[S16]** NVIDIA 3.2Tbps/1152-GPU optical network — Counterpoint — https://korea.counterpointresearch.com/nvidia-3-2tbps-1152-gpu-optical-network/ · data/analyst · 2026 · B · CPO 타임라인 교차. was:E2-S16
- **[S17]** 삼성·SK 'HBM4 주도권 격돌' GTC 2026 — 그린포스트 — https://www.greened.kr/news/articleView.html?idxno=338063 · news · 2026-03-16 · B · 한국 공급사 GTC 현장. was:P1-4

## B급 — HBM4 경쟁·메모리
- **[S18]** TrendForce: NVIDIA may relax HBM4 specs (Samsung/SK yield) — https://www.trendforce.com/news/2026/02/13/news-nvidia-may-relax-hbm4-specs-as-samsung-and-sk-hynix-reportedly-face-capacity-yield-limits/ · data · 2026-02-13 · B · 수율·일정 리스크. was:P2-E5
- **[S19]** NVIDIA certifies Samsung/SK hynix HBM4 (Yahoo/Investing) — https://finance.yahoo.com/sectors/technology/articles/nvidia-certifies-samsung-sk-hynix-133001560.html · news · 2026-06 · B · 3사 퀄. was:P2-E11
- **[S20]** 젠슨 황 "3사 모두 인증·양산"(머니투데이) — https://www.mt.co.kr/industry/2026/06/05/2026060515111684507 · news · 2026-06-05 · B · 발언 직접 인용. was:P2-E1
- **[S21]** SK向 TC본더 추가 발주(한미·한화세미텍) — 디일렉 — https://www.thelec.kr/news/articleView.html?idxno=50886 · news · 2026 · B · 멀티벤더. was:P3-3
- **[S22]** 디지털프론티어(디아이) HBM4 웨이퍼테스터 누적 1,960억 — 디일렉 — https://www.thelec.kr/news/articleView.html?idxno=54257 · news · 2026 · B · 997억+962.5억 정정근거. was:V2 D-2

## B급 — 후공정·장비·검사
- **[S23]** 한미반도체 SK向 442억 HBM4 TC본더 공시 — ZDNet — https://zdnet.co.kr/view/?no=20260608150728 · news · 2026-06-08 · B · 직접공시. was:P3-1/V2 D-1
- **[S24]** 한미반도체 442억 수주 — 헤럴드경제 — https://biz.heraldcorp.com/article/10766689 · news · 2026-06 · B · 교차. was:P1-10/P3-7
- **[S25]** HBM4 16단까지 TC본더 격전 — 머니투데이 — https://www.mt.co.kr/industry/2026/01/18/2026011610390474790 · news · 2026-01-18 · B · 하이브리드본딩 전환 타임라인. was:P3-2
- **[S26]** HBM4 테스트시간 증가 소켓 수혜 — 디일렉 — https://www.thelec.kr/news/articleView.html?idxno=52502 · news · 2026 · B · 번인 1.5배. was:P3-4
- **[S27]** 이오테크닉스 레이저 HBM 수혜 — 뉴스핌 — https://www.newspim.com/news/view/20260311000338 · news · 2026-03-11 · B · 레이저 다이싱. was:P3-5

## B급 — 기판·PCB·MLCC·동박
- **[S28]** VR200 NVL72 BOM 분석(PCB+233%·MLCC+182%·ABF+82%) — Morgan Stanley(press9 인용) — https://www.press9.kr/news/articleView.html?idxno=77447 · news/analyst · 2026 · B · 랙당 부품가치 급증. was:P4-S7
- **[S29]** NVIDIA Vera Rubin MLCC 급증 — passive-components.eu — https://passive-components.eu/nvidia-vera-rubin-why-one-ai-rack-needs-so-many-more-mlcc-capacitors/ · analyst · 2026 · B · MLCC 수량. was:P4
- **[S30]** 두산 전자BG CCL 엔비디아 공급 — 서울경제 — https://www.sedaily.com/NewsView/2H0IKKYHH2 · news · 2026 · B · CCL '단독 유력'. was:V2 E-2
- **[S31]** 이수페타시스 엔비디아 직접고객 MLB — dailyinvest — http://www.dailyinvest.kr/news/articleView.html?idxno=70224 · news · 2026 · B · 고다층 MLB. was:V2 E-1
- **[S32]** 롯데에너지머티 HVLP4 엔비디아 스위치향 — ZDNet — https://zdnet.co.kr/view/?no=20240903112657 · news · 2025-12~ · B · 동박 매출개시. was:V2 E-3

## B급 — 네트워킹·광·CPO
- **[S33]** 엔비디아 CPO 국내 소부장 수주 러시 — 디일렉 — https://www.thelec.kr/news/articleView.html?idxno=58033 · news · 2026 · B · CPO 정렬장비. was:P5
- **[S34]** 엔비디아 Lumentum/Coherent $4B 투자 — CNBC — https://www.cnbc.com/2026/03/02/nvidia-investment-coherent-lumentum.html · news · 2026-03-02 · B · 광 수직계열화. was:P5
- **[S35]** 성호전자/ADS테크 CPO 액티브얼라인먼트 — 머니투데이 — https://www.mt.co.kr/stock/2026/05/19/2026051912433196395 · news · 2026-05-19 · B · 장비 다고객. was:P5

## B급 — 전력·전선·냉각
- **[S36]** Rubin Ultra 600kW 랙 — The Register — https://www.theregister.com/2025/03/19/nvidia_charts_course_for_600kw · news · 2025-03-19 · B · 전력밀도. was:P6
- **[S37]** AI DC 송전망 재조명·전력기기 수혜 — 다음/아시아경제 — https://core.asiae.co.kr/article/2026050715192812044 · news · 2026-05 · B · 전력 슈퍼사이클. was:P6
- **[S38]** 산일전기 Bloom Energy DC 변압기 503억 — 공시(ket.kr) — https://ket.kr/news/article.html?no=38365 · news · 2026-04 · B · 엔비디아 비직접 DC. was:P6/E3
- **[S39]** LG전자×엔비디아 액냉 협력(CDU 인증·DSX 프리팹) — CIO Korea — https://www.cio.com/article/4182445/ · news · 2026-06-08 · B · 냉각 유일 직접연결(미래·비구속). was:P7/V2 C
- **[S40]** Rubin 액냉 콜드플레이트 분석 — globalsemiresearch — https://globalsemiresearch.substack.com/p/nvidia-liquid-cooling-analysis-from · analyst · 2026 · C · 랙당 냉각 $40,680. was:P7

## B급 — quant/이벤트/회의
- **[S41]** 내한 전후 반도체 급락·외국인 로테이션 — 머니투데이 — https://www.mt.co.kr/stock/2026/05/13/2026051317381379225 · news · 2026-05-13 · B · 외국인 5일 24.1조 순매도. was:P11/V3 F,H
- **[S42]** SK하이닉스 TP 265만·밸류에이션 — 이투데이/현대차증권 — https://www.etoday.co.kr/news/view/2394021 · news · 2026-05-13 · B · forward PER 추정. was:P11/V3 G
- **[S43]** 26만 GPU=MOU/정치적 약속(트럼프 수출통제 변수) — 경향 — https://www.khan.co.kr/article/202606072122005 · news · 2026-06-07 · B · 발표≠계약. was:P10/P12
- **[S44]** 네이버 1GW 발표 후 -18%·키움 의견하향 — 한국경제 — https://www.hankyung.com/article/2026061090211 · news · 2026-06-10 · B · sell-the-news. was:P10
- **[S45]** 블룸버그 'AI 위험할 정도로 낙관'·SOX 급락 — 코리아데일리 — https://www.koreadaily.com/article/20260609023025357 · news · 2026-06-09 · B · 거품 경고. was:P12
- **[S46]** APEC 26만 GPU·현대/삼성/SK/네이버 — TechCrunch — https://techcrunch.com/2025/10/31/nvidia-expands-ai-ties-with-hyundai-samsung-sk-naver · news · 2025-10-31 · B · 이벤트 분리 근거. was:P10
- **[S47]** 정부 1.46조 GPU 13,136장 소버린 사업자 선정(네이버·NHN·카카오) — byline — https://byline.network/2025/07/28-498/ · news · 2025-07 · B · 유일 구속력 트랙. was:P8/E4
- **[S48]** SKT GW급 AI팩토리/NCP Vera Rubin 우선접근 — zdnet — https://zdnet.co.kr/view/?no=20260608104216 · news · 2026-06 · B · 운영매출. was:E4
- **[S49]** 두산로보틱스×엔비디아 로봇 협력(Isaac/Jetson Thor) — 한국경제 — https://www.hankyung.com/article/2026060717911 · news · 2026-06-07 · B · 공동개발(계약·매출 미공시). was:P9
- **[S50]** 로봇주 내한 기대 선반영 급등(로보스타 등) — 서울경제 — https://www.sedaily.com/article/20050447 · news · 2026-06 · B · 테마 반증. was:P9
- **[S51]** Hopper(H100) 사이클 한미반도체 실적연결 회고 — 한국경제 — https://www.hankyung.com/article/202304201031i · news · 2023 · C · analog. was:P12
- **[S52]** 효성중공업/HD현대일렉트릭 수주잔고·북미 — 다음/아시아경제 — https://v.daum.net/v/20260226093717851 · news · 2026-02-26 · B · 전력기기 잔고. was:P6
- **[S53]** 제룡전기 美수출 90% — alphasquare/E3 — https://alphasquare.co.kr/home/theme-factor?theme-id=44 · data · 2026 · C · 변압기 실적연동. was:E3-S7
- **[S54]** 지엔씨에너지 DC 비상발전 1위 — E3 — https://www.financialpost.co.kr/news/articleView.html?idxno=237486 · news · 2026 · C · 분산전원. was:E3-S5
- **[S55]** 테크윙 큐브프로버 SK 퀄·삼성 HBM4 초도 — E1 — https://www.thelec.kr/news/articleView.html?idxno=57206 · news · 2026 · B · 검사 실적연동. was:E1-3
- **[S56]** 폴라리스오피스 NVIDIA 'Connect' 파트너 — 한국경제 — https://www.hankyung.com/article/202505093448i · news · 2025-05 · C · 파트너≠계약. was:E4-S11
- **[S57]** 삼성전기 FC-BGA capa 초과·가격인상 — 디일렉 — https://www.thelec.kr/news/articleView.html?idxno=56922 · news · 2026 · B · 가격 실증. was:P4-S9
- **[S58]** LG이노텍 FC-BGA 2026→2030 14배 — 코리아헤럴드 — https://www.koreaherald.com/article/10709586 · news · 2026 · B · 그림은 2027+. was:P4-S2
- **[S59]** 미국 DC 전력소비 180→420TWh — PwC/KB — https://www.pwc.com/kr/ko/insights/industry-focus/ai-infra-winner.html · analyst · 2026 · B · 전력 거시. was:P6
- **[S60]** 대한전선 미국 케이블 잔고 3.8조 — 한국경제 — https://www.hankyung.com/article/2025120809061 · news · 2025-12 · B · 전선 간접. was:P6
- **[S61]** 액침냉각 침투율·테마(케이엔솔/GST) — 한국경제 — https://www.hankyung.com/article/202604215676g · news · 2026-04 · C · 냉각 테마. was:P7
- **[S62]** 우리로 광반도체 +270% 5연상→거래정지(테마 과열) — etoday/P12 — https://www.etoday.co.kr/news/view/2394021 · news · 2026 · C · 과열 사례. was:P12

## 확장 (Phase 3 coverage-gate 보강 — 서브에이전트 정독분 반영, append-only S63~)
정독 100+ 대비 인용이 62로 과소했던 것을 교정. 카테고리별 코로보레이팅/2차 소스를 글로벌 ID로 추가.
- [S63] 오이솔루션 800G→1.6T→CPO 로드맵 — 머니투데이 — mt.co.kr/stock/2026/05/08/2026050814134942456 · B · was P5-S4
- [S64] 성호전자 CPO 밸류체인 핵심축 — 서울경제/메리츠 — sedaily.com/article/20010647 · C · P5-S7
- [S65] 빛과전자·라이콤 광케이블 수요 — 핀포인트 — pinpointnews.co.kr/news/articleView.html?idxno=439705 · C · P5-S10
- [S66] Spectrum-X Ethernet Photonics 200G CPO world-first — wccftech — wccftech.com/nvidia-spectrum-x-ethernet-photonics-debuts-as-the-world-first-200g-co-packaged-optics/ · B · P5-S12
- [S67] Inside Nvidia's $4B Optical Strategy (CPO) — io-fund — io-fund.com/ai-stocks/nvidia-4b-optical-strategy-cpo-ai-data-centers · C · P5-S13
- [S68] DS&G 베라루빈 수냉 시스템 국내 공급 — 머니투데이 — mt.co.kr/industry/2026/01/09/2026010914281876385 · C · P7-S6
- [S69] GST 액침냉각 밸류체인 — 더벨 — thebell.co.kr/free/content/ArticleView.asp?key=202509191433437760102540 · C · P7-S7
- [S70] 케이엔솔 액침냉각 신사업 — 뉴스프라임 — newsprime.co.kr/news/article/?no=647165 · C · P7-S8
- [S71] GB300 액냉 요구사항 — tonecooling — tonecooling.com/gb300-liquid-cooling-requirements-2026/ · C · P7-S1
- [S72] 젠슨황 K-로보틱스 휴머노이드 전략 — 로봇신문 — irobotnews.com/news/articleView.html?idxno=46786 · C · P9-S1
- [S73] 두산로보틱스 엔비디아 협동로봇 — 글로벌이코노믹 — g-enews.com/article/Global-Biz/2026/02/2026022218241948122bd56fbc3c_1 · C · P9-S5
- [S74] 로보티즈 액추에이터 100만개 — 뉴스핌 — newspim.com/news/view/20260423000081 · C · P9-S10
- [S75] 레인보우 목표가 상향·삼성 협력 — 비즈니스포스트(iM證) — businesspost.co.kr/BP?command=article_view&num=438114 · C · P9-S12
- [S76] LG전자 327%·두산 114% 로봇주 급등 — 다음 — v.daum.net/v/20260603105753813 · C · P9-S15
- [S77] SK하이닉스 재무·컨센서스 — FnGuide — comp.fnguide.com/svo2/asp/svd_main.asp?gicode=a000660 · B · P11-E3
- [S78] 효성중공업 밸류에이션 — 알파스퀘어 — alphasquare.co.kr/home/stock-summary?code=298040 · C · P11-E7
- [S79] 레인보우로보틱스 밸류에이션 — 알파스퀘어 — alphasquare.co.kr/home/stock-summary?code=277810 · C · P11-E8
- [S80] 내한 직후 반도체 급락(6/8) — 머니투데이 — mt.co.kr/stock/2026/06/08/2026060815443273596 · B · P11-E1
- [S81] ISC HBM 테스트소켓 양산 임박 — 한국경제 — hankyung.com/article/2024122350061 · C · E1-2
- [S82] 테크윙 빅3 HBM4 장비 납품·SK 퀄 — 한국경제 — hankyung.com/article/2026060840111 · B · E1-3
- [S83] 디아이 HBM4 웨이퍼테스터(맥락) — 디일렉 — thelec.kr/news/articleView.html?idxno=34118 · B · E1-4
- [S84] HBM4 초미세 테스트소켓 — 디일렉 — thelec.kr/news/articleView.html?idxno=53828 · B · E1-11
- [S85] 디아이 HBM4 전환 이익 레벨업 — 인베스팅(하나證) — kr.investing.com/news/stock-market-news/article-1782777 · C · E1-12
- [S86] 엔비디아-코닝 4.6조 '빛의 동맹' — 인베스팅 — kr.investing.com/news/stock-market-news/article-1932069 · C · E2-S1
- [S87] 이수페타시스 800G 스위치 수주 급증 — 데일리인베스트 — dailyinvest.kr/news/articleView.html?idxno=65144 · C · E2-S6
- [S88] 루빈 PCB/CCL 중요성·이수페타시스 18층 MLB — valley.town — valley.town/space/@inkrich/articles/691905aee42662d20a2939ef · C · E2-S8
- [S89] 롯데EM·두산 고성능 PCB 동박 동맹 — 에너지뉴스 — energy-news.co.kr/news/articleView.html?idxno=223924 · C · E2-S12
- [S90] 해성디에스 리드프레임 데이터센터향 — 뉴스핌(DB證) — newspim.com/news/view/20260601000864 · C · E2-S19
- [S91] LG전자 엔비디아 냉각 인증 — 스페셜경제 — speconomy.com/news/articleView.html?idxno=414596 · C · E3-S2
- [S92] DS&G 액체냉각 분사 — 전자신문 — etnews.com/20241216000032 · C · E3-S3
- [S93] 제룡전기 美 배전변압기 90% 수출 — 이투데이 — etoday.co.kr/news/view/2441998 · C · E3-S7
- [S94] 현대건설 DC EPC 진출 — 현대건설 뉴스룸 — hdec.kr/kr/newsroom · B · E3-S9
- [S95] DC 냉각·엔비디아 액냉 전환 — 한국경제 — hankyung.com/article/202603293578i · C · E3-S10
- [S96] 네이버·엔비디아 AI공장 회동 — 뉴시스 — newsis.com/view/NISX20260602_0003653247 · B · E4-S1
- [S97] 네이버 네모트론 합류 글로벌 AI팩토리 — 뉴스1 — news1.kr/it-science/internet-platform/6190075 · B · E4-S3
- [S98] SKT GW급 AI팩토리 2027 가동 — EBN — ebn.co.kr/news/articleView.html?idxno=1711559 · B · E4-S6
- [S99] SKT·LGU+ vs KT 독자행보 — 글로벌이코노믹 — g-enews.com/article/ICT/2026/06/2026060910574855733d7a510102_1 · B · E4-S7
- [S100] 포스코DX 피지컬AI 개발체계 — 디일렉 — thelec.kr/news/articleView.html?idxno=33447 · B · E4-S10
- [S101] 에이로봇 엔비디아 협력 휴머노이드 — 로봇신문 — irobotnews.com/news/articleView.html?idxno=46782 · C · E4-S11
- [S102] 과기정통부 소버린 GPU 5만개 확보 — 보안뉴스 — boannews.com/html/detail.html?idx=140097 · C · E4-S5
- [S103] 전력기기 3사 수주잔고 27조+ — 뉴데일리 — biz.newdaily.co.kr/site/data/html/2026/02/02/2026020200150.html · B · P6-S2
- [S104] HD현대 미국 765kV 수주 — 스타트업투데이 — startuptoday.co.kr/news/articleView.html?idxno=562150 · C · P6-S3
- [S105] 한미반도체 TC본더 70%·시총 30조 — 자본시장뉴스 — jabon.co.kr/news/articleView.html?idxno=3306 · C · P12
- [S106] 네이버 -11.67%·키움 매수의견 하향 — 더퍼블릭 — thepublic.kr/news/articleView.html?idxno=307361 · B · P12
