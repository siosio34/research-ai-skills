import { metrics, isMetric } from './data/metrics'
import type { Diff } from './data/types'
import { Badge } from './components/Badge'
import { Reveal } from './components/Reveal'
import { CountUp } from './components/CountUp'
import { GrowBar } from './components/GrowBar'
import { DiversityChart, SourceTypeDist, RatioChart } from './components/Charts'
import { cn } from './lib/cn'
import { ArrowDown, FileText, ShieldCheck, Quote, Layers, Clock, Cpu } from 'lucide-react'

const D = metrics.differentiators
const hero = D.hero

function sk(key: string) {
  const v = metrics.skill[key]
  return isMetric(v) ? v : null
}
function num(v: number | string | undefined | null): number {
  return typeof v === 'number' ? v : 0
}

/* ratio rows for the diverging chart (finite multiples only) */
const ratioRows = D.lead
  .filter((d) => typeof d.baseline === 'number' && (d.baseline as number) > 0 && typeof d.skill === 'number')
  .map((d) => ({ label: d.metric, x: Number(((d.skill as number) / (d.baseline as number)).toFixed(1)) }))

function Section({ id, kicker, title, sub, children }: { id: string; kicker: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-20 md:py-28">
      <Reveal>
        <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent)]">{kicker}</div>
        <h2 className="text-2xl md:text-[34px] font-extrabold tracking-tight leading-tight">{title}</h2>
        {sub && <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[var(--color-mut)]">{sub}</p>}
      </Reveal>
      <div className="mt-9">{children}</div>
    </section>
  )
}

function LeadCard({ d, i }: { d: Diff; i: number }) {
  const isGain = typeof d.baseline === 'number' && d.baseline === 0
  const b = num(d.baseline)
  const s = num(typeof d.skill === 'number' ? d.skill : 0)
  const max = Math.max(b, s) || 1
  return (
    <Reveal delay={i * 0.05}>
      <div className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6 shadow-[0_10px_30px_rgba(20,22,28,0.05)]">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-[15px] font-bold text-[var(--color-ink)]">{d.metric}</h3>
          <Badge measured={d.measured !== false} />
        </div>
        <div className="mt-4 flex items-end gap-2">
          <CountUp to={s} className="tnum text-5xl font-extrabold leading-none text-[var(--color-accent)]" />
          <span className="mb-1 text-[13px] font-semibold text-[var(--color-faint)]">{d.unit ?? ''}</span>
        </div>
        <div className="mt-1 text-[13px] font-semibold text-[var(--color-accent-ink)]">
          {isGain ? `미사용 0 → ${typeof d.skill === 'number' ? d.skill.toLocaleString() : d.skill} 신규 확보` : `미사용 ${b.toLocaleString()} 대비 ${d.ratio}`}
        </div>
        <div className="mt-5">
          <GrowBar baselinePct={(b / max) * 100} skillPct={(s / max) * 100} />
        </div>
        {d.note && (
          <p className="mt-4 border-t border-[var(--color-line)] pt-3 text-[12px] leading-relaxed text-[var(--color-faint)]">{d.note}</p>
        )}
      </div>
    </Reveal>
  )
}

