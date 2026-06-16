import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'
import { Database, Brain, ShieldCheck, Cog, Landmark, AlertTriangle, ArrowRight, ArrowDown } from 'lucide-react'

const stages = [
  {
    icon: Database,
    title: '시장 데이터',
    sub: '시세 · 뉴스 · 소셜(비정형)',
    tone: 'neutral' as const,
  },
  {
    icon: Brain,
    title: 'LLM 계층',
    sub: '확률적 판단 보조 — "의견"만 출력',
    tone: 'llm' as const,
  },
  {
    icon: ShieldCheck,
    title: '리스크 게이트',
    sub: '포지션 한도 · 일손실 · 드로다운 — 에이전트가 절대 수정 불가',
    tone: 'gate' as const,
  },
  {
    icon: Cog,
    title: '실행 엔진',
    sub: '결정론적 주문 로직 · 키 보관',
    tone: 'neutral' as const,
  },
  {
    icon: Landmark,
    title: '거래소',
    sub: 'CEX API / 온체인',
    tone: 'neutral' as const,
  },
]

const toneCls = {
  neutral: 'border-line bg-panel-2',
  llm: 'border-warn/40 bg-warn/5',
  gate: 'border-accent/50 bg-accent/5',
}

export function ArchitectureDiagram() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <CardTitle>반복 수렴하는 설계 패턴 — risk-gated 아키텍처</CardTitle>
          <Badge>학술 · Hummingbot Condor · 개인 개발자가 독립적으로 도달</Badge>
        </div>
        <CardDescription>
          LLM은 판단 보조에 머물고, 주문 권한·API 키·리스크 한도는 LLM 손이 닿지 않는 결정론 계층에
          둔다. 외부 텍스트(뉴스·소셜)를 읽는 LLM 입력면은 그 자체가 프롬프트 인젝션 공격면이다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* injection threat */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="mb-3 flex justify-center"
        >
          <div className="flex items-center gap-2 rounded-lg border border-dashed border-neg/50 bg-neg/5 px-3 py-1.5 text-[12px] font-semibold text-neg">
            <AlertTriangle size={14} className="animate-pulse" />
            프롬프트 인젝션 (X 댓글 경유 무단 송금 시연 · AIXBT 55.5 ETH 탈취)
            <ArrowDown size={14} />
          </div>
        </motion.div>

        <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
          {stages.map((s, i) => (
            <div key={s.title} className="contents">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.15, duration: 0.45 }}
                className={`flex-1 rounded-xl border p-3.5 ${toneCls[s.tone]}`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <s.icon size={16} className={s.tone === 'gate' ? 'text-accent' : s.tone === 'llm' ? 'text-warn' : 'text-mut'} />
                  <span className="text-[13.5px] font-bold text-ink">{s.title}</span>
                </div>
                <div className="text-[11.5px] leading-snug text-faint">{s.sub}</div>
              </motion.div>
              {i < stages.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.1 }}
                  className="flex justify-center text-accent-dim"
                >
                  <ArrowRight size={18} className="hidden md:block" />
                  <ArrowDown size={18} className="md:hidden" />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-2 text-[12px] text-faint md:grid-cols-2">
          <div className="rounded-lg border border-warn/25 bg-warn/5 px-3 py-2">
            <b className="text-warn">확률적 계층</b> — 시그널 "의견"까지만. 주문 집행 권한 없음, 지갑·키
            접근 없음.
          </div>
          <div className="rounded-lg border border-accent/30 bg-accent/5 px-3 py-2">
            <b className="text-accent">결정론적 계층</b> — 리스크 한도는 "사용자만 바꾸는 가드레일"
            (Hummingbot Condor 설계 원칙).
          </div>
        </div>
      </CardContent>
      <CardFooter>출처: 원장 S2 (학술 서베이, A) · S7 (Condor, B) · S9 (개인 개발자 사례) · S32 (프린스턴 인젝션 연구, A)</CardFooter>
    </Card>
  )
}
