import raw from './metrics.json'
import type { Metrics } from './types'

export const metrics = raw as unknown as Metrics

export function isMetric(v: unknown): v is { value: number | string; measured: boolean; note?: string } {
  return typeof v === 'object' && v !== null && 'value' in v && 'measured' in v
}
