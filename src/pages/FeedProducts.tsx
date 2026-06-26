import { ArrowRight, Beef, PiggyBank, Egg, PawPrint, Trophy, Carrot, Trees } from 'lucide-react'
import type { ComponentType } from 'react'
import PageHero from '../components/PageHero'
import BrandLockup from '../components/BrandLockup'
import Button from '../components/Button'
import { feedCatalog, company, brands } from '../data/site'

const slug = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

const speciesIcons: Record<string, ComponentType<{ size?: number }>> = {
  'Beef Cattle': Beef,
  Swine: PiggyBank,
  Poultry: Egg,
  'Sheep & Goats': PawPrint,
  'Show Animals': Trophy,
  Equine: Carrot,
  'Specialty & Wildlife': Trees,
}

export default function FeedProducts() {
  return (
    <>
      <PageHero
        eyebrow="A & E Feeds · Product Catalog"
        title="ADM feed products"
        intro="Proven ADM product lines plus custom rations tailored to your herd. Don't see what you need? Get in touch — we can source it and build a program around your goals."
        video="/videos/feed-products.mp4"
        poster="/images/poster-feed-products.jpg"
      >
        <Button href={company.emailHref} variant="field">
          Get in touch to start your custom program
        </Button>
      </PageHero>

      <BrandLockup logo={brands.feed.logo} alt="A & E Feeds LLC — Syracuse, NE" maxH="max-h-24" />

      {/* Intro strip — ADM product lineup */}
      <section className="bg-surface-dim py-14">
        <div className="container-x grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Authorized ADM Dealer</p>
            <h2 className="mt-3 font-display text-headline-md text-ink">Full ADM lineup, local support</h2>
            <p className="mt-3 max-w-xl text-body-md text-on-surface-variant">
              We carry ADM Animal Nutrition's proven product lines — minerals, supplements, complete
              feeds, and show rations. Browse by species below; every product can be paired with a
              custom ration and dependable, on-time delivery to your operation.
            </p>
          </div>
          <div className="lift overflow-hidden rounded-xl border border-outline shadow-[0_24px_50px_-28px_rgba(34,31,24,0.45)]">
            <img
              src="/images/adm-dealer-banner.jpg"
              alt="ADM Animal Nutrition feed products — GroStrong, ShowTec, AMPT"
              className="w-full"
              width={1249}
              height={406}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Sticky category quick-nav */}
      <nav
        aria-label="Feed categories"
        className="sticky top-[96px] z-30 border-y border-outline bg-background/95 backdrop-blur-md md:top-[112px]"
      >
        <div className="container-x flex gap-2 overflow-x-auto py-3.5">
          {feedCatalog.map((cat) => {
            const Icon = speciesIcons[cat.species]
            return (
              <a
                key={cat.species}
                href={`#${slug(cat.species)}`}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-outline bg-surface px-4 py-2 text-[13px] font-medium text-on-surface transition-colors hover:border-field hover:text-field-dark"
              >
                {Icon && <Icon size={15} />} {cat.species}
              </a>
            )
          })}
        </div>
      </nav>

      <section className="paper py-16 md:py-20">
        <div className="container-x space-y-14">
          {feedCatalog.map((cat) => {
            const Icon = speciesIcons[cat.species]
            return (
              <div key={cat.species} id={slug(cat.species)} className="reveal scroll-mt-44">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-field/12 text-field-dark">
                    {Icon && <Icon size={22} />}
                  </span>
                  <h2 className="font-display text-headline-md text-field-dark">{cat.species}</h2>
                  <span className="hr-rule ml-2 hidden flex-1 sm:block" />
                </div>
                {cat.note ? (
                  <div className="mt-5 rounded-lg border border-outline bg-surface p-6">
                    <p className="text-body-md text-on-surface-variant">{cat.note}</p>
                    <div className="mt-5">
                      <Button href="/contact" variant="field">
                        Ask About Specialty Programs <ArrowRight size={16} />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {cat.products.map((p) => (
                      <span
                        key={p}
                        className="rounded-md border border-outline bg-surface px-4 py-2 text-body-md text-on-surface"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-surface-dim py-16 text-center">
        <div className="container-x">
          <h2 className="mx-auto max-w-2xl font-display text-headline-md text-ink">
            Not sure which program is right for your herd?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-body-md text-on-surface-variant">
            We'll listen first, then build a custom ration around your forage, genetics, and goals.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="field">
              Request Pricing <ArrowRight size={16} />
            </Button>
            <Button href="/feed" variant="outline">
              About A &amp; E Feeds
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
