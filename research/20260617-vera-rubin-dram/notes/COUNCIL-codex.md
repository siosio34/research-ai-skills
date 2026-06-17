1. [logic/high] "단일 분기 90%대 가격 상승이 시스템당 용량 반감을 압도한다" → 산수가 틀렸다. 비트가 0.5배이고 가격이 1.9배면 매출은 0.95배다. 즉 90% 상승은 반감을 "압도"하지 못한다. TrendForce 보도 기준 Q1 DRAM 계약가 +90~95%, Q2 +58~63% 전망은 맞더라도 기간·제품·계약가를 섞어야 겨우 플러스가 된다. → per-rack SOCAMM 매출 민감도를 `용량 × $/GB × 출하 랙 수`로 다시 계산하라. 근거: [Tom's Hardware/TrendForce](https://www.tomshardware.com/pc-components/dram/dram-and-nand-contract-prices-to-climb-again-in-q2).

2. [overclaim/high] "메모리 수요가 꺾인 신호가 아니라... 엔비디아가 한정된 메모리를 더 많은 시스템에 배분하려는 원가·배급 조치다" → 동기 추정이 사실처럼 쓰였다. 공개 자료는 공급부족과 가격 급등을 지지하지만, 엔비디아가 SOCAMM 축소와 그 동기를 공식 확정한 것은 아니다. 보고서 말미도 핵심 수치가 비공식 추정이라고 인정한다. → "가장 개연성 높은 해석"으로 낮추고, 엔비디아 공식 확인 부재를 본문 앞쪽에 올려라.

3. [logic/high] "단기적으로는 악재가 아니라 과잉반응에 가깝다" → HBM 용량 불변은 "기술 스펙 오해"를 반박할 뿐, 주가 급락이 과잉이라는 결론을 증명하지 않는다. 같은 기간 보도는 고밸류에이션, 레버리지 리테일, 금리·지정학, 전력·신용 제약을 동시에 지목한다. → "스펙 오해에 의한 부분은 과잉"과 "밸류에이션 조정은 정당 가능"을 분리하라. 근거: [MarketWatch](https://www.marketwatch.com/story/a-massive-16-market-swing-just-rocked-south-korea-over-24-hours-the-retail-ants-holding-the-wheel-are-driving-dangerously-8799c198), [MarketWatch](https://www.marketwatch.com/story/nvidia-can-deliver-chips-but-it-cant-buy-big-tech-out-of-its-credit-and-power-grid-crisis-9c114e62).

4. [factual/med, 요검증] "엔비디아 공식 스펙은 여전히 최대 54TB다" → CES 공개 NVL72 구성의 54TB LPDDR5X는 맞지만, "최대"라고 단정하기 어렵다. Micron은 256GB SOCAMM2로 CPU당 2TB, 36 CPU 랙이면 72TB까지 가능한 구성을 발표했다. → "CES 기준 NVL72 레퍼런스 구성은 54TB"로 고치고, 192GB/256GB SOCAMM2 지원 가능성과 실제 채택 여부를 별도 표기하라. 근거: [Tom's Hardware CES 스펙](https://www.tomshardware.com/pc-components/gpus/nvidia-launches-vera-rubin-nvl72-ai-supercomputer-at-ces-promises-up-to-5x-greater-inference-performance-and-10x-lower-cost-per-token-than-blackwell-coming-2h-2026), [Tom's Hardware Micron 256GB SOCAMM2](https://www.tomshardware.com/pc-components/ram/micron-sampling-first-256gb-socamm2-memory-packages-to-customers-2tb-of-ram-per-cpu-is-now-in-reach-of-datacenter-players).

5. [overclaim/med] "모듈 PCB·검사·소켓 수요는 용량이 아니라 모듈 개수에 비례... 저용량 모듈로 더 많은 시스템을 채울수록 오히려 물량이 늘 수 있다" → 보고서 자신이 랙당 모듈 수 288개는 불변이라고 썼다. 따라서 PCB·소켓 물량 증가는 랙 출하 증가가 확인될 때만 성립한다. 아직 출하량은 미공개다. → 수혜주 테이블의 "직접/공시" 등급을 낮추고, `랙 출하 배수`별 모듈 수 민감도를 붙여라.

6. [missing/high] "베라루빈에 두 종류의 DRAM이 들어간다" → DRAM 논점만 보더라도 Rubin CPX의 GDDR7, 시스템 전체로는 ICMS/SSD/NAND가 빠졌다. Vera Rubin 원가와 반도체 수혜를 논하려면 메모리·스토리지 비용 풀이 HBM/SOCAMM만으로 끝나지 않는다. → DRAM 보고서로 한정한다고 명시하거나, GDDR7·NAND·SSD를 별도 가치풀로 추가하라. 근거: [Rubin CPX/GDDR7](https://www.tomshardware.com/tech-industry/semiconductors/nvidia-rubin-cpx-forms-one-half-of-new-disaggregated-ai-inference-architecture-approach-splits-work-between-compute-and-bandwidth-optimized-chips-for-best-performance), [Business Insider/Bernstein 비용 추정](https://www.businessinsider.com/nvidia-soaring-memory-costs-ai-systems-2026-6).

7. [logic/med] "엔비디아가 용량을 깎아 랙 원가를 약 760만→680만 달러로 절감했다" → 공개 비용 추정과 맞물리지 않는다. Morgan Stanley/Tom's는 VR200 NVL72를 약 780만 달러, Bernstein/BI는 약 910만 달러로 보며 메모리·스토리지 비용 급등과 엔비디아의 가격 전가 가능성을 강조한다. LPDDR 절반 축소가 실제로 80만 달러 절감인지도 근거가 약하다. → 원가절감 주장은 BOM 항목별 계산으로 재작성하고, "Nvidia가 흡수"와 "고객 전가" 시나리오를 분리하라. 근거: [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/nvidias-memory-costs-soar-485-percent-latest-ai-systems-now-cost-usd7-8-million-to-build), [Business Insider](https://www.businessinsider.com/nvidia-soaring-memory-costs-ai-systems-2026-6).

8. [overclaim/med, 요검증] "SK하이닉스가 HBM4(~70%)로 더 안전·유리하고... 마이크론은 HBM4 후순위(~18%)" → 점유율 추정의 분모가 섞였다. "베라루빈 전용", "전체 HBM4", "전체 HBM 매출"을 오가며 같은 경쟁 구도로 읽게 만든다. Micron은 Vera Rubin용 HBM4 고용량 양산 발표도 있어 "후순위" 단정이 과하다. → 점유율 표를 분모별로 완전히 분리하고, 계약 물량이 아닌 애널리스트 추정치는 등급을 낮춰라. 근거: [Micron HBM4/SOCAMM2](https://www.tomshardware.com/pc-components/dram/micron-enters-high-volume-production-of-hbm4-for-nvidia-vera-rubin), [Barron's HBM 점유·경쟁](https://www.barrons.com/articles/micron-stock-price-samsung-memorychip-ai-ac9a8e59).

9. [missing/med] "진짜 비대칭 하방 리스크는 2027년 하반기~2028년 사이클 후기" → 최신 공급 리드타임 반론이 약하다. SK그룹 회장은 메모리 부족이 2030년까지 이어질 수 있고, 그린필드 팹은 5년 이상 걸린다고 했다. 2027~28 과잉공급론은 가능하지만, 그 자체가 강한 반론을 필요로 한다. → 증설 출회 시점을 "장비 반입/클린룸/램프/수율/의미 있는 비트 공급" 단계로 쪼개라. 근거: [Tom's Hardware](https://www.tomshardware.com/pc-components/dram/sk-hynix-to-double-memory-wafer-capacity-over-five-years).

## 종합 판정
보고서는 "HBM 용량 축소가 아니다"라는 좁은 팩트체크에서 출발해 "단기 기회"라는 투자 결론까지 너무 빨리 달린다. 가장 큰 약점은 비공식 스펙 변경, 가격 산수, 출하량 미공개, 점유율 추정치를 서로 다른 확실성으로 다루지 않는 것이다.

## 반드시 고칠 것 TOP 3
1. 90% 가격 상승이 용량 반감을 압도한다는 매출 산수를 전면 수정.
2. "공급부족·배급 조치"를 확정 사실이 아니라 비공식 추정 기반의 우세 시나리오로 낮춤.
3. SOCAMM/HBM만 보지 말고 GDDR7·NAND·스토리지 비용과 고객 capex 제약을 포함해 투자 결론 재작성.
