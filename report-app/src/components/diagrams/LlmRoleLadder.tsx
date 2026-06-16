import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'

const levels = [
  {
    n: '①',
    title: 'LLM 없음',
    desc: '클래식 ML(XGBoost류) 또는 고정 룰. 가장 많이 쓰이는 형태.',
    example: 'FreqAI',
    note: '주류',
    risk: 'low',
  },
  {
    n: '②',
    title: '개발 도우미',
    desc: '전략 코드 생성·자연어 설정. 런타임 밖 — 실거래에 관여하지 않음.',
    example: 'JesseGPT · 3Commas 어시스턴트',
    note: '안전',
    risk: 'low',
  },
  {
    n: '③',
    title: '시그널 생성기',
    desc: 'LLM의 "의견"을 받아 기존 결정론 엔진이 집행. 한국 개인 개발자들의 패턴.',
    example: 'OctoBot ChatGPT 모드',
    note: 'risk-gate 필수',
    risk: 'mid',
  },
  {
    n: '④',
    title: '디스크리션 보유 멀티에이전트',
    desc: '애널리스트·트레이더·리스크 매니저 역할극. 대표 프레임워크조차 거래소 실행 계층이 없는 리서치용.',
    example: 'TradingAgents (85.1k★)',
    note: '실행 계층 없음',
    risk: 'high',
  },
]

const riskBadge = {
  low: <Badge>실운용 적합</Badge>,
  mid: <Badge variant="warn">조건부</Badge>,
  high: <Badge variant="destructive">리서치 전용</Badge>,
}

export function LlmRoleLadder() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>LLM이 앉는 자리 4단계 — 위로 갈수록 자율성이 크고, 실전 채택은 적다</CardTitle>
        <CardDescription>
          2026년 중반 실전 구현 기준. "AI 에이전트 봇"이라는 한 단어 아래 전혀 다른 네 가지가 섞여
          유통된다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {levels.map((l, i) => (
            <motion.div
              key={l.n}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.45 }}
              className="flex items-start gap-3 rounded-xl border border-line bg-panel-2 p-3.5"
              style={{ marginLeft: `${i * 4}%` }}
            >
              <span className="text-[18px] font-extrabold text-accent leading-none mt-0.5">{l.n}</span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13.5px] font-bold text-ink">{l.title}</span>
                  <span className="text-[11.5px] text-faint">{l.example}</span>
                  <span className="ml-auto">{riskBadge[l.risk as keyof typeof riskBadge]}</span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-mut">{l.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
      <CardFooter>출처: 원장 S2–S4, S9–S12, S3 — §3.1 본문과 동일 분류</CardFooter>
    </Card>
  )
}
