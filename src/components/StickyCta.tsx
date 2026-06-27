import { useEffect, useState } from 'react'
import { useLocation } from 'wouter'
import { ShoppingBag, ArrowRight } from 'lucide-react'
import { beefShopUrl } from '../data/site'

// Desktop-only floating "Shop Beef" pill, shown once the visitor scrolls past
// the hero. A glowing, sheened harvest-gold capsule linking to the Barn2Door
// beef shop (the farm's primary money action).
export default function StickyCta() {
  const [show, setShow] = useState(false)
  const [location] = useLocation()

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('hero')
      const threshold =
        hero && hero.offsetHeight > 0
          ? hero.offsetTop + hero.offsetHeight - 80
          : window.innerHeight * 0.6
      setShow(window.scrollY > threshold)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location])

  return (
    <a
      href={beefShopUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group glow-pulse fixed bottom-8 right-8 z-40 hidden items-center gap-2.5 overflow-hidden rounded-full bg-gold px-7 py-4 font-body text-[13px] font-bold uppercase tracking-[0.16em] text-on-gold ring-1 ring-white/20 transition-all duration-300 hover:scale-[1.04] hover:bg-gold-dark hover:text-white lg:flex ${
        show
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-5 opacity-0'
      }`}
    >
      <span
        aria-hidden="true"
        className="sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/40 blur-md"
        style={{ transform: 'translateX(-130%) skewX(-12deg)' }}
      />
      <ShoppingBag size={18} aria-hidden="true" /> Shop Beef
      <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </a>
  )
}
