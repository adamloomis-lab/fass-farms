import { ArrowRight, ShoppingCart } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import BrandLockup from '../components/BrandLockup'
import BeefNotifySignup from '../components/BeefNotifySignup'
import Button from '../components/Button'
import { Quote } from 'lucide-react'
import { beefShopUrl, beefShares, beefReasons, beefSteps, beefTriad, brands, amandaQuote } from '../data/site'

export default function DownHomeBeef() {
  return (
    <>
      <PageHero
        eyebrow="Down Home Beef"
        title="An experience and flavor you'll come back to every time"
        intro="Grass-fed, Nebraska dry-aged beef you can trace right back to our pastures — sold by the quarter, half, or whole."
        photo="/images/beef-steaks.jpg"
      >
        <Button href={beefShopUrl} variant="gold" external>
          <ShoppingCart size={17} /> Shop Now
        </Button>
      </PageHero>

      <BrandLockup
        logo={brands.beef.logo}
        alt="Down Home Beef"
        tagline={brands.beef.subTagline}
      />

      {/* Why choose */}
      <section className="paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Why Choose Down Home Beef?" title="No weird stuff. Just incredible beef." />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {beefReasons.map((r) => (
              <div key={r.title} className="lift rounded-lg border border-outline bg-surface p-8">
                <h3 className="font-display text-headline-sm text-barn">{r.title}</h3>
                <p className="mt-3 text-body-md text-on-surface-variant">{r.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shares */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Offerings"
            title="Choose your share"
            intro="Every share includes a balanced variety of steaks, roasts, and ground beef. Processing fees are separate and paid to MK Meats."
          />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {beefShares.map((s) => (
              <div
                key={s.name}
                className="lift flex flex-col rounded-lg border border-outline bg-surface p-8 text-center"
              >
                <h3 className="font-display text-[30px] text-ink">{s.name}</h3>
                <p className="mt-2 text-label-sm uppercase tracking-[0.16em] text-gold-dark">
                  {s.freezer}
                </p>
                <p className="mt-4 flex-1 text-body-md text-on-surface-variant">{s.blurb}</p>
                <div className="mt-6">
                  <Button href={beefShopUrl} variant="barn" external className="w-full">
                    Reserve {s.name.split(' ')[0]}
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <img
              src="/images/beef-cuts-diagram.webp"
              alt="Diagram of beef cuts included in a Down Home Beef share"
              className="w-full max-w-3xl rounded-lg"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* How to order */}
      <section className="paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="How It Works" title="Reserving your beef is easy" />
          <div className="reveal-group mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {beefSteps.map((step) => (
              <div key={step.n} className="lift rounded-lg border border-outline bg-surface p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-barn text-lg font-semibold text-white">
                  {step.n}
                </span>
                <h3 className="mt-5 font-display text-headline-sm text-ink">{step.label}</h3>
                <p className="mt-2 text-body-md text-on-surface-variant">{step.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-body-md text-muted">
            Pickup only — local pickup at MK Meats in Unadilla, NE (within roughly 40 miles of
            Lincoln &amp; Omaha). We don't ship beef yet, but we're working on it.
          </p>
        </div>
      </section>

      {/* Notify me when beef shares open */}
      <BeefNotifySignup />

      {/* No weird stuff — Trust / Connection / Resilience */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="No Weird Stuff. Just Incredible Beef."
            title="When you choose Down Home Beef"
            intro="What started in 2013 with a few cows has grown into a family-driven beef business that has overcome challenges, leaned on faith, and built strong community roots."
          />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {beefTriad.map((t) => (
              <div key={t.title} className="lift rounded-lg border border-outline bg-surface p-8 text-center">
                <h3 className="font-display text-[28px] text-barn">{t.title}</h3>
                <p className="mt-3 text-body-md text-on-surface-variant">{t.blurb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sensory moment + Amanda's faith quote */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow">What It Feels Like</p>
            <h2 className="mt-4 font-display text-headline-lg text-ink md:text-[42px]">
              More than a meal. A moment.
            </h2>
            <span className="hr-rule mt-5 block w-14" />
            <div className="mt-6 space-y-4 text-body-lg text-on-surface-variant">
              <p>
                The sizzle of dry-aged steaks hitting the grill, mingling with laughter on a summer
                evening. Juicy, rich flavor that makes every bite memorable — food that nourishes
                body and soul.
              </p>
              <p className="text-body-md">
                In today's fast-paced world, meals often feel rushed and families drift apart. Down
                Home Beef offers more than just beef — we offer a reason to slow down, gather around
                the table, and cherish life's moments together.
              </p>
            </div>
          </div>
          <figure className="reveal rounded-xl border-l-4 border-barn bg-surface p-8 shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)] md:p-10">
            <Quote size={28} className="text-barn" />
            <blockquote className="mt-4 font-display text-[24px] leading-snug text-ink md:text-[28px]">
              "{amandaQuote.text}"
            </blockquote>
            <figcaption className="mt-5 text-label-lg uppercase tracking-[0.16em] text-barn">
              — {amandaQuote.attribution}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/poster-farm.jpg"
          aria-hidden="true"
        >
          <source src="/videos/farm-4459.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim absolute inset-0" />
        <div className="container-x relative z-10 text-center">
          <h2 className="mx-auto max-w-2xl font-display text-headline-lg text-white">
            Taste the difference. Live the story.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-body-lg text-white/80">
            Reserve your quarter, half, or whole today — raised right here in Southeast Nebraska.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={beefShopUrl} variant="gold" external>
              <ShoppingCart size={17} /> Shop Down Home Beef
            </Button>
            <Button href="/contact" variant="light">
              Ask a Question <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