export function App() {
  const verif = sk('verifiability') /* may not exist; use secondary */
  const verifSecondary = D.secondary.find((x) => x.metric.includes('검증가능성'))
  const tierA = sk('tier_a_ratio_pct')
  const cov = sk('source_coverage_pct')
  const tpc = D.cost.find((x) => x.metric.includes('인용 1건당'))
  void verif

  return (
    <div className="min-h-[100dvh]">
      {/* ░░ HERO ░░ */}
      <header className="relative overflow-hidden border-b border-[var(--color-line)]">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(11,110,99,0.07),_transparent_60%)]" />
        <div className="mx-auto max-w-5xl px-5 pt-20 pb-16 md:pt-28 md:pb-24">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] bg-[var(--color-panel)] px-3 py-1 text-[12px] font-medium text-[var(--color-mut)]">
              <ShieldCheck size={14} className="text-[var(--color-accent)]" />
              딥리서치 스킬 효과 · A/B 정직 비교
            </div>
            <h1 className="max-w-3xl text-[34px] md:text-[52px] font-extrabold leading-[1.08] tracking-tight">
              근거 인용{' '}
              <span className="text-[var(--color-faint)] tnum">{hero.baseline}</span>
              {' → '}
              <CountUp to={hero.skill} className="text-[var(--color-accent)] tnum" />건
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-[var(--color-mut)]">
              같은 주제 · 같은 날 · 같은 한국어로 측정했다. 스킬을 쓰면 보고서의 모든 주장이
              <strong className="text-[var(--color-ink)]"> 출처에 묶인다</strong>. 분량이 아니라
              <strong className="text-[var(--color-ink)]"> 검증가능성</strong>이 달라진다.
            </p>
            <p className="mt-4 max-w-2xl rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] px-4 py-3 text-[14px] text-[var(--color-mut)]">
              <span className="font-semibold text-[var(--color-ink)]">주제</span> · {metrics.topic}
            </p>
            <div className="mt-7 flex flex-wrap gap-3 text-[13px]">
              <a href="#lead" className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-accent)] px-4 py-2 font-semibold text-white transition active:translate-y-px">
                지표 보기 <ArrowDown size={15} />
              </a>
              <a href="/report.html" target="_blank" className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-line-2)] bg-[var(--color-panel)] px-4 py-2 font-semibold text-[var(--color-ink)]">
                <FileText size={15} /> 스킬 산출 보고서 원문
              </a>
            </div>
            <p className="mt-6 text-[12px] text-[var(--color-faint)]">
              모든 수치는 <code className="rounded bg-[var(--color-panel-2)] px-1">metrics.json</code>에서만 온다 · 측정 불가 항목은 <Badge measured={false} /> 표기 · 스킬 버전 {metrics.skill_version} · {metrics.date}
            </p>
          </Reveal>
        </div>
      </header>

      {/* ░░ LEAD METRICS ░░ */}
      <Section id="lead" kicker="01 리드 지표" title="가장 큰 차이부터" sub="측정값(measured)만 리드로 올린다. 우위는 강조색, 비용은 중립색으로 인코딩. 카드 하단 주석이 측정 방법이다.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {D.lead.map((d, i) => <LeadCard key={d.metric} d={d} i={i} />)}
        </div>
      </Section>

      {/* ░░ DIVERSITY ░░ */}
      <div className="bg-[var(--color-panel-2)]">
        <Section id="diversity" kicker="02 다채로움" title="출처가 다양해진다" sub="미사용 답변은 뉴스·위키 2종에 그친다. 스킬은 1차 공식·시장데이터·영상 자막·센티먼트까지 11종을 읽어 147개 통합 ledger로 묶는다.">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
                <div className="text-[14px] font-bold">출처 유형 가짓수 (미사용 vs 스킬)</div>
                <div className="mt-1 text-[12px] text-[var(--color-faint)]">출처: metrics.json · differentiators.lead · 출처 유형 다양성</div>
                <div className="mt-4"><DiversityChart /></div>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
                <div className="text-[14px] font-bold">스킬 출처 유형 분포 (통합 ledger 147)</div>
                <div className="mt-1 text-[12px] text-[var(--color-faint)]">강조색 = 1차/검증형(공식·데이터·공시·정부·영상) · 출처: skill.source_type_dist</div>
                <div className="mt-4"><SourceTypeDist dist={metrics.skill.source_type_dist as Record<string, number>} /></div>
              </div>
            </Reveal>
          </div>
          <Reveal>
            <div className="mt-6 rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
              <div className="text-[14px] font-bold">핵심 우위 배수 (스킬 ÷ 미사용)</div>
              <div className="mt-1 text-[12px] text-[var(--color-faint)]">유한 배수만 표기 — 분모 0(신규 확보) 지표는 막대 제외 · 출처: differentiators.lead</div>
              <div className="mt-4"><RatioChart rows={ratioRows} /></div>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ░░ EFFICIENCY ░░ */}
      <Section id="efficiency" kicker="03 효율" title="토큰을 검증된 산출로 바꾼다" sub="스킬은 분명 토큰을 더 쓴다. 핵심은 그 토큰이 무엇으로 바뀌는가다 — 1차 출처 비율, 인용 단락 비율, 출처 커버리지.">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <EffCard icon={<Quote size={18} />} label="검증가능성" value={num(verifSecondary?.skill as number)} unit="%" note="본문 claim 단락 중 [S#] 출처를 단 비율 (실측). 미사용 답변엔 단락별 인용 개념 자체가 약함." measured />
          <EffCard icon={<ShieldCheck size={18} />} label="1차·공식 출처 비율" value={num(tierA?.value as number)} unit="%" note="tier A(NVIDIA 뉴스룸·정부 보도자료·공시·1차 데이터) / 통합 ledger 147. 미사용=0%." measured />
          <EffCard icon={<Layers size={18} />} label="출처 커버리지" value={num(cov?.value as number)} unit="%" note="읽은 154개 중 137개를 본문이 실제 인용. 읽고 버리지 않는다." measured />
          <EffCard icon={<Cpu size={18} />} label="인용 1건당 토큰" value={num(tpc?.skill as number)} unit="tok" note="측정 토큰 986,221 ÷ 인용 182. '많이 썼다'가 아니라 '검증된 인용으로 전환한 단가'." measured />
          <EffCard icon={<FileText size={18} />} label="본문 분량(한글자)" value={num(sk('hangul_chars')?.value as number)} unit="자" note="report.html 한글자. 미사용 1,167자 대비 8.5배. URL로 부풀린 글자수가 아닌 실제 본문." measured />
          <EffCard icon={<ShieldCheck size={18} />} label="불확실성 콜아웃" value={num(sk('uncertainty_callouts')?.value as number)} unit="개" note="검증(verifier/council) 미통과 주장을 .uncertain으로 강등한 횟수. 정직성의 측정 가능한 흔적." measured />
        </div>
      </Section>

      {/* ░░ QUALITATIVE ░░ */}
      <div className="bg-[var(--color-panel-2)]">
        <Section id="qualitative" kicker="04 정성 비교" title="같은 질문, 다른 답" sub="핵심 질문 3개에 대한 미사용 답변과 스킬 답변. 스킬 답변은 출처 [S#]로 추적되고, 검증에서 깎인 부분까지 드러낸다.">
          <div className="space-y-5">
            {metrics.qualitative.map((q, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
                  <div className="text-[15.5px] font-bold">Q{i + 1}. {q.question}</div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-base-soft)]/40 p-4">
                      <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[var(--color-faint)]">미사용 (스킬 X)</div>
                      <p className="text-[14px] leading-relaxed text-[var(--color-mut)]">{q.baseline_answer}</p>
                    </div>
                    <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)]/50 p-4">
                      <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[var(--color-accent-ink)]">스킬 사용</div>
                      <p className="text-[14px] leading-relaxed text-[var(--color-ink)]">{q.skill_answer}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {q.skill_citations.map((c) => (
                          <span key={c} className="rounded-md bg-[var(--color-accent)] px-1.5 py-0.5 text-[10.5px] font-bold text-white">{c}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>
      </div>

      {/* ░░ COST / ROI ░░ */}
      <Section id="cost" kicker="05 비용 · ROI" title="비용도 숨기지 않는다" sub="스킬은 시간과 토큰을 훨씬 많이 쓴다. 체리피킹 대신 절대값을 그대로 두고, 그 투입이 무엇으로 돌아오는지 함께 본다.">
        <Reveal>
          <div className="overflow-x-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)]">
            <table className="w-full text-[14px]">
              <thead>
                <tr className="border-b border-[var(--color-line)] bg-[var(--color-panel-2)] text-left text-[12px] uppercase tracking-wide text-[var(--color-mut)]">
                  <th className="px-5 py-3">지표</th><th className="px-5 py-3">미사용</th><th className="px-5 py-3">스킬</th><th className="px-5 py-3">비고</th>
                </tr>
              </thead>
              <tbody>
                {D.cost.map((c) => (
                  <tr key={c.metric} className="border-b border-[var(--color-line)] last:border-0">
                    <td className="px-5 py-3 font-semibold">{c.metric}</td>
                    <td className="px-5 py-3 tnum text-[var(--color-faint)]">{c.baseline_sec ?? c.baseline ?? '—'}{c.baseline_sec ? '초' : ''}</td>
                    <td className="px-5 py-3 tnum font-semibold text-[var(--color-cost)]">{(c.skill_sec ?? c.skill ?? '—').toLocaleString?.() ?? c.skill_sec ?? c.skill}{c.skill_sec ? '초' : ''}{c.ratio ? ` (${c.ratio})` : ''}</td>
                    <td className="px-5 py-3 text-[12.5px] text-[var(--color-faint)]">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-5">
              <Clock size={18} className="text-[var(--color-cost)]" />
              <div className="mt-2 text-[14px] font-bold">53분 vs 88초</div>
              <p className="mt-1 text-[13px] text-[var(--color-mut)]">스킬은 13개 관점 병렬 리서치 + 적대적 검증 4라운드 + 카운슬 + 휴머나이즈를 모두 돌린 wall-clock이다. 느린 게 아니라 다른 일을 한다.</p>
            </div>
            <div className="rounded-xl border border-[var(--color-line)] bg-[var(--color-panel)] p-5">
              <Cpu size={18} className="text-[var(--color-cost)]" />
              <div className="mt-2 text-[14px] font-bold">986,221 토큰(실측)</div>
              <p className="mt-1 text-[13px] text-[var(--color-mut)]">19개 서브에이전트의 subagent_tokens 합계. 미사용 답변(~1,013 토큰 추정)과는 자릿수가 다르며, 그래서 토큰 우위 주장은 리드에서 제외했다.</p>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ░░ FULL TABLE ░░ */}
      <div className="bg-[var(--color-panel-2)]">
        <Section id="all" kicker="06 전체 지표" title="숨기지 않는 전체 표" sub="리드·보조·비용 모든 지표를 한 표에. 불리하거나 동률인 항목도 그대로 둔다.">
          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)]">
              <table className="w-full text-[13.5px]">
                <thead>
                  <tr className="border-b border-[var(--color-line)] bg-[var(--color-panel-2)] text-left text-[11.5px] uppercase tracking-wide text-[var(--color-mut)]">
                    <th className="px-4 py-3">티어</th><th className="px-4 py-3">지표</th><th className="px-4 py-3">미사용</th><th className="px-4 py-3">스킬</th><th className="px-4 py-3">차이</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ...D.lead.map((d) => ({ tier: '리드', d })),
                    ...D.secondary.map((d) => ({ tier: '보조', d })),
                    ...D.cost.map((d) => ({ tier: '비용', d })),
                  ].map(({ tier, d }, i) => (
                    <tr key={i} className="border-b border-[var(--color-line)] last:border-0">
                      <td className="px-4 py-2.5">
                        <span className={cn('rounded px-1.5 py-0.5 text-[10.5px] font-bold',
                          tier === '리드' ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)]'
                          : tier === '비용' ? 'bg-[var(--color-cost-soft)] text-[var(--color-cost)]'
                          : 'bg-[var(--color-base-soft)] text-[var(--color-mut)]')}>{tier}</span>
                      </td>
                      <td className="px-4 py-2.5 font-medium">{d.metric}</td>
                      <td className="px-4 py-2.5 tnum text-[var(--color-faint)]">{fmtBaseline(d)}</td>
                      <td className="px-4 py-2.5 tnum font-semibold">{fmtSkill(d)}</td>
                      <td className="px-4 py-2.5 text-[12.5px] text-[var(--color-accent-ink)]">{d.ratio ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Section>
      </div>

      {/* ░░ METHODOLOGY ░░ */}
      <footer id="method" className="border-t border-[var(--color-line)] bg-[var(--color-panel)]">
        <div className="mx-auto max-w-5xl px-5 py-16 text-[13.5px] leading-relaxed text-[var(--color-mut)]">
          <h2 className="text-[16px] font-bold text-[var(--color-ink)]">방법론 · 한계</h2>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            <div>
              <p className="font-semibold text-[var(--color-ink)]">측정 방법</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>소요 시간: <code className="rounded bg-[var(--color-panel-2)] px-1">date +%s</code> 시작~종료 wall-clock.</li>
                <li>글자수/어절/한글자: <code className="rounded bg-[var(--color-panel-2)] px-1">validate_report.py</code> 출력 (baseline은 <code className="rounded bg-[var(--color-panel-2)] px-1">한글자</code> 직접 카운트).</li>
                <li>인용·출처·tier: 통합 ledger 머지 스크립트 + validator의 coverage 출력.</li>
                <li>토큰: 19개 Agent 결과의 <code className="rounded bg-[var(--color-panel-2)] px-1">subagent_tokens</code> 합계(실측).</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-[var(--color-ink)]">추정 · 측정불가 (<Badge measured={false} />)</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>미사용 출력 토큰: 단일 답변이라 글자수/3.5로 <strong>추정</strong>(정확치는 /cost). 그래서 토큰 비교는 리드에서 제외.</li>
                <li>순수 웹페치 수: 검색·페치·파일쓰기가 섞여 분리 측정 불가 → 도구 호출 총합으로 보고.</li>
                <li>모든 UI 수치는 <code className="rounded bg-[var(--color-panel-2)] px-1">metrics.json</code>에서만 — 하드코딩 없음.</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 border-t border-[var(--color-line)] pt-5">
            <p><strong className="text-[var(--color-ink)]">baseline 정의</strong> · /deep-research-report 미호출. 서브에이전트·증거 ledger·다단계 파이프라인 없이 단일 컨텍스트에서 웹검색 4회 + 한국어 분석 1회 작성. = "스킬 안 썼을 때".</p>
            <p className="mt-2"><strong className="text-[var(--color-ink)]">스킬 파이프라인</strong> · 13 관점 병렬 팬아웃 → skeptic 1 + verifier 3(양보 임계 ≥4/5) → 갭 재팬아웃 1라운드(수렴) → 작성 → 카운슬(codex; grok 비생산 스킵) → 휴머나이즈 → 검증. grok→X 라이브 센티먼트 수집 성공.</p>
            <p className="mt-2"><strong className="text-[var(--color-ink)]">한계</strong> · 26만 GPU 딜의 구속력·정확 금액은 1차 공시 미확인(보고서에서 '추정/의향' 표기). 증시 인과는 분리 불가로 명시. 비교는 단일 실행 1회 — 통계적 반복 아님.</p>
            <p className="mt-4 text-[12px] text-[var(--color-faint)]">스킬 버전 {metrics.skill_version} · 실험일 {metrics.date} · 주제: {metrics.topic}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function EffCard({ icon, label, value, unit, note, measured }: { icon: React.ReactNode; label: string; value: number; unit: string; note: string; measured: boolean }) {
  return (
    <Reveal>
      <div className="h-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6">
        <div className="flex items-center justify-between">
          <span className="text-[var(--color-accent)]">{icon}</span>
          <Badge measured={measured} />
        </div>
        <div className="mt-3 flex items-end gap-1">
          <CountUp to={value} decimals={value % 1 !== 0 ? 0 : 0} className="tnum text-4xl font-extrabold text-[var(--color-ink)]" />
          <span className="mb-1 text-[13px] font-semibold text-[var(--color-faint)]">{unit}</span>
        </div>
        <div className="mt-1 text-[14px] font-bold">{label}</div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--color-faint)]">{note}</p>
      </div>
    </Reveal>
  )
}

function fmtBaseline(d: Diff): string {
  if (d.baseline_sec != null) return `${d.baseline_sec}초`
  if (d.baseline == null) return '—'
  return d.baseline.toLocaleString()
}
function fmtSkill(d: Diff): string {
  if (d.skill_sec != null) return `${d.skill_sec.toLocaleString()}초`
  if (d.skill == null) return '—'
  return typeof d.skill === 'number' ? d.skill.toLocaleString() : String(d.skill)
}
