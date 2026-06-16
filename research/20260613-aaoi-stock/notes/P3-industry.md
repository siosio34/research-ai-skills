# P3 — 산업/시장 & 경쟁 구도 (Notes)

learnings:
- 광 트랜시버 TAM은 AI capex로 폭발 중: Ethernet 트랜시버 +93%('24)/+82%('25e)/+65%('26e), 총 시장 2025 $23B 초과 [P3-1]. 수요>공급 30%, 2026말 해소 [P3-1].
- 시장 변곡점은 2026: 800G 출하 2배↑, 1.6T 본격 시작 [P3-2]. AAOI도 800G가 2026 최대 매출라인, 1.6T는 후반 기여.
- **점유율 구도는 중국 지배.** Innolight = DC/NVIDIA wallet >50%, 800G ~35%, 1.6T 50–60% [P3-3]. Coherent ~20%. AAOI는 top-5에도 없는 한 자릿수 소형 플레이어 [P3-3].
- **스케일 격차 극명**: AAOI 분기 매출 $151M ≈ Innolight 연매출 $3.3B의 1/22. 중국사 순마진 20–33%, AAOI GM ~30% [P3-4][P3-5].
- AAOI 차별화 = (1) 레이저~모듈 수직계열화(자체 InP fab, 희귀), (2) 美 생산(지정학 hedge), (3) 400mW 레이저로 BOM 15–20%↓ 잠재 [P3-5]. 한계 = 규모의 경제 부족, 마진이 차별화를 못 따라감.
- **CPO 위협은 점진적·장기**: pluggable이 2027까지 지배, CPO 대량출하 2027+, "additive not replacement" [P3-6][P3-8]. LPO는 form factor 유지→AAOI에 위협보다 기회(수직계열화 BOM 유리).
- **고객집중이 최대 구조 리스크**: Digicomm+Microsoft >80%, top-10 96.6%; Amazon $4B 워런트 [P3-7]. 성장 동력이자 단일점 실패 리스크.

open follow-ups:
- AAOI의 정확한 % 점유율 수치(리서치펌 명시치) 미확보 — "top-5 외" 정성 추론에 의존.
- Eoptolink 밸류에이션(P/E) 직접 비교치 미확보. AAOI forward P/E도 명시치 부족(주가 +439% 정성).
- AAOI 1.6T 실제 양산 검증/고객 confirm 여부 — 경쟁사 대비 1.6T 기술 성숙도 격차 정량화 필요(P1/P2와 교차).
- CPO ELSFP 외부레이저 수요가 AAOI 레이저 사업에 실제 기회인지 — 미확정 가설.

---

## Q1. DC 광 트랜시버 시장 규모·성장 & 800G/1.6T 견인 요인
총 트랜시버 시장 2025 $23B+ (+50% YoY), Ethernet $17B (+60%); 2026 Ethernet+CPO/NPO $26B [P3-1-C3]. Ethernet 성장률 +93/+82/+65%('24/'25/'26) [P3-1-C1]. 견인 = AI 데이터센터 capex, GPU 클러스터 scale-out/up. 800G 출하 2026 2배↑, 1.6T 2025 소량→2026 수천만 포트 [P3-2-C1]. 수요>공급 30% [P3-1-C2]. **STRONG 산업 tailwind — AAOI 입장에선 rising tide.**

## Q2. 시장 점유율 — 중국 지배? AAOI 위치?
Yes, 중국 지배적. Innolight: 800G ~35%, 1.6T 50–60%, DC wallet >50% [P3-3-C1/C4/C6]. Coherent ~20%, Broadcom ~10% [P3-3-C3]. Top-5(Coherent/Lumentum/Broadcom/Accelink/Innolight)가 매출 ~50% [P3-3-C5]. **AAOI는 top-5에 없음 = 한 자릿수 소형 도전자** [P3-3 notes]. 단, 하이퍼스케일러가 top-3 외 다변화하며 AAOI에 진입 기회 [P3-3 notes][P3-7].

## Q3. AAOI 기술 차별화 & 약점
강점: 수직계열화(자체 레이저·칩·모듈, 희귀한 InP fab) [P3-5-C1], 美 생산(공급망 안보·관세 hedge) [P3-5-C3], 400mW 레이저 BOM 15–20%↓ [P3-5-C2]. **약점: 스케일(Innolight 1/22), 마진(GM ~30% vs Eoptolink 순마진 33%)** [P3-4][P3-5-C4]. 800G 신제품 수율로 단기 마진 압박 [P3-5-C4]. → 차별화 스토리는 매력적이나 아직 마진/규모 우위로 전환 못 됨. **WEAK on scale/margin.**

## Q4. CPO/LPO 전환이 pluggable(AAOI 주력)에 주는 위협
**중기 위협 제한적, 장기 꼬리 리스크.** Pluggable 2027까지 지배, CPO 대량출하 2027+, additive(대체 아님) [P3-6-C1/C2/C4]. CPO 장기는 실재(37% CAGR→$20B by 2036) [P3-8-C1]. **LPO는 오히려 기회**: form factor 유지하므로 AAOI pluggable 비즈니스 잠식 안 하고, 수직계열화 레이저가 LPO BOM에 유리 [P3-6-C5 notes]. CPO ELSFP 외부레이저 수요도 hedge 가능성 [P3-8-C2 notes]. **NEUTRAL-to-POSITIVE near term.**

## Q5. 경쟁사 대비 valuation/성장 상대 매력
성장: AAOI +51%(Q1'26 매출), DC +154% [P3-4-C3] — 고성장이나 중국사(Innolight +123%, Eoptolink +179%)엔 못 미침 [P3-4-C1/C2]. 밸류: Lumentum P/E ~159x stretched, AAOI 주가 +439% YTD [P3-4-C6] — 섹터 전반 과열, AAOI도 모멘텀 랠리. **상대 매력 = 美 생산 turnaround 스토리 + 하이퍼스케일러 신규 침투 옵셔널리티이나, 고객집중·마진·스케일 디스카운트 요인.** 명시적 forward P/E 비교치 미확보(open follow-up).

## AAOI 강/약 종합
- STRONG: 산업 tailwind, 수직계열화, 美 생산 지정학 hedge, 하이퍼스케일러 신규 진입, LPO에 우호적.
- WEAK: 한 자릿수 점유, 스케일 1/22, 마진 열위, 극단적 고객집중(>80% 2개사), CPO 장기 리스크, 밸류에이션 모멘텀 과열.
