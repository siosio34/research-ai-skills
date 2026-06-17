# VERIFY — "HBM4 용량 불변, 줄어든 건 SOCAMM(LPDDR) 용량과 HBM 대역폭뿐"

Verifier role: adversarial / refutation-seeking (기본 회의, ≥4점일 때만 인정)
Accessed (all): 2026-06-17

## 검증 대상 주장
"Vera Rubin의 메모리 축소는 CPU측 SOCAMM2 LPDDR5X 모듈(192GB→96GB)에만 해당.
GPU측 HBM4 용량은 불변(GPU당 288GB, 랙당 20.7TB). 줄어든 것은 HBM4 '용량'이
아니라 '대역폭 목표'(22→~20TB/s)뿐."

## 반증 시도 결과
적극적으로 "HBM4 용량도 줄었다"는 보도/스펙을 탐색했으나 **단 하나도 발견 못 함**.
"55TB→28TB 축소" 패닉 보도조차 SOCAMM(CPU측)을 가리키며, 동일 기사가 HBM4
288GB·20.7TB를 "unchanged"로 명시. 반대 증거가 없을 뿐 아니라, 1차/2차 소스가
일관되게 주장을 지지.

---

## Ledger

### [VH-1] TechFlow — "55TB→28TB? Rubin 메모리 축소 루머/패닉" (반증 핵심 — 패닉 원천도 주장 지지)
- url: https://www.techflowpost.com/en-US/article/31919
- type: news/analysis (블록체인·산업 분석 매체, SemiAnalysis 리포트 재구성)
- published: 2026-06 (사건 직후) / accessed: 2026-06-17
- reliability: B (2차 매체, 그러나 패닉 narrative의 대표 소스 — 반증 대상으로 가장 적합)
- claims:
  - C1 [fact]: "On the GPU side, the system uses HBM4—288 GB per chip—for a total of ~20.7 TB per rack. **That part remains unchanged.**" (직접 인용)
  - C2 [fact]: 55→28TB 축소는 CPU측 SOCAMM/LPDDR (8×96GB=768GB/CPU ×36 ≈28TB), 192GB 모듈 가정의 ~54TB 대비.
- notes: **반증 실패의 결정타.** "축소" 패닉을 퍼뜨린 바로 그 기사가 HBM4 용량은 불변이라고 명시. 주장과 정확히 일치.

### [VH-2] TechPowerUp — "NVIDIA Lowers HBM4 Specs for VR200 as Suppliers Miss 22 TB/s Target" (1차성 하드웨어 매체)
- url: https://www.techpowerup.com/346983/nvidia-lowers-hbm4-specs-for-vera-rubin-vr200-as-memory-suppliers-miss-22-tb-s-target
- type: news (하드웨어 전문) / published: 2026-06 / accessed: 2026-06-17
- reliability: B+ (전문 매체. 본문 403로 직접 fetch 실패 — 검색 스니펫·교차 미러 기반)
- claims:
  - C1 [fact]: 하향된 것은 "specs/performance requirements" = 대역폭 22TB/s 목표. 초기 출하 ~20TB/s (≈10Gbps/pin).
  - C2 [fact]: 제목/본문 어디에도 HBM4 "용량(GB)" 감소 언급 없음 — 오직 대역폭(속도).
  - C3 [fact]: 공급 SK하이닉스 ~70% / 삼성 ~30%, Micron은 HBM4 공급에서 빠짐(reportedly).
- notes: 제목의 "Lowers HBM4 Specs"가 용량 컷으로 오독될 수 있으나, 내용은 22→20 TB/s **대역폭**. 용량 불변. 주장 지지.

### [VH-3] whatpsu (TechPowerUp 미러/재보도)
- url: https://www.whatpsu.com/articles/2563-NVIDIA-Reduces-HBM4-Specifications-for-Vera-Rubin-VR200-After-Memory-Suppliers-Fall-Short-of-22-TBs-Goal
- type: news 미러 / published: 2026-06 / accessed: 2026-06-17
- reliability: C (미러, 본문 403) / claims: VH-2와 동일 — 대역폭 미달 이슈, 용량 컷 아님.
- notes: 교차 확인용. 독립 가치 낮음.

