import * as React from 'react'
import { cn } from '../../lib/utils'

const variants = {
  default: 'bg-accent/15 text-accent border-transparent',
  outline: 'border-line text-mut',
  destructive: 'bg-neg/15 text-neg border-transparent',
  warn: 'bg-warn/15 text-warn border-transparent',
} as const

export function Badge({
  className,
  variant = 'default',
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { variant?: keyof typeof variants }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold',
        variants[variant],
        className,
      )}
      {...props}
    />
  )
}
