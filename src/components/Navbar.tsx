import { useState } from 'react'
import { Link, useLocation } from 'wouter'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useScrolled } from '../hooks/useScrolled'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Down Home Beef', href: '/down-home-beef' },
  { label: 'A & E Feeds', href: '/feed' },
  { label: 'Feed Products', href: '/feed-products' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [location] = useLocation()
  const scrolled = useScrolled(20)

  const linkBase =
    'font-body text-[13.5px] font-medium tracking-[0.01em] transition-colors hover:text-gold-dark'

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? 'border-outline shadow-[0_2px_20px_-12px_rgba(34,31,24,0.4)]' : 'border-outline-variant'
      }`}
    >
      <nav className="container-x flex h-24 items-center justify-between gap-4 md:h-28">
        <Logo className="h-16 shrink-0 md:h-20" />

        <div className="hidden items-center gap-6 xl:flex">
          {links.slice(0, -1).map((l) => {
            const active = l.href === location
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`${linkBase} ${active ? 'text-gold-dark' : 'text-on-surface'}`}
              >
                {l.label}
              </Link>
            )
          })}
          <Link
            href="/contact"
            className="inline-flex items-center rounded bg-gold px-6 py-3 font-body text-[12.5px] font-semibold uppercase tracking-[0.14em] text-on-gold transition-colors hover:bg-gold-dark hover:text-white"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-ink xl:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-outline-variant bg-background xl:hidden">
          <div className="container-x flex flex-col gap-1 py-5">
            {links.map((l) => {
              const active = l.href === location
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`rounded px-2 py-3 font-body text-sm font-medium ${
                    active ? 'text-gold-dark' : 'text-on-surface'
                  } hover:bg-surface-container`}
                >
                  {l.label}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
