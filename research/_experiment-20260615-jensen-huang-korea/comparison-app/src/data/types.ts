export interface Metric {
  value: number | string
  measured: boolean
  note?: string
}
export interface Diff {
  metric: string
  baseline?: number | null
  skill?: number | string
  baseline_sec?: number
  skill_sec?: number
  ratio?: string
  ratio_x?: number
  label?: string
  measured?: boolean
  baseline_measured?: boolean
  skill_measured?: boolean
  note?: string
  unit?: string
}
export interface Qual {
  question: string
  baseline_answer: string
  skill_answer: string
  skill_citations: string[]
}
export interface Metrics {
  topic: string
  skill_version: string
  date: string
  baseline: Record<string, Metric | string[] | string>
  skill: Record<string, Metric | Record<string, number> | string>
  qualitative: Qual[]
  differentiators: {
    lead: Diff[]
    secondary: Diff[]
    cost: Diff[]
    hero: { metric: string; baseline: number; skill: number; ratio_x: number; label: string }
  }
}
