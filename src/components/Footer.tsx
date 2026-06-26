import { Link } from 'wouter'
import { Mail, MapPin, Facebook, Youtube, Star } from 'lucide-react'
import { company, brands } from '../data/site'

const explore = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Down Home Beef', href: '/down-home-beef' },
  { label: 'A & E Feeds', href: '/feed' },
  { label: 'Feed Products', href: '/feed-products' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-outline bg-surface-dim text-on-surface-variant">
      {/* We'd Love Your Feedback — Google review prompt (site-wide) */}
      <div className="border-b border-outline bg-gold/10">
        <div className="container-x flex flex-col items-center gap-5 py-10 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex items-start gap-4">
            <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark sm:inline-flex">
              <Star size={22} />
            </span>
            <div>
              <h3 className="font-display text-headline-sm text-ink">We'd Love Your Feedback!</h3>
              <p className="mt-1 max-w-xl text-body-md">
                Your support means the world to our family. If you've purchased our beef or feed,
                we'd be grateful if you'd share your experience on Google.
              </p>
            </div>
          </div>
          <a
            href={company.review}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded bg-gold px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-on-gold transition-colors hover:bg-gold-dark hover:text-white"
          >
            <Star size={16} /> Leave a Review
          </a>
        </div>
      </div>

      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/images/logo-fass-farms.png"
            alt="Fass Farms LLC"
            width={220}
            height={150}
            className="h-24 w-auto"
          />
          <p className="mt-5 max-w-xs text-body-md">{company.shortBlurb}</p>
          <div className="mt-5 flex gap-3">
            <a
              href={company.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline text-ink transition-colors hover:border-gold hover:text-gold-dark"
              aria-label="Fass Farms on Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href={company.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded border border-outline text-ink transition-colors hover:border-gold hover:text-gold-dark"
              aria-label="Down Home Beef on YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-headline-sm text-ink">Our Brands</h3>
          <ul className="mt-5 space-y-4 text-body-md">
            <li>
              <Link href={brands.beef.path} className="group block hover:text-gold-dark">
                <span className="font-semibold text-on-surface group-hover:text-gold-dark">
                  {brands.beef.name}
                </span>
                <span className="block text-sm">Premium farm-raised beef</span>
              </Link>
            </li>
            <li>
              <Link href={brands.feed.path} className="group block hover:text-gold-dark">
                <span className="font-semibold text-on-surface group-hover:text-gold-dark">
                  {brands.feed.name}
                </span>
                <span className="block text-sm">ADM feed dealer &amp; nutrition</span>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-headline-sm text-ink">Contact</h3>
          <ul className="mt-5 space-y-4 text-body-md">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold-dark" />
              <a href={company.mapsDir} target="_blank" rel="noopener noreferrer" className="hover:text-gold-dark">
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </a>
            </li>
            <li>
              <a href={company.emailHref} className="flex items-start gap-3 break-all hover:text-gold-dark">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold-dark" />
                <span>{company.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-headline-sm text-ink">Explore</h3>
          <ul className="mt-5 space-y-3 text-body-md">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold-dark">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-outline">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-center sm:flex-row sm:text-left">
          <span className="text-label-sm uppercase tracking-[0.14em] text-muted">
            © {year} {company.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-label-sm uppercase tracking-[0.14em] text-muted hover:text-gold-dark"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <span className="text-label-sm uppercase tracking-[0.14em] text-muted">
            Website by{' '}
            <a
              href="https://adamloomismarketing.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface-variant transition-colors hover:text-gold-dark"
            >
              Adam Loomis Marketing
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
