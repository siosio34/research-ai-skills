import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ShieldAlert, FileSearch, Quote, BookOpenCheck, Scale } from 'lucide-react'
import { sections } from './data/reportSections'
import { Badge } from './components/ui/badge'
import { AlphaArenaChart } from './components/charts/AlphaArenaChart'
import { PerformanceCharts } from './components/charts/PerformanceCharts'
import { TokenCollapseChart } from './components/charts/TokenCollapseChart'
import { ArchitectureDiagram } from './components/diagrams/ArchitectureDiagram'
import { LlmRoleLadder } from './components/diagrams/LlmRoleLadder'

// interactive figures appended after each section's original text
const figures: Record<string, ReactNode> = {
  summary: <AlphaArenaChart />,
  'analysis-1': (
    <div className="flex flex-col gap-4">
      <LlmRoleLadder />
      <ArchitectureDiagram />
    </div>
  ),
  'analysis-3': <PerformanceCharts />,
  'analysis-5': <TokenCollapseChart />,
}

const heroStats = [
  { icon: FileSearch, v: '75', label: '고유 출처 (A급 19)' },
  { icon: Quote, v: '196', label: '인라인 인용' },
  { icon: BookOpenCheck, v: '~5,282', label: '본문 단어' },
  { icon: Scale, v: '18 → 12', label: 'Council 지적 → 수용' },
]

function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [ids])
  return active
}

export default function App() {
  const active = useScrollSpy(sections.map((s) => s.id))

  return (
    <div className="min-h-screen">
      {/* hero */}
      <header className="border-b border-line bg-gradient-to-b from-panel to-bg">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge>deep-research-report · 2026-06-11</Badge>
              <Badge variant="outline">한국어 · standard · 자동매매 도입 검토 개발자 대상</Badge>
              <Badge variant="warn">
                <ShieldAlert size={12} /> 투자 권유 아님
              </Badge>
            </div>
            <h1 className="max-w-3xl text-[clamp(26px,4.5vw,44px)] font-extrabold leading-[1.18] tracking-tight">
              AI 에이전트 코인 자동매매 2026
              <span className="block mt-1 text-[0.55em] font-bold text-mut">
                기술, 성과의 진실, 리스크, 규제 — 인터랙티브 에디션
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-mut">
              공개·검증 가능한 근거가 일관되게 가리키는 결론:{' '}
              <b className="text-ink">실행은 자동화하되, 판단은 위임하지 말라.</b> 원문 보고서 전문(인용
              196건 포함)에 실데이터 차트·다이어그램을 더한 React 버전이다.
            </p>
          </motion.div>

          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4">
            {heroStats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}
                className="rounded-xl border border-line bg-panel p-4"
              >
                <s.icon size={15} className="text-accent-dim" />
                <div className="mt-2 text-[22px] font-extrabold tracking-tight">{s.v}</div>
                <div className="text-[11.5px] text-faint">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </header>

      {/* body */}
      <div className="mx-auto flex max-w-6xl gap-10 px-6 py-12">
        {/* TOC */}
        <nav className="sticky top-8 hidden h-fit w-52 flex-none self-start lg:block">
          <div className="mb-3 text-[11px] font-bold uppercase tracking-widest text-faint">Contents</div>
          <ul className="flex flex-col gap-0.5 border-l border-line">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`block border-l-2 py-1.5 pl-3 text-[12.5px] leading-snug transition-colors ${
                    active === s.id
                      ? 'border-accent font-bold text-accent'
                      : 'border-transparent text-faint hover:text-mut'
                  } ${s.id.startsWith('analysis-') ? 'pl-6' : ''}`}
                >
                  {s.title.split(':')[0].split('—')[0].trim()}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* sections */}
        <main className="min-w-0 max-w-3xl flex-1">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="mb-16 scroll-mt-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5 }}
              >
                <div className="mb-1 text-[12px] font-extrabold tracking-[0.18em] text-accent-dim">
                  {s.kicker}
                </div>
                <h2 className="mb-5 text-[clamp(19px,2.6vw,26px)] font-extrabold leading-snug tracking-tight">
                  {s.title}
                </h2>
              </motion.div>
              <div className="report-prose" dangerouslySetInnerHTML={{ __html: s.html }} />
              {figures[s.id] && <div className="mt-7">{figures[s.id]}</div>}
            </section>
          ))}
        </main>
      </div>

      <footer className="border-t border-line bg-panel">
        <div className="mx-auto max-w-6xl px-6 py-8 text-[12.5px] leading-relaxed text-faint">
          원문: <code className="text-mut">research/20260611-ai-agent-crypto-trading/report.html</code> ·
          차트 데이터는 동일 근거 원장(S15–S17, S22, S68–S69 등)에서 가져왔다 · deep-research-report 스킬
          + Council 교차 리뷰(codex·grok) · validator PASS · 투자 권유가 아니다.
        </div>
      </footer>
    </div>
  )
}
