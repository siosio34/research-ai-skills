# P2 — 발언 분석 (영상 1차기록) · Notes

learnings:
- 가장 강한 1차기록은 **YTN의 SK 본사 공동 기자회견 영상([P2-1])** — 황의 영어 발언 구간이 auto 자막임에도 원어민 영어라 사실상 verbatim에 가깝게 잡혔다. "no country is better prepared for robotics than Korea", "physical AI has finally arrived", "Jetson Thor will have SK inside", "when something is profitable, everyone wants more factories"가 모두 여기서 나온다.
- 토픽의 시그니처 구호 **"More HBM"**의 verbatim은 영상보다 **텍스트 매체([P2-8] ZDNet)**에서 더 깨끗하게 확인됐다: 깐부치킨 매장 밖에서 "HBM! 더 많은 HBM!", 컴퓨텍스 웨이퍼 친필 "Please make more". 영상 자막에서는 기자 전언으로만 등장.
- **GTC 키노트 공식 영상([P2-2])의 한국어 자막은 manual(B)이지만 더빙 번역본**이라 황의 영어 원문이 아니다. "삼성에 감사"·"Groq LP30 삼성 생산" 같은 발언은 한국어 번역으로만 존재 → 영어 verbatim 인용 불가. SBS·연합([P2-4],[P2-6])이 같은 GTC 발언을 독립 전언으로 교차 확인해 발언의 존재는 신뢰.
- 2025-10 APEC 방한이 아니라 **2026-06 방한**이 이 발언들의 무대. GTC 발언은 2026-03(미국). 시점 혼동 주의.
- "슈퍼을"·"설계부터 참여"([P2-9])는 **언론 해석 프레임**이지 황의 직접 발언이 아님 — 본문에서 황 인용으로 쓰면 안 됨.

open follow-ups:
- 황의 GTC "삼성에 감사 / Groq LP30" 발언의 **영어 verbatim 원문** 미확보(한국어 번역 자막 + 한국 방송 전언만). 영어 캡션 트랙이나 NVIDIA 공식 트랜스크립트로 재확인 필요. → P5/P3와 공유.
- [P2-7] "생산능력 2배 확장"·[P2-9] "최태원 2배 계획에 충분치 않다"의 **수치·주체**가 기자 전언이라 불확실. 황 직접 발언인지, 수치 정확한지 P3(HBM)·P11(정량) 검증 필요.
- 공항 입국 시 "HBM, HBM, More HBM" 외침은 웹 검색 요약에만 등장 — 1차 영상/사진 기록 미확인.
- direct-URL fetch에 `--langs en,ko` 명시하면 자막 미검출, 옵션 없이 fetch하면 검출됨(스크립트 lang 처리 특이) — 도구 사용 메모.

---

## 테마별 핵심 verbatim 인용 (evidence ID 태깅)

### HBM / 메모리
- "HBM! 더 많은 HBM!" / "Please make more"(웨이퍼 친필) — verbatim, 텍스트 1차 [P2-8 C1,C2]
- "SK하이닉스는 엔비디아의 최대 메모리 파트너였고 앞으로도 최대 메모리 파트너로 남을 것" — 기자 전언(직접 인용 아님) [P2-3 C1][P2-9 C1]
- 삼성 HBM4 웨이퍼에 "놀랍다, 정말 빠르다" 친필 — 기자 전언 [P2-4 C3]
- ⚠ "슈퍼을"·"설계부터 참여"는 황 발언 아닌 언론 프레임 [P2-9 C2]

### AI 인프라 / AI 팩토리
- "AI has finally become profitable which is the reason why building these AI factories is so important. When something is profitable, everyone wants more factories. ... The business is booming around the world for more AI factories." — verbatim 영어(auto, 영어 구간 비교적 정확) [P2-1 C5]
- "everyone will use AI, every country will use AI, every company will be powered by AI and we['re] at the beginning of that journey" — verbatim 영어 [P2-1, 기자회견]
- (최태원) "미래는 AI 팩토리를 엔비디아와 같이 만들어 가겠다 … R&D 로드맵을 같이 쉐어할 거" — 최태원 verbatim 한국어(황 아님) [P2-1 C7]

### 로봇 / 피지컬 AI
- "The age of physical AI has finally arrived and no country is better prepared for robotics than Korea." — verbatim 영어 [P2-1 C1]
- "the leadership of heavy industries and manufacturing here in Korea ... makes Korea the ideal country to take advantage of ... physical AI and robotics" — verbatim 영어 [P2-1 C2]
- "Jetson Thor will have SK inside" / "expand our partnership from AI super[com]puters to CPUs to PC[s] ... and of course very exciting robotics" — verbatim 영어 [P2-1 C3,C4]
- "한국의 로보틱스가 매우 중요 … 엔비디아도 한국 로보틱스 발전에 기여하길 바란다" — 기자 전언 [P2-5 C3]

### R&D 센터 / 인재
- "한국에서 인력 채용을 이미 시작" + "한국은 세계적 수준의 R&D 투자를 집행하기 최적의 장소" — 기자 전언(직접 인용 아님) [P2-7 C1]
- 서울 GTC 개최 의사 "한국이 원한다면 기꺼이" — 기자 전언 [P2-5 C1]

### 한국 평가
- "Incredible wealth of AI researchers ... local expertise and the leadership of heavy industries and manufacturing here in Korea" — verbatim 영어 [P2-1 C2]
- "한국은 훌륭한 생태계를 갖고 있고 기업들도 매우 뛰어나다" / "우리는 항상 한국 투자를 검토할 것" — 기자 전언 [P2-5 C2]
- 삼성 GTC: "삼성이 우리를 위해 [추론]칩을 제조하고 있다 … 정말 감사드린다" — 기자 전언 + 한국어 번역 자막(영어 원문 미확보) [P2-6 C1][P2-2 C1]

### 검증 불가/주의 플래그
- 공항 입국 "HBM, HBM, More HBM" 외침 — 웹 요약만, 1차 영상 미확인.
- "생산능력 2배 확장" 수치 — 기자 전언, 황 직접·정확성 미검증 [P2-7 C3][P2-9 C3].
- GTC 영어 verbatim 전반 — 공식 영상은 한국어 더빙 자막뿐, 영어 원문 미확보.
