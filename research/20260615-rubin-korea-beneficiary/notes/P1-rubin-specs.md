# P1 Notes — Rubin/Vera Rubin 사양 확정 vs 추정 & 한국 공급망 접점

## learnings:
- L1: Vera Rubin "6개 신규 칩"(Vera CPU·Rubin GPU·NVLink6 Switch·ConnectX-9·BlueField-4·Spectrum-6)은 NVIDIA 1차 기술블로그(2026-01-05)로 **확정 공개**. [P1-1]
- L2: Rubin GPU 확정 사양 = 2 die, 336B 트랜지스터, TSMC 3nm, NVFP4 추론 50 PFLOPS/학습 35 PFLOPS, HBM4 288GB **8스택**, NVLink6 3.6 TB/s. [P1-1][P1-2][P1-5]
- L3: Vera CPU 확정 = 88 Olympus(Armv9급) 코어, 176 스레드, 1.2 TB/s BW(Grace +20%), 1.5TB LPDDR5X **SOCAMM2**, NVLink-C2C 1.8 TB/s. [P1-1][P1-2]
- L4: HBM4 인터페이스 = **2048-bit**(블랙웰 HBM3E 1024-bit의 2배 폭). 핀속도 10~11.7Gbps. 추론 블랙웰 대비 5배+. [P1-4][P1-9]
- L5: **CPO 타이밍 정밀 구분(핵심 발견)** — Rubin/Rubin Ultra의 CPO는 *스위치*(scale-out: Quantum-X 2026초, Spectrum-X 2026하)에 한정. Rubin Ultra = 랙내 copper + 랙외 CPO. **NVLink(scale-up) CPO는 Feynman(2028) 최초**, NVL1152에서 확대. [P1-6][P1-7][P1-8]
- L6: HBM 세대 매핑 = Rubin(2026 H2):HBM4 / Rubin Ultra(2027 H2):HBM4e 1TB / Feynman(2028):custom HBM + die stacking. CPU도 Vera→Rosa(Feynman). [P1-5][P1-7]
- L7: 한국 메모리 = SK하이닉스 점유 66-70% 추정(리더, TSMC 5nm 베이스다이+Advanced MR-MUF, 16단 HBM4 CES2026 공개), 삼성 ~30%(1c D램+4nm 자체 베이스다이 turnkey, 11.7Gbps, 2026-02 업계최초 양산), 마이크론 3rd. 엔비디아 듀얼/트리플 소싱. [P1-4][P1-9]
- L8: 한국 후공정 장비 직접 수혜 증거 = 한미반도체 SK하이닉스向 HBM4 TC본더(GRIFFIN) 442억 수주. 경쟁 한화정밀기계·세메스. [P1-10]

## open follow-ups:
- F1: Rubin GPU HBM4 집계 대역폭 13 TB/s(P1-2) vs 22 TB/s(P1-1) 불일치 — 22는 GPU 최대 사양/13은 8×6.4GT/s 계산값일 가능성. 미해결.
- F2: 광 부품(트랜시버/렌즈/포토닉스) 한국 업체(라이팩·옵티시스·티에프이·퀄리타스반도체·삼성전기) Rubin 직접 BOM 진입 여부 — 테마주 수준 정보만 확보, 1차 공급계약 미확인.
- F3: ABF 기판·SOCAMM2 모듈 한국 접점(삼성전기·심텍 등) Rubin BOM 진입 여부 — 미추적.
- F4: 삼성 HBM4 엔비디아 최종 퀄 통과 공식 확정 여부(2026-06 기준) — "검증 중/물량 협상"까지만 확인.

---

## Q1. Rubin GPU/Rubin Ultra/Vera CPU/NVL144/NVL576 확정 사양·일정 — 어디까지 발표, 어디부터 추정?

