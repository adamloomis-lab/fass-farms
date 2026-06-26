import type { ReactNode } from 'react'

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  readonly title: string
  readonly updated: string
  readonly children: ReactNode
}) {
  return (
    <article className="paper py-20 md:py-28">
      <div className="container-x mx-auto max-w-3xl">
        <p className="eyebrow">Fass Farms LLC</p>
        <h1 className="mt-4 font-display text-headline-lg text-ink md:text-display-lg-mobile">{title}</h1>
        <p className="mt-3 text-label-sm uppercase tracking-[0.16em] text-muted">Last updated {updated}</p>
        <span className="hr-rule mt-6 block w-14" />
        <div className="legal-prose mt-8 space-y-5 text-body-md text-on-surface-variant [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-headline-sm [&_h2]:text-ink [&_a]:text-gold-dark [&_a:hover]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          {children}
        </div>
      </div>
    </article>
  )
}
