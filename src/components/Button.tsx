import { Link } from 'wouter'
import type { ReactNode } from 'react'

type Variant = 'gold' | 'outline' | 'barn' | 'field' | 'light'

const base =
  'inline-flex items-center justify-center gap-2 font-body font-semibold uppercase tracking-[0.14em] text-[13px] px-7 py-3.5 rounded transition-all active:scale-[0.98]'

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-on-gold hover:bg-gold-dark hover:text-white shadow-[0_10px_30px_-12px_rgba(158,114,32,0.7)]',
  outline: 'border border-ink/25 text-ink hover:border-ink/60 hover:bg-ink/5',
  barn: 'bg-barn text-white hover:bg-barn-dark shadow-[0_10px_30px_-12px_rgba(155,45,32,0.6)]',
  field: 'bg-field text-white hover:bg-field-dark shadow-[0_10px_30px_-12px_rgba(74,124,63,0.6)]',
  light: 'border border-white/40 text-white hover:border-white hover:bg-white/10',
}

interface Props {
  readonly href: string
  readonly variant?: Variant
  readonly children: ReactNode
  readonly className?: string
  readonly external?: boolean
}

export default function Button({ href, variant = 'gold', children, className = '', external }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (href.startsWith('/') && !external) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cls}
    >
      {children}
    </a>
  )
}