### 확정(announced, A/B):
- **Rubin GPU (VR200/R200, 2026 H2 양산)** [P1-1 A][P1-2 B]: 2 die, 336B Tr, TSMC 3nm, NVFP4 추론 50 PFLOPS/학습 35 PFLOPS, FP8 ~16 PFLOPS, HBM4 288GB 8스택, ~1.8kW. NVIDIA 1차 블로그(2026-01-05) 확정.
- **Vera CPU (2026)** [P1-1 A]: 88 Olympus 코어, 176 스레드, 1.2 TB/s, 1.5TB LPDDR5X SOCAMM2, NVLink-C2C 1.8 TB/s. 확정.
- **Rubin CPX** [P1-2 B]: 128GB GDDR7, ~30 NVFP4 PFLOPS, 추론 전용. 발표됨.
- **NVL144 (=NVL72의 die 카운트 표기)** [P1-2 B]: 144 Rubin GPU(72 패키지)+36 Vera CPU, 3.6 NVFP4 EFLOPS 추론/1.2 FP8 EFLOPS 학습. *주의: NVIDIA는 NVL72(패키지 기준)로 명명, 매체가 NVL144(die 기준)로도 표기 — 명명 혼선.* [P1-1 vs P1-2]
- **일정** [P1-5 B]: Rubin 2026 H2, Rubin Ultra 2027 H2, Feynman 2028.

### 추정/프리뷰(projected, B~D):
- **Rubin Ultra (VR300, 2027 H2)** [P1-2 C5][P1-3]: 4 compute chiplet, ~100 PFLOPS FP4/패키지, **1TB HBM4e**, ~32 TB/s, ~3.6kW, CoWoS-L, NVLink7. NVL576 "Kyber/Oberon" = 576 GPU(144 패키지), 600kW. 로드맵 슬라이드 기반 — 세부(부품수 2.5M, 블레이드 배치)는 분석/추정.
- **NVL1152 (Feynman 2028)** [P1-6]: Kyber 랙 8개 결합, NVL72 대비 16배. 로드맵 tease.
- **22 vs 13 TB/s 대역폭** = 미확정 모순(F1).

## Q2. HBM4·CX9·NVLink6·CPO 신규 요소 중 한국 업체 접점?

### HBM4 (가장 강한 직접 접점):
- 2048-bit, 8스택, 10~11.7Gbps. **한국 양사가 사실상 공급 주체** [P1-4][P1-9]: SK하이닉스 66-70%(추정 D), 삼성 ~30%. SK=TSMC 5nm 베이스다이+MR-MUF / 삼성=4nm 자체 베이스다이 turnkey. 2026-02 양산. → 한국 핵심 수혜.
- 후공정 장비: 한미반도체 TC본더(GRIFFIN) SK向 442억 수주 [P1-10] = 간접 수혜(HBM4 제조 장비). 한화정밀기계·세메스 경쟁.
- SOCAMM2 LPDDR5X 모듈 [P1-1][P1-2] = 삼성·SK 메모리 추가 접점(F3 미확정).

### CX9 / NVLink6 (네트워킹):
- ConnectX-9 1.6 Tb/s, NVLink6 3.6 TB/s = NVIDIA 자체 ASIC, 직접 한국 부품 접점 약함. [P1-1]

### CPO / 실리콘 포토닉스 (접점 제한적·미래형):
- **블랙웰 대비 변화** = scale-out 스위치(Quantum-X/Spectrum-X)에 CPO 신규 도입(2026), Rubin Ultra는 랙외 CPO. **scale-up(NVLink) CPO는 Feynman 2028부터** [P1-5][P1-6][P1-8]. 즉 Rubin 세대 CPO 한국 BOM 영향은 제한적이고 2027-2028로 갈수록 확대.
- 한국 광부품 업체(라이팩·옵티시스·티에프이·퀄리타스반도체·삼성전기, 삼성 실리콘포토닉스 2027 양산목표)는 테마 수준 거론 — Rubin 직접 1차 공급 미확인(F2).

## 모순/주의:
- M1: HBM4 집계 대역폭 13 vs 22 TB/s [P1-1 vs P1-2] 불일치.
- M2: NVL72(NVIDIA 패키지 명명) vs NVL144(매체 die 명명) — 같은 시스템 다른 표기.
- M3: "GTC 2025 발표" vs "GTC 2026 발표" — Rubin 코어는 GTC 2025 예고, 6칩 상세·삼성SK HBM4 경쟁은 GTC 2026(2026-03-16) 및 2026-01 블로그.
- M4: SK 66-70% 점유는 UBS 등 증권사 추정(D) — 실제 물량 배분은 2026 하반기 협상 진행형.
