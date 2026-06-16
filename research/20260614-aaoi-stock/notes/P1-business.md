# P1 사업·제품 구조 — Notes (AAOI, base 2026-06-13)

## learnings:
- AAOI는 3개 세그먼트: ① Datacenter optics(고속 광트랜시버) ② CATV/HFC(케이블 광·1.8GHz 증폭기+QuantumLink SW) ③ Telecom(축소 중, 사실상 비핵심). [P1-1 C2]
- 2025년 결산(primary): 연매출 $455.7M, +83% YoY; 그중 CATV $245M(거의 3배), Datacenter ~$196M(+32%). 즉 FY2025는 CATV가 더 큰 세그먼트였음. [P1-5 C2][P1-6 C2]
- Q1 2026에 mix가 역전: Datacenter $81.4M(+154% YoY)로 전체의 53.9%, CATV 44.2%. 데이터센터가 처음으로 절반 초과. [P1-1 C2,C3]
- 2026 가이던스: $1B(2월) → 1Q 실적 후 $1.1B+로 상향. 경영진은 "실수요 $1.4–1.5B"라고 발언. CATV는 2026에 ~$300M 목표. [P1-5][P1-2 C1,C2][P1-6 C3]
- 로드맵: 100G/400G(레거시·성장) → 800G(2025 Q4 첫 의미있는 출하, 2026 Q1 첫 대량 출하 to 하이퍼스케일러, Q2부터 본격 ramp) → 1.6T(2026 Q3 출하 시작) → 3.2T(차세대 신공장 대상). [P1-1 C5][P1-4 C5][P1-8 C3]
- 수직계열화: 레이저 칩 자체 생산(텍사스), 업계 공급부족 회피 강점. 텍사스 레이저 capacity 2027년 중반까지 3배 확대 계획. [P1-6 C4]
- 제조 footprint: 휴스턴(Sugar Land/Pearland/Blue Ridge) ~900,000 sq ft로 6.5배 확장, 신규 고속 datacenter capacity를 미국에 집중. Ningbo(중국)은 인력 최대(~2,927명)지만 주로 CATV/레거시. [P1-7 C1-C5]
- US-made advantage: 800G/1.6T 설계의 중국산 부품 비중 <10%, near-zero로 낮출 경로. 관세 직접 영향은 분기당 $1–1.5M 수준(매출 대비 작음)이나 CATV는 Ningbo발 관세 노출 지속. [P1-6 C1][P1-9 C1-C4]
- CATV/DOCSIS 4.0는 진짜 2차 성장축: 2025 CATV 거의 3배 성장, 1.8GHz 증폭기 ramp + QuantumLink SW, 사상 최대 분기 CATV 매출. 2026 ~$300M 전망. [P1-4 C3,C4][P1-6 C2,C3]

## open follow-ups:
- 정확한 분기별 세그먼트 $ 테이블 전체(10-Q/10-K 원본 표) — Q3'25/Q4'25 세그먼트 $는 내러티브·call recap 기준, 원표 미파싱.
- 800G 하이퍼스케일 고객 실명(Microsoft vs Amazon vs others) — 공시상 "major hyperscaler"로만 표기. (P3/P2 관점에서 교차검증 필요)
- capacity 수치 출처별 불일치(end-2026 >500k vs >650k/mo) — IR 슬라이드 원본으로 확정 필요.
- Ningbo 매출 비중/감가·관세 민감도 정량 — 10-K geographic segment 표 필요.
- QuantumLink SW 매출 기여도(별도 disclose 여부 불명).
- DR8/2xFR4 등 구체 폼팩터별 인증 진행상황(EML 기반) — IR/스펙시트 추가 필요.

## Q1. 3개 세그먼트와 매출 mix / 데이터센터 전환
- 세그먼트: Datacenter / CATV(HFC) / Telecom(+Other). Telecom은 Q1'26 $2.6M(-12.8%)로 사실상 비핵심. [P1-1 C2]
- mix 추이: FY2025 CATV가 최대($245M) > Datacenter($196M). → Q1'26 Datacenter 53.9%로 역전, CATV 44.2%. [P1-6 C2][P1-1 C3]
- 전환 동인: AI 하이퍼스케일 800G/400G 수요 폭증(400G ~10x, datacenter +154% YoY). [P1-2 C5][P1-1 C2]
- surprise: 많은 내러티브가 "데이터센터 기업"이라 하지만 **2025년 실제로는 CATV가 더 컸다**. 전환은 2026 진행형. 검증 시 주의.

## Q2. 제품 로드맵 & 기술
- 800G: 2025 Q4 첫 의미있는 출하 → 2026 Q1 첫 대량 출하(하이퍼스케일러) → Q2 본격 ramp, 수요>capacity 2027 중반까지. [P1-4 C5][P1-1 C5][P1-2]
- 1.6T: $200M+ 첫 대량주문(2026-03), 출하 Q3'26 시작·Q4'26 완료. 별도 $124M(1.6T+800G) 주문도. [P1-8][P1-2 C3]
- 3.2T: 신규 210,000 sq ft 공장이 1.6T/차세대(3.2T) 대상. [P1-3 C1]
- 레이저/VCSEL/EML: 레이저 칩 자체 생산(수직계열화) 강점, 800G DR8/2xFR4는 통상 EML 기반. AAOI 텍사스 레이저 capacity 3배 확대(2027 중반). [P1-6 C4]
- contradiction note: VCSEL 자체 생산 여부는 자료에서 명시 확인 안 됨(EML/레이저 칩 중심). 단정 금지.

## Q3. 제조 footprint
- Houston(TX): Sugar Land HQ + Pearland + Blue Ridge, 총 ~900,000 sq ft(6.5배↑). 신공장 210k sq ft 2026 여름 가동, capex $150M+. 휴스턴 800G+1.6T 최대 700k units/mo 목표. [P1-7][P1-3]
- China(Ningbo): 인력 최대(~2,927명), 주로 CATV/레거시. 고속 datacenter는 텍사스로 onshoring. [P1-7 C5][P1-3 C4]
- US 비중 목표: 800G capacity 미국 비중 35%(2025말) → end-2026 25~30% → end-2027 50~60%+. [P1-4 C6][P1-6 C5][P1-2 C4]
- US-made advantage: 고객 선호 + 관세 회피, 800G/1.6T 중국 부품 <10%. [P1-6 C1][P1-9 C3]

## Q4. CATV/DOCSIS 4.0 사이클
- 명확한 2차 성장축. 2025 CATV $245M(거의 3배), 1.8GHz 증폭기 ramp(DOCSIS 4.0 업그레이드 사이클) + QuantumLink SW. 사상 최대 분기 CATV. [P1-4 C3,C4][P1-6 C2]
- 2026 ~$300M 목표(증폭기+초기 QuantumLink). [P1-6 C3]
- caveat: CATV는 Ningbo 제조로 관세 노출, MSO 고객 집중도 높음(소수 대형 MSO 의존). 사이클성 리스크.
- surprise: CATV가 단순 레거시가 아니라 2024→2025 폭발 성장으로 회사 흑자 전환의 실질 버팀목이었음(Q3'25 datacenter 부진을 CATV가 상쇄). [P1-4]
