# P4 — 경쟁 환경 Notes

base date 2026-06-13 · accessed 2026-06-14 · 9 sources (P4-1…P4-9)

## learnings
- L1. 시장 규모: 광트랜시버 전체 2025 >$23B (+50% YoY), Ethernet만 ~$17B (+60%). 800G가 최대 성장 세그먼트, 2026 출하 2배 이상 전망. 1.6T는 2025 소량 → 2026 본격 ramp. [P4-1, P4-4]
- L2. **모듈 시장 리더는 중국**: InnoLight = 2024 글로벌 #1 광트랜시버 (LightCounting). Eoptolink #3. 글로벌 top-10 중 7개가 중국 업체(2024). [P4-1, P4-2, P4-4]
- L3. **Chinese 800G 지배력**: InnoLight + Eoptolink가 Nvidia 800G 모듈의 ~60% 장악(2개 독립 경로 일치, 단 둘 다 C-tier). 나머지 40%를 Coherent/Lumentum/Broadcom 등 미국계가 분할. InnoLight 단독 Nvidia GB200 800G >50%, Eoptolink LPO 800G ~20%. [P4-2/C7, P4-3/C9·C10]
- L4. **AAOI는 top-tier 랭킹에 부재**: 분석사·블로그 어디에서도 글로벌 점유율 순위에 AAOI를 명시하지 않음. Nvidia 800G 공급사 명단에도 미포함. AAOI의 진입은 "점유율"이 아니라 "하이퍼스케일러 수주/디자인윈" 기반. 즉 점유율 매우 작음(소규모)로 확정. [P4-3/C11, P4-7/C26·C27, P4-4]
- L5. **AAOI 차별화 = 미국생산 + 수직계열화**: 100% 자체 InP 레이저 칩(휴스턴 fab), 자체 설계 공정장비 14/17, 노동시간 -90%·결함 <50ppm. 텍사스 대규모 증설(+150k+388k sqft, $150M, TSIF $20.9M grant 2026-04-29). 중국 원가 리더 대비 "made in USA + 공급망 통제 + 지정학 헷지"로 하이퍼스케일러 qualification 경쟁. [P4-5]
- L6. **마진/가격 압박 구조**: 트랜시버 GM 25-35% (타 반도체 45-60% 대비 낮음). "treadmill" — 신속도 등급 초기엔 프리미엄, 성숙하면 압축. 진짜 이익풀은 모듈 조립이 아니라 칩(DSP=Broadcom/Marvell, EML=Lumentum/Coherent/Mitsubishi). Broadcom GM ~68% vs 모듈업체 net 20-33%. Marvell/Broadcom의 hyperscaler 직판이 통합벤더 마진 잠식. [P4-2/C8, P4-6/C20-C23]
- L7. **AAOI 수주 실체**: 1.6T 첫 양산 주문 >$200M (Q3-Q4 2026 출하), 800G $124M+, backlog $324M+(narrative). 2025말 800G capa ~90k/mo → 2026말 800G+1.6T >500k/mo 목표. Amazon "$4B/10yr"는 firm PO 아님 — warrant 트리거형 supply agreement(상한선). MSFT/Meta/Amazon 승인 공급사. [P4-8, P4-9]
- L8. **경쟁 포지셔닝 요약**: 모듈 = 중국 원가/규모 우위(InnoLight·Eoptolink), 칩 = 미국(Broadcom·Marvell·Lumentum·Coherent) 마진 장악. AAOI는 그 사이 — 서구 모듈 벤더 중 후발·소형, 수직계열화·미국생산을 무기로 하이퍼스케일러向 800G/1.6T 후발 진입.

## open follow-ups
- F1. Dell'Oro / LightCounting **1차 보고서**로 정확한 벤더별 점유율 % 확보(현재 share 수치 대부분 C-tier 2차 출처). InnoLight·Eoptolink·Coherent·Lumentum 정량 share, AAOI의 실제 % (추정 1-2%대?).
- F2. AAOI EML 자체 레이저가 800G/1.6T에서 외부 EML(Lumentum/Coherent) 대비 실제 성능·수율 경쟁력 검증 — in-house가 우위인지 제약인지.
- F3. Coherent vs InnoLight 점유 leadership 모순(C4 vs C23) — 모듈/컴포넌트 scope 구분해 정합화.
- F4. AAOI 1.6T 디자인윈의 실제 customer 확정(Microsoft/Oracle은 analyst inference) — P3와 교차검증.
- F5. LPO/CPO·실리콘포토닉스 전환이 AAOI(EML 강점) 대비 InnoLight(SiPh >40% mix)에 유리한지 — 차세대 기술 경로 리스크.
- F6. 관세/중국 수출규제가 중국 모듈 vs AAOI 미국생산에 미치는 비대칭 효과(2026 정책 환경).

## answers tagged to evidence
- Q1 (800G/1.6T 점유 리더, AAOI 순위): InnoLight #1, Eoptolink #3, Coherent 상위 — 중국 모듈 지배. AAOI는 순위권 밖, 소규모. [P4-1·C4, P4-4·C13, P4-7·C26-27]
- Q2 (AAOI 차별화): 미국(휴스턴) 생산 + 100% 자체 InP 레이저 수직계열화 + 텍사스 증설/보조금. 중국 원가 리더 대비 공급망·지정학 차별화. [P4-5]
- Q3 (중국 지배 정도): InnoLight+Eoptolink가 Nvidia 800G ~60% (uncertain, C-tier, scope=Nvidia). top-10 중 7개 중국. [P4-2·C7, P4-3·C9]
- Q4 (Nvidia/hyperscaler 공급사 명단, AAOI 포함?): Nvidia 800G = InnoLight/Eoptolink/Coherent/Lumentum/Broadcom; AAOI 미포함. 단 AAOI는 MSFT/Meta/Amazon 하이퍼스케일러 승인 공급사. [P4-3·C11, P4-9·C33]
- Q5 (마진/가격 압박): GM 25-35%, treadmill 압축, 이익풀은 칩(DSP/EML)으로 이동, Marvell/Broadcom 직판이 마진 잠식. [P4-2·C8, P4-6·C20-23]

## contradiction log (share)
- C-LEAD: InnoLight #1(LightCounting, P4-1) vs Coherent 22.2% #1(aggregator C-tier, P4-6) → scope mismatch(모듈 vs 컴포넌트). InnoLight = 모듈 #1로 채택, C23 uncertain.
- C-60%: P4-2 "Nvidia 800G volume" vs P4-3 "Nvidia incremental orders" — 둘 다 ~60%지만 scope 상이, 전체시장 중국 share는 이보다 낮을 것. 둘 다 C-tier → tag uncertain.
