import {
  BarChart, Bar, XAxis, YAxis, Cell, ResponsiveContainer, LabelList, Tooltip,
} from 'recharts'

const ACCENT = '#0b6e63'
const BASE = '#9aa0a8'

/** Source-type diversity: baseline (2 types) vs skill (11 types) as grouped counts. */
export function DiversityChart() {
  const data = [
    { name: '미사용 (스킬 X)', types: 2, fill: BASE },
    { name: '스킬 사용', types: 11, fill: ACCENT },
  ]
  return (
    <ResponsiveContainer width="100%" height={170}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 40, top: 6, bottom: 6 }}>
        <XAxis type="number" hide domain={[0, 12]} />
        <YAxis type="category" dataKey="name" width={110} tick={{ fontSize: 13, fill: '#585d66' }} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: 'rgba(0,0,0,0.03)' }} formatter={(v) => [`${v}종`, '출처 유형'] as [string, string]} />
        <Bar dataKey="types" radius={[0, 6, 6, 0]} barSize={34}>
          {data.map((d, i) => <Cell key={i} fill={d.fill} />)}
          <LabelList dataKey="types" position="right" formatter={(v) => `${v}종`} style={{ fontSize: 13, fontWeight: 700, fill: '#17191d' }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

/** Skill source-type distribution (composition of the 147-source ledger). */
export function SourceTypeDist({ dist }: { dist: Record<string, number> }) {
  const labelMap: Record<string, string> = {
    news: '뉴스', vendor_official: '1차·공식', video: '영상 자막', data: '시장데이터',
    sentiment: '센티먼트', social: '소셜(X)', blog: '블로그', analyst: '애널리스트',
    filing: '공시', gov_primary: '정부 1차', opinion: '칼럼', uncategorized: '기타',
  }
  const data = Object.entries(dist)
    .map(([k, v]) => ({ name: labelMap[k] ?? k, v, primary: ['vendor_official', 'data', 'filing', 'gov_primary', 'video'].includes(k) }))
    .sort((a, b) => b.v - a.v)
  return (
    <ResponsiveContainer width="100%" height={290}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 34, top: 4, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="name" width={78} tick={{ fontSize: 12.5, fill: '#585d66' }} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: 'rgba(0,0,0,0.03)' }} formatter={(v) => [`${v}개`, '출처'] as [string, string]} />
        <Bar dataKey="v" radius={[0, 5, 5, 0]} barSize={16}>
          {data.map((d, i) => <Cell key={i} fill={d.primary ? ACCENT : BASE} />)}
          <LabelList dataKey="v" position="right" style={{ fontSize: 12, fontWeight: 700, fill: '#17191d' }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

/** Diverging ratio chart: lead-metric multiples (skill vs baseline). */
export function RatioChart({ rows }: { rows: { label: string; x: number; newGain?: boolean }[] }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(180, rows.length * 46)}>
      <BarChart data={rows} layout="vertical" margin={{ left: 8, right: 52, top: 4, bottom: 4 }}>
        <XAxis type="number" hide />
        <YAxis type="category" dataKey="label" width={150} tick={{ fontSize: 12.5, fill: '#585d66' }} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: 'rgba(0,0,0,0.03)' }} formatter={(v) => [`${v}×`, '스킬/미사용 배수'] as [string, string]} />
        <Bar dataKey="x" radius={[0, 6, 6, 0]} barSize={22} fill={ACCENT}>
          <LabelList dataKey="x" position="right" formatter={(v) => `${v}×`} style={{ fontSize: 12.5, fontWeight: 800, fill: '#074b43' }} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
