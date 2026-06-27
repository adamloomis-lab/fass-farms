import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'wouter'
import { X, Mail, MapPin, ShoppingBag, ArrowRight, Facebook, Youtube } from 'lucide-react'
import { company, beefShopUrl } from '../data/site'

export interface MobileMenuProps {
  readonly open: boolean
  readonly onClose: () => void
}

const links = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Down Home Beef', href: '/down-home-beef' },
  { label: 'A & E Feeds', href: '/feed' },
  { label: 'Feed Products', href: '/feed-products' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

// Full-screen, high-trust mobile navigation for the dual-brand farm. Parchment
// dark panel slides in from the right with a staggered link entrance and
// prominent Shop Beef + Contact CTAs. Preserves every nav link/target.
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [shown, setShown] = useState(false)
  const [location] = useLocation()

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      // Double rAF so the panel paints in its off-screen state before we
      // flip `shown`, guaranteeing the transform transition actually runs.
      let raf2 = 0
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setShown(true))
      })
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose()
      }
      window.addEventListener('keydown', onKey)
      return () => {
        cancelAnimationFrame(raf1)
        cancelAnimationFrame(raf2)
        document.body.style.overflow = ''
        window.removeEventListener('keydown', onKey)
      }
    }
    setShown(false)
    document.body.style.overflow = ''
  }, [open, onClose])

  if (!open) return null
  // SSR guard — document only exists in the browser.
  if (typeof document === 'undefined') return null

  // IMPORTANT: render at document.body via portal so the panel's fixed
  // positioning escapes the header's containing block. The header uses
  // `backdrop-filter` (backdrop-blur) which makes it a containing block for
  // fixed descendants — that's why the menu was clipping to the header strip
  // before this portal was added.
  return createPortal(
    <div
      className="fixed inset-0 z-[60] xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-300 ${
          shown ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <div
        className={`relative ml-auto flex h-full w-full max-w-sm flex-col overflow-y-auto bg-ink text-white shadow-[0_0_60px_-10px_rgba(0,0,0,0.7)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          shown ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex min-h-full flex-col px-7 pb-10 pt-6">
          <div className="flex items-center justify-between">
            <img
              src="/images/logo-fass-farms.png"
              alt={company.name}
              className="h-14 w-auto brightness-0 invert"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <X size={24} />
            </button>
          </div>

          <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1.5 text-label-sm uppercase tracking-[0.16em] font-semibold text-on-gold">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink" /> Nebraska Family Farm
          </span>

          <nav className="mt-6 flex flex-col">
            {links.map((l, i) => {
              const active = l.href === location
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={onClose}
                  className={`group flex items-center justify-between border-b border-white/10 py-4 font-display text-headline-sm uppercase transition-transform duration-500 motion-reduce:transition-none hover:text-gold-light ${
                    active ? 'text-gold-light' : 'text-white/90'
                  } ${shown ? 'translate-x-0' : 'translate-x-6'}`}
                  style={{ transitionDelay: `${120 + i * 60}ms` }}
                >
                  {l.label}
                  <ArrowRight
                    size={20}
                    className="text-white/30 transition-all group-hover:translate-x-1 group-hover:text-gold-light"
                    aria-hidden="true"
                  />
                </Link>
              )
            })}
          </nav>

          <div
            className={`mt-8 flex flex-col gap-3 transition-transform duration-500 motion-reduce:transition-none ${
              shown ? 'translate-y-0' : 'translate-y-4'
            }`}
            style={{ transitionDelay: `${120 + links.length * 60 + 60}ms` }}
          >
            <a
              href={beefShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-4 font-body text-label-lg uppercase tracking-widest font-semibold text-on-gold shadow-[0_14px_36px_-12px_rgba(194,145,58,0.7)]"
            >
              <ShoppingBag size={18} /> Shop Beef
            </a>
            <Link
              href="/contact"
              onClick={onClose}
              className="flex items-center justify-center gap-2 rounded-lg border-2 border-white/80 px-6 py-4 font-body text-label-lg uppercase tracking-widest font-semibold text-white transition-colors hover:bg-white hover:text-ink"
            >
              <Mail size={18} /> Contact the Farm
            </Link>
          </div>

          <div className="mt-auto space-y-3 pt-10 font-body text-body-md text-white/70">
            <a
              href={company.mapsDir}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-white"
            >
              <MapPin size={18} className="shrink-0 text-gold-light" /> {company.addressOneLine}
            </a>
            <a href={company.emailHref} className="flex items-center gap-3 break-all hover:text-white">
              <Mail size={18} className="shrink-0 text-gold-light" /> {company.email}
            </a>
            <div className="flex items-center gap-4 pt-1">
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
                aria-label="Fass Farms on Facebook"
              >
                <Facebook size={18} className="text-gold-light" /> Facebook
              </a>
              <a
                href={company.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white"
                aria-label="Down Home Beef on YouTube"
              >
                <Youtube size={18} className="text-gold-light" /> YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
