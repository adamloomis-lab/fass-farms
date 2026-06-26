import { Beef, Wheat, Quote } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { company, brands, storyValues, amandaQuote } from '../data/site'

export default function OurStory() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="From our pasture to your plate"
        intro="Family-owned and operated by Amanda and Eric Fass, along with trusted local partners — near Syracuse, Nebraska."
        photo="/images/farm-4842.jpg"
      />

      {/* From the Heartland — Amanda's first-person voice */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-2">
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="From the Heartland"
              title="Five mama cows and a big dream"
            />
            <div className="mt-6 space-y-5 text-body-lg text-on-surface-variant">
              <p>
                Our story is one of determination and hope — plain and simple. Eric and I started a
                direct-to-consumer beef business in 2013 because we wanted other families to have the
                same access to nutritionally dense, high-quality, healthy food we were raising right
                here on our farm and ranch.
              </p>
              <p>
                We wanted others to know where their food was coming from — and to be a part of that
                experience. That was the year we started Fass Farms Premium Beef, and we've never
                looked back.
              </p>
              <p className="text-body-md">
                Before everything changed, Eric was our local Fire Chief. We've always been deeply
                involved in our community — through our church, school and community events, and the
                organizations we love. We've always liked being able to give back somehow, and to
                educate along the way.
              </p>
            </div>
          </div>
          <div className="reveal parallax-frame aspect-[4/5] rounded-lg shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
            <img src="/images/farm-4841.jpg" alt="The Fass family on the farm" className="parallax" />
          </div>
        </div>
      </section>

      {/* Then everything changed — resilience arc */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="reveal parallax-frame aspect-[5/6] rounded-lg shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
            <img src="/images/farm-6600.jpg" alt="The Fass family" className="parallax" />
          </div>
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="Then Everything Changed"
              title="Where do we go from here?"
            />
            <div className="mt-6 space-y-5 text-body-md text-on-surface-variant">
              <p>
                Eric suffered a severe traumatic brain injury from a fall, and later complete upper
                respiratory failure — leaving him permanently disabled and requiring full-time care.
                Parts of him died that day. A lot of him will never be the same, and recovery will be
                forever ongoing.
              </p>
              <p>
                Do we walk away from what we worked so hard to build, and were so passionate about?
                Considering even more change felt impossible. But this journey down a new road has
                made us more resilient — and we have never, for one minute, given up hope that better
                days are ahead.
              </p>
              <p>
                Through it all, we've formed new relationships, partnered with{' '}
                <strong className="text-ink">Argo Cattle</strong>, and rebranded Fass Farms — where it
                all started — into <strong className="text-ink">Down Home Beef</strong>. We've become
                a multi-family farm raising some of the highest-quality wholesome beef in Southeast
                Nebraska. God is good. Our faith is strong.
              </p>
            </div>
            <figure className="mt-10 rounded-lg border-l-4 border-gold bg-surface p-7 shadow-[0_20px_40px_-24px_rgba(34,31,24,0.35)]">
              <Quote size={22} className="text-gold-dark" />
              <blockquote className="mt-3 font-display text-[22px] leading-snug text-ink md:text-[24px]">
                "{amandaQuote.text}"
              </blockquote>
              <figcaption className="mt-4 text-label-lg uppercase tracking-[0.16em] text-gold-dark">
                — {amandaQuote.attribution}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-ink py-20 text-center md:py-24">
        <div className="container-x">
          <p className="text-label-lg uppercase tracking-[0.2em] text-gold-light">Our Mission</p>
          <blockquote className="mx-auto mt-6 max-w-3xl font-display text-[26px] leading-snug text-white md:text-[32px]">
            “{company.mission}”
          </blockquote>
        </div>
      </section>

      {/* Two sides */}
      <section className="paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our Family of Companies" title="Two sides of one family farm" />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-2">
            <div className="lift rounded-lg border border-outline bg-surface p-8">
              <span className="inline-flex items-center gap-2 text-label-lg uppercase tracking-[0.16em] text-barn">
                <Beef size={17} /> The Beef Side
              </span>
              <h3 className="mt-3 font-display text-headline-sm text-ink">{brands.beef.name}</h3>
              <p className="mt-3 text-body-md text-on-surface-variant">
                Grass-fed, grain-finished, dry-aged beef sold directly to families since 2013 —
                processed locally at MK Meats in Unadilla, NE, and raised alongside our partners at
                Argo Cattle.
              </p>
              <div className="mt-6">
                <Button href={brands.beef.path} variant="barn">Visit Down Home Beef</Button>
              </div>
            </div>
            <div className="lift rounded-lg border border-outline bg-surface p-8">
              <span className="inline-flex items-center gap-2 text-label-lg uppercase tracking-[0.16em] text-field-dark">
                <Wheat size={17} /> The Feed Side
              </span>
              <h3 className="mt-3 font-display text-headline-sm text-ink">{brands.feed.name}</h3>
              <p className="mt-3 text-body-md text-on-surface-variant">
                Distributing ADM feed products and custom nutrition to livestock producers across
                Nebraska — built on listening first and putting relationships before sales.
              </p>
              <div className="mt-6">
                <Button href={brands.feed.path} variant="field">Visit A &amp; E Feeds</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values + scripture */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Faith, Family & Community at the Core" title="What we believe" />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {storyValues.map((v) => (
              <div key={v.title} className="lift rounded-lg border border-outline bg-surface p-8 text-center">
                <h3 className="font-display text-headline-sm text-gold-dark">{v.title}</h3>
                <p className="mt-3 text-body-md text-on-surface-variant">{v.blurb}</p>
              </div>
            ))}
          </div>
          <figure className="reveal mx-auto mt-14 max-w-2xl text-center">
            <blockquote className="font-display text-[26px] leading-snug text-ink md:text-[30px]">
              “{company.scripture.text}”
            </blockquote>
            <figcaption className="mt-4 text-label-lg uppercase tracking-[0.18em] text-gold-dark">
              {company.scripture.ref}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
