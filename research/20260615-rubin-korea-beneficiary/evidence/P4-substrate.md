# P4 — 기판·PCB·MLCC·수동소자 (Evidence Ledger)

기준일 2026-06-15 · 관점 P4 · 통화 단위 원문 그대로

## Source IDs

- **S1** Korea Herald, "Samsung Electro-Mechanics pours W1tr into AI substrates as demand exceeds capacity by 50%", 2026-04-03. https://www.koreaherald.com/article/10709586 · 신뢰도: 높음(언론, IR/주총 인용)
- **S2** KB증권 via PRESS9, "LG이노텍, 200만원 간다…2030년 FC-BGA 2조원", 2026-06-05. https://www.press9.kr/news/articleView.html?idxno=77447 · 신뢰도: 높음(증권사 리포트 1차)
- **S3** 디일렉(THE ELEC), "대덕전자, AI 기판에 8000억 이상 투입", 2026-05-20. https://www.thelec.kr/news/articleView.html?idxno=56922 · 신뢰도: 높음(전문지 1차)
- **S4** 시장경제(하나증권 리포트), "두산, 엔비디아 효과로 CCL 독점 구도 유지… 목표가 133만", 2026-02-06. https://www.meconomynews.com/news/articleView.html?idxno=127359 · 신뢰도: 높음(증권사 리포트)
- **S5** ZDNet Korea, "두산, 엔비디아 차세대 AI반도체용 'CCL' 공급업체 단독 진입". https://zdnet.co.kr/view/?no=20240313144136 · 신뢰도: 높음(언론, 다만 2024 시점)
- **S6** Daum/M투데이, "두산, 엔비디아 차세대 GPU GB300·루빈용 CCL 공급권 확보". https://v.daum.net/v/UspoBHMUOQ · 신뢰도: 중(언론 종합)
- **S7** passive-components.eu, "Nvidia Vera Rubin: Why One AI Rack Needs So Many More MLCC Capacitors", 2026-06-02. https://passive-components.eu/nvidia-vera-rubin-why-one-ai-rack-needs-so-many-more-mlcc-capacitors/ · 신뢰도: 높음(전문지)
- **S8** Bitget News, "Morgan Stanley Analyzes Nvidia Rubin: GPUs No Longer Dominate, PCB, MLCC, and ABF Values Soar Together", 2026-05-21. https://www.bitget.com/news/detail/12560605422208 · 신뢰도: 높음(MS 리포트 인용)
- **S9** tradingkey, "AI 서버가 만드는 새로운 MLCC 트렌드: 제2의 HBM이 될 것인가?". https://www.tradingkey.com/kr/analysis/stocks/us-stocks/261849840-mlcc-hbm-ai-vsh-tradingkey · 신뢰도: 중(애널리시스)
- **S10** Samsung Electro-Mechanics Newsroom, "FCBGA Recognized by Global Customers … high-value FCBGA(servers/AI/auto/network) to 50% by 2026". https://m.samsungsem.com/global/newsroom/news/view.do?id=8382 · 신뢰도: 높음(1차 IR)
- **S11** Digitimes, "SEMCO strengthens role in Nvidia's Groq 3 LPU supply chain with FC-BGA substrate push", 2026-04-09. https://www.digitimes.com/news/a20260409VL200/ · 신뢰도: 높음(전문지)

## 핵심 정량 — Rubin BOM 구성 변화 (질문1 핵심 답)

Morgan Stanley(2026-05-21) VR200 NVL72 vs GB300 랙당 콘텐츠 [S8, 교차 S7]:

| 품목 | GB300 | VR200 | 증감 | 비고 |
|---|---|---|---|---|
| PCB | $35,100 | $116,700 | **+233%** | 컴퓨트보드 22→26층 HDI, CCL M7→M8, ConnectX PCB(72개×$270)·미드플레인(18개×$1,500) 신규 |
| MLCC | $1,530 | $4,320 | **+182%** | BlueField DPU(18)·ConnectX Orchid(72) 신규 모듈, 0201↓ 미세·고전압 [S7] |
| ABF 기판 | $11,200 | $20,300 | **+82%** | 기판 단가 $100→$200 2배, 칩수 증가 |
| GPU 비중 | BOM 65%(GB200) | BOM 51%(VR200) | 하락 | GPU 절대값은 +57%이나 비중↓ → 수동·기판·PCB 낙수 확대 |

