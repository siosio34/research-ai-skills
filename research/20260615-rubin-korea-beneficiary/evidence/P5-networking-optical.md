# P5 — 네트워킹·광·CPO (Evidence Ledger)
기준일 2026-06-15 · 관점: Rubin 세대 CPO/실리콘포토닉스 전환 한국 광 소부장 수혜

## Source IDs
- S1 NVIDIA networking/silicon-photonics 제품 페이지 (1차) — https://www.nvidia.com/en-us/networking/products/silicon-photonics/
- S2 NVIDIA Technical Blog "New Era…Silicon Photonics switching" (1차) — https://developer.nvidia.com/blog/a-new-era-in-data-center-networking-with-nvidia-silicon-photonics-based-network-switching/
- S3 디일렉(THE ELEC) "엔비디아가 쏘아 올린 CPO…국내 소부장도 수주 러시" — https://www.thelec.kr/news/articleView.html?idxno=58033
- S4 머니투데이 오이솔루션 3년 로드맵(800G→1.6T→CPO) 2026-05-08 — https://www.mt.co.kr/stock/2026/05/08/2026050814134942456
- S5 머니투데이 "엔비디아·브로드컴 이어 코닝까지…성호전자 수주 봇물" 2026-05-19 — https://www.mt.co.kr/stock/2026/05/19/2026051912433196395
- S6 한국경제 "성호전자, 엔비디아 협력업체(ADS테크) 품었다" 2025-12-08 — https://www.hankyung.com/article/2025120809061
- S7 서울경제/메리츠證 "성호전자 엔비디아 생태계 진입, CPO 밸류체인 핵심 축" 2026-02-20 — https://www.sedaily.com/article/20010647
- S8 optics.org "Nvidia backs Lumentum and Coherent with $4BN" 2026-03 — https://optics.org/news/nvidia-backs-lumentum-and-coherent-with-4bn-cash-investment
- S9 CNBC "Nvidia to invest $4B into Coherent, Lumentum" 2026-03-02 — https://www.cnbc.com/2026/03/02/nvidia-investment-coherent-lumentum.html
- S10 핀포인트 "빛과전자·라이콤 주가…AI 서버 확장 광케이블 수요 폭발" — https://www.pinpointnews.co.kr/news/articleView.html?idxno=439705
- S11 핀포인트 "상장 2년차 라이콤, 광증폭기로 통신 인프라 판 바꾼다" — https://www.pinpointnews.co.kr/news/articleView.html?idxno=411006
- S12 wccftech "Spectrum-X Ethernet Photonics, world-first 200G CPO" — https://wccftech.com/nvidia-spectrum-x-ethernet-photonics-debuts-as-the-world-first-200g-co-packaged-optics/
- S13 io-fund "Inside Nvidia's $4B Optical Strategy—Why CPO Changes Everything" — https://io-fund.com/ai-stocks/nvidia-4b-optical-strategy-cpo-ai-data-centers
- S14 다음금융 라이콤 388790 (상장확인) — https://finance.daum.net/quotes/A388790

## 기술 사실 (1차 근거)
- Rubin 세대 겨냥 Spectrum-X Photonics: 광엔진을 스위치 ASIC에 co-package(CPO), 세계 첫 200G/lane CPO, 포트당 1.6Tb/s, 224G SerDes, 섀시당 409.6Tb/s. 플러거블 대비 전력효율 3.5~5x↑, AI런타임 신뢰성 5x↑. [S1,S2,S12]
- CPO 전환 시 광정렬 포인트가 수십 개→수천 개로 급증 → μm급 초정밀 '액티브 얼라인먼트' 장비 필수. [S3,S7]
- NVIDIA, Lumentum·Coherent에 각 $2B(합 $4B) 지분투자+구매약정, 2026-03 발표. **비독점(nonexclusive)** 구조 — 양사 타 고객 공급 자유. Lumentum=레이저, Coherent=실리콘포토닉스 협업. [S8,S9]

## 종목별 연결강도
| 종목(티커) | 품목 | 고객/연결 | 강도 | 근거 src |
|---|---|---|---|---|
| 성호전자(004060)+ADS테크(에이디에스테크, 자회사 지분87.5% 2026-05-13 종결) | CPO 액티브 얼라인먼트 장비 | 멜라녹스(엔비디아 자회사)·브로드컴·루멘텀·코닝·패브리넷 | **직접공시/실적연동** | S5,S6,S7 |
| 오이솔루션(138080) | 800G→1.6T 광트랜시버, 2027~ ELSFP로 CPO 진입 | 빅테크/NTT, 엔비디아 직납 근거 없음(간접) | 실적연동(테마성 CPO) | S4 |
| RF머트리얼즈(327260) | 펌프 레이저 패키지 | Metallife-USA 경유 → 최종 Lumentum | 간접(2차 공급) | S3,S10 |
| 라이콤(388790) | 광증폭기(EDFA) | 1Finity 등 글로벌 광장비, DCI용 | 간접/테마 | S3,S11,S14 |
| 티엠씨 | 광케이블 | 美 AI인프라 기업 | 간접/테마 | S3 |
| 레이저쎌 | 선택적 레이저 리플로우(LSR) | 글로벌 CPO 모듈사·대만/싱가포르 OSAT | 간접/테마 | S3 |
| 옵티코어 | 400/800G 광트랜시버 | AI DC | 테마 | S3 |
| 삼성전기 | CPO용 기판 기술 개발 중 | — | 테마(개발단계) | S3 |
| LG이노텍 | 성호전자와 광부품 정렬 협력 | — | 테마 | S3 |

## ADS테크 실적 (성호전자 연결)
매출 2023 95억 → 2024 635억(6배+), 영업익 <1억 → 255억. 화성 신공장으로 연 1,000대 CAPA 확대. [S5,S6]

## 오이솔루션 실적
2025 연결 매출 574억(+79.2%), 영업적자 -159억(축소). 텔레콤·데이터콤 134억(+133.8%). 로드맵: 2026 800G+1.6T 하반기→2027 ELSFP CPO 진입→2028~29 CPO 성장동력. [S4]

## Lumentum/Coherent 투자: 기회 vs 위협
- 위협: 엔비디아 광공급망 핵심을 美 2社에 수직계열화·자본결속 → 한국 광트랜시버 완제품(오이솔루션·옵티코어)이 엔비디아 직납 1차 벤더로 올라설 문은 좁아짐. [S8,S9,S13]
- 기회: 비독점 구조 + CPO램프로 광부품·장비 수요 절대량 폭증. 한국 강점은 (a)완제품 경쟁이 아니라 **장비**(성호전자/ADS테크 액티브얼라인먼트—Lumentum/Coherent/코닝이 직접 고객) (b)2차 부품(RF머트리얼즈 펌프레이저→Lumentum). 즉 엔비디아 투자가 한국 '장비·소재' 레이어엔 오히려 수요 증폭. [S3,S5,S13]
