import { ShoppingBag, MapPin, Mail } from 'lucide-react'
import { company, beefShopUrl } from '../data/site'

// Elevated floating mobile action capsule. Fass Farms has no public phone, so
// the money action is the beef shop (primary, gold glow), plus directions and
// email as glassy secondary buttons. Mobile only (hidden on lg+).
export default function MobileActionBar() {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 px-4 lg:hidden"
      style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.75rem)' }}
    >
      <div className="mx-auto flex max-w-md items-stretch gap-2 rounded-2xl border border-white/10 bg-black/80 p-2 shadow-[0_18px_50px_-12px_rgba(0,0,0,0.7)] backdrop-blur-xl">
        <a
          href={company.mapsDir}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white/5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors active:scale-95 active:bg-white/10"
        >
          <MapPin size={19} className="text-gold-light" aria-hidden="true" />
          Directions
        </a>
        <a
          href={company.emailHref}
          className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl bg-white/5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors active:scale-95 active:bg-white/10"
        >
          <Mail size={19} className="text-gold-light" aria-hidden="true" />
          Email
        </a>
        <a
          href={beefShopUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group glow-pulse relative flex flex-[1.4] flex-col items-center justify-center gap-1 overflow-hidden rounded-xl bg-gold py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-on-gold transition-transform active:scale-95"
        >
          <span
            aria-hidden="true"
            className="sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/40 blur-md"
            style={{ transform: 'translateX(-130%) skewX(-12deg)' }}
          />
          <ShoppingBag size={19} aria-hidden="true" />
          Shop Beef
        </a>
      </div>
    </nav>
  )
}