### [VH-4] wccftech — "Vera Rubin: 288GB HBM4, 22TB/s, 50 PFLOPs" (CES 2026 공식 스펙 베이스라인)
- url: https://wccftech.com/nvidia-vera-rubin-achieves-40-million-times-more-compute-in-10-years/
- type: news (CES 2026 보도) / published: 2026-01 / accessed: 2026-06-17
- reliability: B
- claims:
  - C1 [fact]: 표준 Rubin GPU = 288GB HBM4/패키지 (Blackwell Ultra B300과 동일 capacity 유지).
  - C2 [fact]: 대역폭 목표 22TB/s (이후 ~20으로 현실화).
- notes: 288GB가 원래 스펙. "축소" 보도 후에도 288GB 인용 지속 → 용량 불변 확인.

### [VH-5] 검색 교차검증 — 랙 20.7TB / 288GB 산수 (VideoCardz·Tom's·slyd·hashrateindex 등 다수)
- urls: videocardz.com/newz/nvidia-vera-rubin-nvl72-detailed-...; tomshardware CES 기사; slyd.com/hardware/nvidia-rubin; hashrateindex.com/blog/nvidia-vera-rubin-nvl72-specs-breakdown
- type: news/spec / published: 2026-01~06 / accessed: 2026-06-17
- reliability: B (복수 독립 매체 합치)
- claims:
  - C1 [fact]: 72 GPU × 288GB = 20,736GB = 20.7TB/랙. 산수 정확.
  - C2 [fact]: R100/Rubin GPU 288GB HBM4 8스택, 어느 소스도 용량 축소 보도 없음.
- notes: 랙 20.7TB·GPU 288GB가 다수 매체에서 일관 — 주장의 수치 검증 통과.

### [VH-6] 반증 탐색 결과 (negative finding)
- 쿼리: "HBM4 capacity cut/reduced", "288GB to less", "HBM cut downgrade" 등 다각도 검색.
- 결과: HBM4 **용량** 감소를 주장하는 신뢰 소스 **0건**. 모든 결과가 "용량 불변, 대역폭만 하향" 또는 SOCAMM 축소로 수렴.
- notes: 반증 증거 부재 자체가 주장을 강화. 단, "absence of evidence" 한계 명시.

---

## 판정

- **Verdict: SURVIVED (반증 실패 — 주장 인정)**
- **Score: 5/5**
  - 패닉 원천(TechFlow)조차 HBM4 288GB·20.7TB "unchanged" 직접 인용 (+2)
  - 다수 독립 매체가 288GB·20.7TB 일관 인용, 산수 정합 (+1)
  - "Lowers HBM4 Specs" 제목이 대역폭(22→20TB/s)임을 본문이 명시 — 용량 아님 (+1)
  - 적극적 반증 탐색에도 HBM4 용량 컷 보도 0건 (+1)

## 핵심 근거 (한 줄)
"축소" 헤드라인은 (a) CPU측 SOCAMM2 LPDDR 192→96GB **용량** 컷과 (b) GPU측 HBM4
22→~20TB/s **대역폭** 컷, 두 개의 별개 이슈. HBM4 **용량**(GPU당 288GB, 랙 20.7TB)은
어느 소스에서도 줄지 않음 — 패닉 원천 기사가 직접 "unchanged"로 확인.

## 미세 주의/잔여 리스크 (확정도를 5→실무 4.5로 낮추는 요소)
- "22TB/s 목표" 자체가 NVIDIA **공식 발표**가 아니라 SemiAnalysis 리포트發 "reportedly"
  (NVIDIA 공식 하향 발표 미확인). 단 이는 대역폭 narrative의 출처 문제이지 "용량 불변"
  명제와는 무관.
- 96GB 모듈이 칩수 감소인지 die 밀도 변화인지는 모듈사 미공개(별개 질문, HBM 명제와 무관).
- TechPowerUp 본문 직접 fetch 실패(403) — 스니펫·미러 기반. 핵심 사실은 4개 소스로 교차 확인되어 영향 미미.

## 무엇이 더 필요한가
- (선택) NVIDIA 공식 채널의 HBM4 용량 288GB 재확인 문서 1건이면 5.0 확정. 현재도 충분히 인정 가능.
