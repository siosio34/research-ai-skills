# P1 — 사업 구조 & 펀더멘털 — Notes

learnings:
- AAOI는 수직계열화된 광통신 부품/모듈/장비 업체, 4대 시장: data center / CATV / telecom / FTTH (P1-1 C1).
- FY2025 총매출 $455.7M(+82.8% YoY). 연간 세그먼트: CATV $245.1M(54%) > Datacenter $195.7M(43%) > Telecom $13.7M(3%) > Other $1.2M (P1-3 C1,C2).
- 분기 추세 역전: Q4'25부터 Datacenter가 CATV 추월 시작, Q1'26엔 Datacenter $81.4M(+154% YoY, 매출 54%) > CATV $66.8M(+3.6%) > Telecom $2.6M (P1-2 C2; P1-3 C3).
- 고객 집중 극단적: top10 = 96.6% (2025). Digicomm(CATV 유통) 53.1%, Microsoft 28.8% (P1-1 C7,C8).
- 수직계열화 실체: 자체 레이저칩을 독점 MBE+MOCVD 공정으로 Sugar Land(TX) wafer fab에서만 제조; "majority of laser chips" 자체 생산; 두 공정 병용 know-how를 업계 유일이라 주장 (P1-1 C2,C3,C5).
- 공장 3거점: Sugar Land TX(레이저칩/서브어셈블리/fab), Taipei Taiwan(부품·트랜시버·CATV 옥외장비 조립), Ningbo China(노동집약 부품). R&D: Duluth GA. ※ 미션의 "Suzhou"는 오기 → 실제 Ningbo (P1-1 C4).
- 미국 내 800G 생산: Q1'26 텍사스 출력비중 ~30%, 2027까지 절반 이상 목표 (P1-4 C2).
- Capacity 계획: 800G/1.6T 10만/월(Q1'26) → 15만/월(다음분기) → 연말 65만+ pieces → 2027말 93만+ pieces (P1-4 C1).
- 텍사스 면적 ~90만 sq ft 포트폴리오(HQ 13.5만 + Pearland 38.8만 + 개발중 21만 + Houston 15.4만); 21만 sq ft 신시설 800G/1.6T 전용, Q3'26 생산 개시 (P1-4 C5).
- 1.6T: 또 다른 대형 하이퍼스케일러 첫 볼륨오더 수주, Q3'26 조기 시작·연내 인도·2027 본격 램프 (P1-4 C3).
- Amazon 딜: 2025-03-13 워런트(최대 7.945M주 @ $23.70), 800G 대상 10년 최대 $4B — 단 확정주문 아닌 재량적 구매 상한 (P1-5).
- FY2026 가이던스 $1.1B+ 매출, non-GAAP 영업이익 $140M+; "제약은 수요 아닌 capacity" 주장 (P1-4 C6).
- 수익성 미달성: 외형 급성장에도 Q1'26 영업손실 $(13.0)M, GAAP 순손실 $(14.3)M; GM 29~31%대 정체 (P1-2 C3; P1-3 C4).
- DOCSIS 4.0: Quantum18 1.8GHz 제품군(노드/앰프/BLE), Charter qualified, Mediacom 딜 (P1-6).

open follow-ups:
- Digicomm 53.1%의 실체 — Digicomm은 유통상(distributor)이고 최종 수요는 어느 MSO인가? CATV 매출의 final-customer 리스크.
- 800G/1.6T의 ASP·물량 단가, 마진 구조(왜 외형 급증에도 적자 지속? gross margin 30% 정체 원인 — 수직계열화 우위가 마진에 안 나타남).
- 1.6T·800G 하이퍼스케일러 고객 실명(Amazon/Microsoft/Oracle 외 추가 1.6T 고객은?).
- 미국 생산 비중 확대의 관세/리쇼어링 동인 — China(Ningbo) 비중 축소 계획?
- capacity 가이던스(65만/93만 pieces) 달성 트랙레코드 — 과거 가이던스 대비 실현율.

---

## Q1. 사업 구조와 매출 구성 (data center / CATV / telecom)
AAOI는 수직계열화 광통신 부품/모듈/턴키장비 업체로 4대 시장(internet data center, CATV, telecom, FTTH)을 타깃 (P1-1 C1).
- FY2025 연간: CATV $245.1M(54%) > Datacenter $195.7M(43%) > Telecom $13.7M(3%) > Other (P1-3 C2). 연간 기준으로는 여전히 CATV가 최대.
- 그러나 추세 역전 진행: Q4'25 Datacenter $74.9M > CATV $54.0M (P1-3 C3), Q1'26 Datacenter $81.4M(+154% YoY, 총매출 54%) > CATV $66.8M(+3.6%) > Telecom $2.6M(-12.9%) (P1-2 C2).
- 즉 2026년부터 데이터센터(AI 인터커넥트 800G)가 주력으로 전환 중. Telecom/FTTH는 미미·감소.
- 고객 집중 극단: top10=96.6%, Digicomm 53.1% + Microsoft 28.8% (P1-1 C7,C8) — 두 고객 의존도 >80%.

## Q2. 수직계열화의 실제 범위와 경쟁우위
실체 있음:
- 자체 아날로그/디지털 레이저칩을 독점 MBE+MOCVD 공정으로 설계·제조; Sugar Land TX wafer fab 단독 생산; 레이저칩·광부품의 "대부분"을 자체 생산 (P1-1 C2,C3,C5).
- 두 공정 병용 know-how를 "업계 유일"이라 주장(자기주장, 검증불가) (P1-1 C3).
- 옥외 환경 내구성(온습도 내성)이 CATV/FTTH/5G에 적합하다는 차별점 주장.
판단: 컴포넌트→모듈→턴키 전 단계 수직통합은 사실이고 빠른 개발·품질·원가통제 우위 가능. 단, **마진에 우위가 드러나지 않음** — GM 30%대 정체, 영업적자 지속(P1-2 C3, P1-3 C4)으로 "수직계열화 = 우월한 수익성" 명제는 현재 미입증. 경쟁사(Coherent/Lumentum/InnoLight 등)가 더 크고 자본력 우위(P1-1 C10).

## Q3. 생산능력/공장 위치와 미국 800G 확장
- 3공장: Sugar Land TX(레이저칩 fab·서브어셈블리), Taipei Taiwan(트랜시버·CATV 옥외장비 조립), Ningbo China(노동집약 부품) + R&D Duluth GA (P1-1 C4). ※미션 "Suzhou"는 오기, 실제 Ningbo.
- 텍사스 면적 ~90만 sq ft 포트폴리오 확장; 21만 sq ft 신시설 800G/1.6T 전용 Q3'26 가동 (P1-4 C5).
- Capacity: 800G/1.6T 10만/월(Q1'26)→15만/월(분기목표)→65만+ pieces(연말)→93만+(2027말) (P1-4 C1).
- 미국 생산비중: ~30%(Q1'26)→50%+(2027) (P1-4 C2). 리쇼어링/관세 헤지 동인 추정(미확인).

## Q4. 800G/1.6T 양산 시점·고객
- 800G: Q1'26 대형 하이퍼스케일러 1곳 첫 볼륨 출하, Q2'26부터 강한 볼륨 램프 (P1-2 C5; P1-4). Amazon 워런트 딜(800G, 10년 최대 $4B, 재량적)(P1-5). Microsoft도 핵심 데이터센터 고객(28.8%).
- 1.6T: 또 다른 장기 대형 하이퍼스케일러 첫 볼륨오더 수주, Q3'26 조기 시작·연내 인도, 2027 본격 램프 (P1-4 C3).
- 고객 실명 비공개("we have not said who they are") (P1-4 C4). Amazon/Microsoft/Oracle이 알려진 데이터센터 고객.

## 놀라운 점 / 모순
- 미션 가정 정정: 중국 공장은 Suzhou가 아닌 **Ningbo**. "$150M 단일투자·50만 sq ft"가 아니라 **다건물 ~90만 sq ft** 포트폴리오 (P1-4 C5 vs 미션).
- 가장 큰 surprise: 최대 고객이 빅테크가 아닌 **Digicomm(CATV 유통상) 53.1%** — 이름값과 다른 매출 구조. CATV 의존이 여전히 큼.
- "$4B Amazon 딜"은 확정주문이 아닌 **조건부 상한** — 언론 과장 주의 (P1-5 C3).
- 외형 +82% 폭증·기록적 매출에도 **영업적자 지속** — 수직계열화 마진 우위 미실현이 최대 펀더멘털 의문.
