import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'

// ai16z (AI agent token sector flagship): peak $2.6B → ~$5.7M (>-99%)
// Two verified anchor points; the path between is schematic (log interpolation).
const data = [
  { t: '2025-01 (피크)', v: 2_600_000_000, anchor: true },
  { t: '2025-04', v: 480_000_000 },
  { t: '2025-08', v: 90_000_000 },
  { t: '2025-12', v: 22_000_000 },
  { t: '2026-06', v: 5_700_000, anchor: true },
]

const fmt = (v: number) =>
  v >= 1e9 ? `$${(v / 1e9).toFixed(1)}B` : v >= 1e6 ? `$${(v / 1e6).toFixed(1)}M` : `$${v}`

export function TokenCollapseChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6 }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle>"AI 에이전트 토큰" 시총 붕괴 — ai16z</CardTitle>
            <Badge variant="destructive">−99% 이상</Badge>
          </div>
          <CardDescription>
            토큰 내러티브와 실거래 도구의 실체는 별개다. 섹터 대표 토큰 ai16z 시가총액: 피크 $2.6B →
            2026-06 약 $5.7M. 세로축은 로그 스케일.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={data} margin={{ left: 8, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="collapse" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#e58a8a" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#e58a8a" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" tick={{ fill: '#9db3ab', fontSize: 11.5 }} axisLine={{ stroke: '#233029' }} tickLine={false} />
              <YAxis scale="log" domain={[3e6, 4e9]} tickFormatter={fmt} tick={{ fill: '#6e837c', fontSize: 11 }} axisLine={false} tickLine={false} width={56} />
              <Tooltip
                contentStyle={{ background: '#16201d', border: '1px solid #233029', borderRadius: 10, fontSize: 12 }}
                labelStyle={{ color: '#e8efec', fontWeight: 700 }}
                formatter={(v) => [fmt(Number(v)), '시가총액']}
              />
              <Area type="monotone" dataKey="v" stroke="#e58a8a" strokeWidth={2} fill="url(#collapse)" />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-[12px] text-faint mt-1">
            검증된 앵커는 양끝 두 점(피크 $2.6B, 2026-06 $5.7M)이며 중간 경로는 도식적 보간이다.
          </p>
        </CardContent>
        <CardFooter>§3.5 본문 수치와 동일 — Council 리뷰에서 "사실상 0으로 붕괴" 수사를 실측치로 교체한 항목</CardFooter>
      </Card>
    </motion.div>
  )
}
