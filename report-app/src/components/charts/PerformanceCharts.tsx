import {
  BarChart, Bar, Cell, XAxis, YAxis, ReferenceLine, ResponsiveContainer, Tooltip, LabelList,
  ComposedChart, Line,
} from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'

const POS = '#6fd3b8'
const NEG = '#e58a8a'
const WARN = '#e0c270'

// FINSABER (KDD 2026): survivorship-bias-controlled 20y backtest [S22]
const sharpe = [
  { name: '단순 보유 (Buy & Hold)', v: 0.703 },
  { name: 'FinMem (LLM 에이전트)', v: -0.228 },
]

// Alpha Arena S1: trades vs fees [S15][S16]
const feesTrades = [
  { name: 'Gemini 2.5P', trades: 238, fees: 1331 },
  { name: 'Qwen3 Max', trades: 43, fees: 1654 },
  { name: 'Claude S4.5', trades: 38, fees: null },
]

// Funding-rate harvest yield compression [S68]
const funding = [
  { period: '2022 (음펀딩 꼬리)', v: -6 },
  { period: '2024 평균', v: 19 },
  { period: '2026 Q2 관측', v: 5 },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' as const },
}

export function PerformanceCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>편향 통제 후 LLM 알파는 소멸한다</CardTitle>
            <CardDescription>
              FINSABER(KDD 2026) — 상장폐지 종목 포함 20년 데이터 재평가, Sharpe 비율.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <BarChart data={sharpe} layout="vertical" margin={{ left: 8, right: 56 }}>
                <XAxis type="number" domain={[-0.4, 0.9]} hide />
                <YAxis type="category" dataKey="name" width={150} tick={{ fill: '#9db3ab', fontSize: 11.5, fontWeight: 600 }} axisLine={false} tickLine={false} />
                <ReferenceLine x={0} stroke="#233029" />
                <Bar dataKey="v" radius={4} barSize={22}>
                  {sharpe.map((d) => <Cell key={d.name} fill={d.v >= 0 ? POS : NEG} fillOpacity={0.85} />)}
                  <LabelList dataKey="v" position="right" style={{ fill: '#e8efec', fontSize: 12, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter>유명 LLM 에이전트의 백테스트 알파는 "평가 방법론의 산물" — 원장 S22 (A급, 동료심사)</CardFooter>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ duration: 0.55, delay: 0.08 }}>
        <Card className="h-full">
          <CardHeader>
            <CardTitle>수수료가 손익의 부호를 뒤집는다</CardTitle>
            <CardDescription>
              Alpha Arena S1 — 거래 횟수(막대)와 누적 수수료(선, $). Gemini는 수수료만 시작 자본의 13%.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={150}>
              <ComposedChart data={feesTrades} margin={{ left: -16, right: 8 }}>
                <XAxis dataKey="name" tick={{ fill: '#9db3ab', fontSize: 11.5, fontWeight: 600 }} axisLine={{ stroke: '#233029' }} tickLine={false} />
                <YAxis yAxisId="t" tick={{ fill: '#6e837c', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="f" orientation="right" tick={{ fill: '#e0c270', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#16201d', border: '1px solid #233029', borderRadius: 10, fontSize: 12 }}
                  labelStyle={{ color: '#e8efec', fontWeight: 700 }}
                />
                <Bar yAxisId="t" dataKey="trades" name="거래 횟수" fill="#3d8a76" fillOpacity={0.7} radius={4} barSize={26} />
                <Line yAxisId="f" dataKey="fees" name="수수료($)" stroke={WARN} strokeWidth={2} dot={{ fill: WARN, r: 4 }} connectNulls />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter>"PnL was dominated by trading costs" — nof1 운영자 인정. 원장 S15 C4·C5</CardFooter>
        </Card>
      </motion.div>

      <motion.div {...fadeUp} transition={{ duration: 0.55, delay: 0.16 }} className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>"검증된 수익"조차 알파가 아니고, 압축되는 중이다 — 펀딩비 수확 연환산 수익률</CardTitle>
            <CardDescription>
              유일하게 공개 근거로 수익이 확인되는 경로(펀딩비/베이시스 수확)의 온체인 관측치. 음(−)펀딩
              꼬리가 존재하고, 자본 유입으로 수익률이 압축되고 있다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={funding} margin={{ left: -20, right: 8 }}>
                <XAxis dataKey="period" tick={{ fill: '#9db3ab', fontSize: 12, fontWeight: 600 }} axisLine={{ stroke: '#233029' }} tickLine={false} />
                <YAxis tick={{ fill: '#6e837c', fontSize: 11 }} unit="%" axisLine={false} tickLine={false} />
                <ReferenceLine y={0} stroke="#233029" />
                <Tooltip
                  cursor={{ fill: 'rgba(111,211,184,0.05)' }}
                  contentStyle={{ background: '#16201d', border: '1px solid #233029', borderRadius: 10, fontSize: 12 }}
                  labelStyle={{ color: '#e8efec', fontWeight: 700 }}
                  formatter={(v) => [`${Number(v) > 0 ? '+' : ''}${v}% (연환산)`, '수익률']}
                />
                <Bar dataKey="v" radius={4} barSize={48}>
                  {funding.map((d) => <Cell key={d.period} fill={d.v >= 0 ? POS : NEG} fillOpacity={0.85} />)}
                  <LabelList dataKey="v" position="top" formatter={(v) => `${Number(v) > 0 ? '+' : ''}${v}%`} style={{ fill: '#e8efec', fontSize: 12.5, fontWeight: 700 }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <p className="text-[12px] text-faint mt-1">
              2026 Q2 값은 "한 자릿수" 관측의 대표치(5%)로 표시 — 정확한 점추정치가 아니라 구간이다. 이 경로에
              LLM이 기여한다는 공개 증거는 없다.
            </p>
          </CardContent>
          <CardFooter>출처: 원장 S68 (온체인 데이터 관측, B) · S69 (김프 차익 학술 전수, A)</CardFooter>
        </Card>
      </motion.div>
    </div>
  )
}
