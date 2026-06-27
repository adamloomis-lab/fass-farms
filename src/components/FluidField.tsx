import type { ChangeEvent } from 'react'
import type { LucideIcon } from 'lucide-react'

// Shared "fluid" form controls for Fass Farms, tuned for the parchment form
// surface: floating-label fields (harvest-gold underline + focus glow), single
// select icon cards, a sheened submit button, and the animated thank-you
// checkmark. Brand accent = harvest gold (--color-gold).

interface FloatFieldProps {
  name: string
  label: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  type?: string
  required?: boolean
  textarea?: boolean
  rows?: number
  idPrefix?: string
  accent?: 'gold' | 'barn'
}

const ACCENTS = {
  gold: {
    wrap: 'focus-within:border-gold/60 focus-within:shadow-[0_10px_30px_-14px_rgba(194,145,58,0.5)]',
    label: 'peer-focus:text-gold-dark',
    bar: 'bg-gold',
  },
  barn: {
    wrap: 'focus-within:border-barn/60 focus-within:shadow-[0_10px_30px_-14px_rgba(155,45,32,0.45)]',
    label: 'peer-focus:text-barn',
    bar: 'bg-barn',
  },
} as const

export function FloatField({
  name, label, value, onChange, type = 'text', required, textarea, rows = 5, idPrefix = 'f', accent = 'gold',
}: FloatFieldProps) {
  const id = `${idPrefix}-${name}`
  const a = ACCENTS[accent]
  const input =
    'peer w-full bg-transparent px-4 pt-6 pb-2 font-body text-body-md text-ink placeholder-transparent outline-none'
  const labelCls =
    'pointer-events-none absolute left-4 top-4 origin-left font-body text-body-md text-muted transition-all duration-200 ' +
    `peer-focus:top-2 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.16em] ${a.label} ` +
    'peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.16em] peer-[:not(:placeholder-shown)]:text-on-surface-variant'
  return (
    <div className={`group relative rounded border border-outline bg-surface transition-all duration-300 focus-within:bg-surface-card ${a.wrap}`}>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required={required}
          placeholder=" "
          value={value}
          onChange={onChange}
          className={`${input} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          name={name}
          required={required}
          placeholder=" "
          value={value}
          onChange={onChange}
          className={input}
        />
      )}
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="ml-1 text-barn">*</span>}
      </label>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-1/2 h-0.5 w-[calc(100%-2rem)] -translate-x-1/2 scale-x-0 transition-transform duration-300 peer-focus:scale-x-100 ${a.bar}`}
      />
    </div>
  )
}

export interface IconCardOption {
  value: string
  label: string
  Icon: LucideIcon
}

interface IconCardSelectProps {
  options: IconCardOption[]
  value: string
  onChange: (value: string) => void
  legend: string
}

// Single-select icon cards (replaces a subject <select>). Active card = gold
// fill. The chosen value is mirrored verbatim into a hidden input by the parent.
export function IconCardSelect({ options, value, onChange, legend }: IconCardSelectProps) {
  return (
    <fieldset>
      <legend className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant">
        {legend}
      </legend>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {options.map(({ value: v, label, Icon }) => {
          const active = v === value
          return (
            <button
              key={v}
              type="button"
              onClick={() => onChange(v)}
              aria-pressed={active}
              className={`group flex flex-col items-center justify-center gap-2 rounded border px-3 py-4 text-center transition-all duration-200 active:scale-[0.97] ${
                active
                  ? 'border-gold bg-gold text-on-gold shadow-[0_10px_26px_-12px_rgba(194,145,58,0.7)]'
                  : 'border-outline bg-surface text-on-surface hover:border-gold/60 hover:bg-gold/5'
              }`}
            >
              <Icon
                size={22}
                aria-hidden="true"
                className={active ? 'text-on-gold' : 'text-gold-dark'}
              />
              <span className="text-[12.5px] font-semibold leading-tight">{label}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

// Animated drawn checkmark for the personalized thank-you state.
export function SuccessCheck({ color = '#7a5718' }: { readonly color?: string }) {
  return (
    <svg viewBox="0 0 52 52" className="h-16 w-16" aria-hidden="true">
      <circle
        cx="26" cy="26" r="24" fill="none" stroke={color} strokeWidth="3"
        strokeDasharray="151" strokeDashoffset="151"
        style={{ animation: 'draw-check 0.6s ease forwards' }}
      />
      <path
        d="M15 27 l7 7 l15 -16" fill="none" stroke={color} strokeWidth="4"
        strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="40" strokeDashoffset="40"
        style={{ animation: 'draw-check 0.4s 0.5s ease forwards' }}
      />
    </svg>
  )
}

// Sheened, glowing brand submit button used by the fluid forms.
export function SheenSubmit({
  children, accent = 'gold',
}: {
  readonly children: React.ReactNode
  readonly accent?: 'gold' | 'barn'
}) {
  const cls =
    accent === 'barn'
      ? 'bg-barn text-white hover:bg-barn-dark'
      : 'glow-pulse bg-gold text-on-gold hover:bg-gold-dark hover:text-white'
  return (
    <button
      type="submit"
      className={`group relative w-full overflow-hidden rounded px-8 py-4 font-body text-[13px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 active:scale-[0.99] ${cls}`}
    >
      <span
        aria-hidden="true"
        className="sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/40 blur-md"
        style={{ transform: 'translateX(-130%) skewX(-12deg)' }}
      />
      <span className="relative">{children}</span>
    </button>
  )
}
