import { ArrowRight, Check, Truck, ClipboardList, HeartHandshake } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import BrandLockup from '../components/BrandLockup'
import AdmDealer from '../components/AdmDealer'
import Button from '../components/Button'
import { feedReasons, feedPromises, feedAudiences, brands } from '../data/site'

const reasonIcons = [ClipboardList, HeartHandshake, Truck]

export default function Feed() {
  return (
    <>
      <PageHero
        eyebrow="A & E Feeds LLC"
        title="Feed you can trust, results you can see"
        intro="At A & E Feeds, we believe feed is more than nutrition — it's the fuel of a legacy. We're your local ADM dealer, building partnerships where your success is the measure of ours."
        video="/videos/feed.mp4"
        poster="/images/poster-feed.jpg"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/feed-products" variant="field">
            Shop Feed Products
          </Button>
          <Button href="/contact" variant="light">
            Request Pricing
          </Button>
        </div>
      </PageHero>

      <BrandLockup
        logo={brands.feed.logo}
        alt="A & E Feeds LLC — Syracuse, NE"
        tagline={brands.feed.tagline}
        maxH="max-h-24"
      />

      {/* Intro split */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal parallax-frame aspect-[5/4] rounded-lg shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
            <img src="/images/feed-in-hands.webp" alt="A handful of ADM feed at A & E Feeds" className="parallax" />
          </div>
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="Your Local ADM Dealer"
              title="The fuel of a legacy"
            />
            <p className="mt-6 text-body-lg text-on-surface-variant">
              A &amp; E Feeds is a family-owned, faith-driven business focused on results, not just
              sales. We pair ADM's proven product lines with hands-on local support — so your
              livestock get exactly what they need to thrive.
            </p>
            <p className="mt-4 text-body-md text-on-surface-variant">
              From full-scale herds to the family barn, we build feed programs around your forage,
              your genetics, and your goals.
            </p>
            <div className="mt-8">
              <Button href="/feed-products" variant="field">
                Browse Feed Products <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Why Choose A & E Feeds?" title="A true feed partnership" />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {feedReasons.map((r, i) => {
              const Icon = reasonIcons[i]
              return (
                <div key={r.title} className="lift rounded-lg border border-outline bg-surface p-8">
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-field/12 p-3 text-field-dark">
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-headline-sm text-field-dark">{r.title}</h3>
                  <p className="mt-3 text-body-md text-on-surface-variant">{r.blurb}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Authorized ADM dealer */}
      <AdmDealer />

      {/* Custom rations feature — image left, copy right */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal order-2 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Custom Rations"
              title="Built around your herd, not a shelf"
            />
            <p className="mt-6 text-body-md text-on-surface-variant">
              When you call us, you won't get a sales pitch. We'll listen first — to your challenges,
              your herd goals, and your resources — then design a ration that delivers better gains,
              healthier animals, and a stronger ROI.
            </p>
            <ul className="check-list mt-7 space-y-3 text-body-md text-on-surface">
              <li>Programs designed around your forage and genetics</li>
              <li>ADM's proven product lines with local support</li>
              <li>Dependable, on-time delivery to your operation</li>
              <li>Honest guidance from a family that farms too</li>
            </ul>
          </div>
          <div className="reveal order-1 lg:order-2 grid grid-cols-2 gap-4">
            <img
              src="/images/feed-animal-feeding.jpg"
              alt="Livestock feeding at A & E Feeds"
              className="h-full w-full rounded-lg object-cover"
              loading="lazy"
            />
            <img
              src="/images/farm-5081.jpg"
              alt="An open sack of ADM feed"
              className="h-full w-full rounded-lg object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal parallax-frame aspect-[5/4] rounded-lg shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
            <img src="/images/feed-cattle.jpg" alt="Cattle on feed in Southeast Nebraska" className="parallax" loading="lazy" />
          </div>
          <div className="reveal">
            <SectionHeading align="left" eyebrow="Our Promise" title="We put relationships before sales" />
            <ul className="mt-7 space-y-4">
              {feedPromises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-body-md text-on-surface">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-field/15 text-field-dark">
                    <Check size={15} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-surface-dim py-20 md:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Who We Serve"
            title="From full-scale herds to the family barn"
            intro="We serve a wide variety of customers across Southeast Nebraska and nearby areas."
          />
          <div className="reveal-group mt-10 flex flex-wrap justify-center gap-3">
            {feedAudiences.map((a) => (
              <span
                key={a}
                className="rounded-full border border-outline bg-surface px-6 py-2.5 text-body-md text-on-surface"
              >
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="relative overflow-hidden py-20 md:py-24">
        <img
          src="/images/feed-animal-feeding.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink/72" />
        <div className="container-x relative z-10 text-center">
          <p className="text-label-lg uppercase tracking-[0.2em] text-gold-light">Proud ADM Dealer</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-headline-lg text-white">
            Ready to see what a true feed partnership looks like?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-body-lg text-white/80">
            Feed pricing changes with market and freight. Tell us about your livestock and we'll put
            together a custom quote.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/feed-products" variant="gold">
              Browse Feed Products <ArrowRight size={16} />
            </Button>
            <Button href="/contact" variant="light">
              Request Pricing
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
