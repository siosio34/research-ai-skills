import { cn } from '../lib/cn'

export function Badge({ measured, className }: { measured: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-1.5 py-0.5 text-[10.5px] font-bold tracking-wide align-middle',
        measured
          ? 'bg-[var(--color-accent-soft)] text-[var(--color-accent-ink)]'
          : 'bg-[var(--color-warn)]/15 text-[var(--color-warn)]',
        className,
      )}
      title={measured ? '실측: metrics.json에서 직접 측정' : '추정: 측정 불가로 추정치 (방법론 참고)'}
    >
      {measured ? '측정' : '추정'}
    </span>
  )
}
