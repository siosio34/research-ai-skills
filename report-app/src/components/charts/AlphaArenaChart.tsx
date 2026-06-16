import { BarChart, Bar, Cell, XAxis, YAxis, ReferenceLine, ResponsiveContainer, Tooltip, LabelList } from 'recharts'
import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Badge } from '../ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs'

const POS = '#6fd3b8'
const NEG = '#e58a8a'

// S1 final: 2025-10-18 → 11-04, $10k each, live on Hyperliquid, fees incl. [S15][S17]
const s1Final = [
  { name: 'Qwen3 Max', v: 22.3 },
  { name: 'DeepSeek', v: 4.89 },
  { name: 'Claude S4.5', v: -30.81 },
  { name: 'Grok 4', v: -45.3 },
  { name: 'Gemini 2.5P', v: -56.71 },
  { name: 'GPT-5', v: -62.66 },
]
// mid-run snapshot 2025-10-31 [S16]
const s1Mid = [
  { name: 'DeepSeek', v: 48 },
  { name: 'Qwen3 Max', v: 31 },
  { name: 'Claude S4.5', v: -12 },
  { name: 'Grok 4', v: -39 },
  { name: 'Gemini 2.5P', v: -67 },
  { name: 'GPT-5', v: -75 },
]
// Season 1.5 (2026) — Grok flipped from -45% to winner [S18]
const s15 = [
  { name: 'Grok 4.20', v: 12.11 },
  { name: 'GPT-5.1', v: -3.4 },
  { name: 'Gemini 3 Pro', v: -5.7 },
  { name: 'Claude Sonnet', v: -14.3 },
]

function ReturnsBar({ data }: { data: { name: string; v: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={data.length * 44 + 30}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 56, top: 4 }}>
        <XAxis type="number" domain={[-80, 60]} hide />
        <YAxis
          type="category"
          dataKey="name"
          width={92}
          tick={{ fill: '#9db3ab', fontSize: 12, fontWeight: 600 }}
          axisLine={false}
          tickLine={false}
        />
        <ReferenceLine x={0} stroke="#233029" />
        <Tooltip
          cursor={{ fill: 'rgba(111,211,184,0.05)' }}
          contentStyle={{ background: '#16201d', border: '1px solid #233029', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: '#e8efec', fontWeight: 700 }}
          formatter={(v) => [`${Number(v) > 0 ? '+' : ''}${v}%`, '수익률']}
        />
        <Bar dataKey="v" radius={[4, 4, 4, 4]} barSize={20} isAnimationActive animationDuration={900}>
          {data.map((d) => (
            <Cell key={d.name} fill={d.v >= 0 ? POS : NEG} fillOpacity={0.85} />
          ))}
          <LabelList
            dataKey="v"
            position="right"
            formatter={(v) => `${Number(v) > 0 ? '+' : ''}${v}%`}
            style={{ fill: '#e8efec', fontSize: 12, fontWeight: 700 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function AlphaArenaChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <CardTitle>Alpha Arena — 유일한 규모 있는 LLM 실거래 공개 실험</CardTitle>
            <Badge variant="destructive">실자금 · 수수료 포함</Badge>
          </div>
          <CardDescription>
            모델당 $10,000 실자금, Hyperliquid 무기한선물, 인간 개입 없음. 시즌 1(17일)에서 6개 중 4개
            손실, 합산 약 −28%. 중간 1위 DeepSeek(+48%)는 4일 만에 +4.9%로 — 순위는 노이즈다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="final">
            <TabsList className="mb-3">
              <TabsTrigger value="final">S1 최종 (11-04)</TabsTrigger>
              <TabsTrigger value="mid">S1 중간 (10-31)</TabsTrigger>
              <TabsTrigger value="s15">시즌 1.5 (2026)</TabsTrigger>
            </TabsList>
            <TabsContent value="final">
              <ReturnsBar data={s1Final} />
            </TabsContent>
            <TabsContent value="mid">
              <ReturnsBar data={s1Mid} />
            </TabsContent>
            <TabsContent value="s15">
              <ReturnsBar data={s15} />
              <p className="text-[12px] text-faint mt-2">
                S1 꼴찌권이던 Grok이 S1.5 유일한 흑자 — 시즌 간 순위 비일관성은 "스킬이 아니라 노이즈"
                해석을 지지한다.
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter>
          출처: 원장 S15(Protos, B) · S16(Datawallet, B) · S17(최종 집계, B) — 본 보고서가 증거로 쓰는
          것은 순위가 아니라 "수수료 지배·합산 손실"이라는 6계좌 공통 신호다.
        </CardFooter>
      </Card>
    </motion.div>
  )
}
