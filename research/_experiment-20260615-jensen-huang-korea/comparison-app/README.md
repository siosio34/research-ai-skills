# comparison-app — deep-research-report 스킬 효과 A/B 비교

같은 주제·같은 날·같은 한국어로 (A) 스킬 미사용 단일 답변과 (B) `deep-research-report`
스킬 실행 결과를 다차원 메트릭으로 비교하는 정적 React 앱. 모든 수치는
`src/data/metrics.json`에서만 온다(하드코딩 없음).

- 주제: 엔비디아 젠슨 황 방한의 배경·발언·한국 산업 의미
- 스택: Vite + React 19 + TS + Tailwind v4 · framer-motion · recharts · gsap(ScrollTrigger) · lucide-react
- shadcn/ui: 인터랙티브 init 대신 동일 패턴(`cn()` + Tailwind)으로 Badge를 소유 구현(헤드리스 안정성)

## 로컬

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build  → dist/  (빌드 게이트: 에러 0)
npm run preview  # dist 미리보기
```

## Vercel 배포 (자동 배포 안 함 — 둘 중 하나)

1) CLI: 이 디렉토리에서 `vercel`(최초) → `vercel --prod`. 프레임워크 Vite, output `dist` 자동 인식.
2) Git: 레포 푸시 후 Vercel에서 Import → Root Directory를 이 폴더로, Framework=Vite, Build=`npm run build`, Output=`dist`.

정적 SPA이며 `base: './'`라 서브경로 호스팅도 동작. 스킬 산출 보고서 원문은 `/report.html`로 함께 배포된다.
