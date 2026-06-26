import { ShoppingBag, MapPin, Mail } from 'lucide-react'
import { company, beefShopUrl } from '../data/site'

// Sticky mobile action bar — Fass Farms has no public phone; the money action is
// the beef shop, plus directions and email. Mobile only (hidden on lg+).
const ACCENT = 'var(--color-gold)'
const c = company as Record<string, any>
const items = [
  { href: beefShopUrl, label: 'Shop Beef', Icon: ShoppingBag, ext: true },
  { href: c.mapsDir, label: 'Directions', Icon: MapPin, ext: true },
  { href: c.emailHref, label: 'Email', Icon: Mail, ext: false },
]

export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-white/10 bg-black/92 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {items.map(({ href, label, Icon, ext }) => (
        <a
          key={label}
          href={href}
          {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex flex-col items-center justify-center gap-1 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-opacity active:opacity-70"
        >
          <Icon size={20} style={{ color: ACCENT }} aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>
  )
}
