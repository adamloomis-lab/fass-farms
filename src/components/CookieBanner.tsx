import { useEffect, useState } from 'react'
import { Link } from 'wouter'

const STORAGE_KEY = 'cookie-consent'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY)) return
    const t = setTimeout(() => setVisible(true), 700)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  function decline() {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-3 left-3 right-3 z-50 mx-auto max-w-2xl rounded border border-outline bg-surface-dim px-5 py-4 shadow-lg sm:bottom-4 sm:left-4 sm:right-4"
    >
      <p className="text-body-sm text-on-surface-variant">
        This site uses cookies to keep things running smoothly. We never sell your data.{' '}
        <Link href="/privacy" className="font-semibold text-gold-dark underline hover:text-ink">
          Privacy Policy
        </Link>
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <button
          onClick={accept}
          className="rounded bg-gold px-5 py-2 font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-on-gold transition-colors hover:bg-gold-dark hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark"
        >
          Sounds Good
        </button>
        <button
          onClick={decline}
          className="rounded border border-outline px-5 py-2 font-body text-[13px] font-semibold uppercase tracking-[0.12em] text-on-surface-variant transition-colors hover:border-gold-dark hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark"
        >
          No Thanks
        </button>
      </div>
    </div>
  )
}