→ **GPU 외 부품(PCB/MLCC/ABF)의 BOM 비중·절대금액이 동시 확대**. Rubin 세대의 핵심 매크로 근거.

## 종목별 연결강도

### 두산(전자BG) — CCL/동박적층판 · **직접공시/실적연동 (강)**
- 엔비디아 컴퓨트 트레이용 CCL **단독 공급 지위 유지**, 루빈향 CCL 양산 본격화 하반기부터 가파른 이익개선 예상 [S4]
- 2026 전자BG 매출 2조864억(+15%), 영업이익 6,086억(+24%), OPM 29% [S4]. 목표가 133만원(하나증권, 2026-02-06)
- 차세대 GB300·루빈에 CCL 공급권 확보, 대만 EMC(글로벌 1위, 점유율 60%) 블랙웰 공급망에서 이탈 [S6]
- M7→M8 고속·저손실 CCL 업그레이드가 직접 수혜 (PCB CCL 레벨 상향 = S8과 연결)

### 삼성전기 — FC-BGA + MLCC · **실적연동 (강)**
- FC-BGA 수요가 생산능력 50% 초과(장덕현 CEO, 주총) [S1]. CAPEX 1조원+ 2년 연속 [S1]
- FC-BGA 일부 제품 **가격 인상 단행**, 미래에셋 FC-BGA 가격추정 ~10% 상향 [S1] → 가격/믹스 개선 직접 근거
- 고부가 FCBGA(서버/AI/auto/network) 비중 2026년 50% 목표 [S10]
- 엔비디아 Groq3 LPU(루빈 통합 추론 가속기)용 FC-BGA 공급, Q2 2026 양산 [S11]
- AI서버 MLCC 가격 인상 환경, 무라타(AI서버 점유 ~70%) 대비 2위권, 최대 10% 인상 검토 [S9]

### LG이노텍 — FC-BGA(CSP 포함) · **실적연동→테마 경계 (중강)**
- FC-BGA 매출 2026 1,400억 → 2030 2조원 초과, 4년 14배 [S2]
- 베라 루빈 VR200 탑재 SOCAMM2·GDDR7용 **CSP 기판 수요가 현 capa 크게 상회** [S2]
- 향후 2년 AI기판 신규투자 2조원+ [S2]. 목표가 200만원(KB, 2026-06-05)
- 단, FC-BGA 매출 절대규모는 2026 시점 아직 소액(1,400억) → 2026 실적기여는 제한적, 2027+ 본격화 = 일부 선반영/테마 성격

### 대덕전자 — MLB + FC-BGA · **실적연동 (중)**
- AI기판 8,000억+ 투입(213억 증설 포함), FC-BGA 누적 5,400억(2027까지) [S3]
- **MLB**가 AI가속기 서버·네트워크 장비에 적용 → capa 약 2배 확대 [S3]
- FC-BGA는 AI가속기·CPU·GPU·자율주행칩 적용 [S3]
- Q1 2026 매출 3,463억(+60.8% YoY), 영업익 513억(전년 손실 62억 → 흑전) [S3]

### 코리아써키트 / 심텍 — **간접/테마 (약)**
- 검색에서 Rubin 직접 접점 근거 미확보. 패키지기판 2차 벤더로 거론되나 종목별 실적연동 근거 부족 → open follow-up

## 데이터 충돌 기록
- MLCC 랙당 가치: Morgan Stanley/passive-components = VR200 **$4,320** vs GB300 $1,530 [S7,S8, 신뢰] ↔ 한국 일부 매체의 "H100 $3,000→GB200 $12,000→VR200 $22,000→Rubin Ultra $40,000" 추정치는 출처가 더 느슨함. **본문은 MS 수치 채택**, 후자는 상한 시나리오로만 각주 처리.
