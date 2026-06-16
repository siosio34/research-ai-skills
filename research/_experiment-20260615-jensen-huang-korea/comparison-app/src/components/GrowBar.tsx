import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

/** Two stacked bars (baseline=neutral, skill=accent) that grow on scroll-in. */
export function GrowBar({
  baselinePct,
  skillPct,
}: {
  baselinePct: number
  skillPct: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!ref.current) return
    const baseEl = ref.current.querySelector<HTMLElement>('.gb-base')
    const skillEl = ref.current.querySelector<HTMLElement>('.gb-skill')
    if (!baseEl || !skillEl) return
    if (reduce) {
      baseEl.style.width = `${baselinePct}%`
      skillEl.style.width = `${skillPct}%`
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [baseEl, skillEl],
        { width: '0%' },
        {
          width: (i: number) => `${i === 0 ? baselinePct : skillPct}%`,
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: 'top 82%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [baselinePct, skillPct, reduce])

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center gap-2">
        <span className="w-14 shrink-0 text-[11px] text-[var(--color-faint)]">미사용</span>
        <div className="h-2.5 flex-1 rounded-full bg-[var(--color-base-soft)] overflow-hidden">
          <div className="gb-base h-full rounded-full bg-[var(--color-base)]" style={{ width: 0 }} />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-14 shrink-0 text-[11px] font-semibold text-[var(--color-accent-ink)]">스킬</span>
        <div className="h-2.5 flex-1 rounded-full bg-[var(--color-accent-soft)] overflow-hidden">
          <div className="gb-skill h-full rounded-full bg-[var(--color-accent)]" style={{ width: 0 }} />
        </div>
      </div>
    </div>
  )
}
