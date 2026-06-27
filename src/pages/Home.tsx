import { Link } from 'wouter'
import { ArrowRight, Beef, Wheat, Heart, Users, Sprout, PlayCircle } from 'lucide-react'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import VideoEmbed from '../components/VideoEmbed'
import { company, brands, storyValues } from '../data/site'
import { useReducedMotion } from '../hooks/useReducedMotion'

const valueIcons = [Sprout, Users, Heart]

function BrandPanel({
  brand,
  video,
  poster,
  accent,
  icon: Icon,
}: {
  readonly brand: typeof brands.beef | typeof brands.feed
  readonly video: string
  readonly poster: string
  readonly accent: 'barn' | 'field'
  readonly icon: typeof Beef
}) {
  /* text-barn-light (#c4564a) and text-field-light (#74a368) both fail 4.5:1 on #221f18.
     Use lighter tints that pass: #e07a70 (barn) and #a0d194 (field). */
  const accentText = accent === 'barn' ? 'text-[#e07a70]' : 'text-[#a0d194]'
  const reducedMotion = useReducedMotion()
  return (
    <Link
      href={brand.path}
      className="group relative flex min-h-[460px] flex-col justify-end overflow-hidden rounded-lg"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        poster={poster}
        aria-hidden="true"
      >
        <source src={video} type="video/mp4" />
      </video>
      <div className="hero-scrim absolute inset-0" />
      <div className="relative p-8 md:p-10">
        <span className={`inline-flex items-center gap-2 text-label-lg uppercase tracking-[0.18em] ${accentText}`}>
          <Icon size={16} /> {accent === 'barn' ? 'The Beef Side' : 'The Feed Side'}
        </span>
        <h3 className="mt-3 font-display text-[34px] leading-tight text-white">{brand.name}</h3>
        <p className="mt-2 max-w-md text-body-md text-white/85">{brand.blurb}</p>
        <span
          className={`mt-6 inline-flex items-center gap-2 rounded px-6 py-3 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors ${
            accent === 'barn' ? 'bg-barn group-hover:bg-barn-dark' : 'bg-field group-hover:bg-field-dark'
          }`}
        >
          {brand.cta} <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  )
}

export default function Home() {
  const reducedMotion = useReducedMotion()
  return (
    <>
      {/* Hero — cattle-pasture video background */}
      <section id="hero" className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay={!reducedMotion}
          muted
          loop
          playsInline
          poster="/images/poster-home.jpg"
          aria-hidden="true"
        >
          <source src="/videos/home-2.mp4" type="video/mp4" />
        </video>
        <div className="hero-scrim absolute inset-0" />
        <div className="container-x relative z-10 py-28 text-center">
          <p className="rise rise-1 text-label-lg uppercase tracking-[0.22em] text-gold-light">
            {company.name} · Est. {company.founded} · Syracuse, Nebraska
          </p>
          <h1 className="rise rise-2 mx-auto mt-5 max-w-4xl font-display text-display-lg-mobile text-white md:text-display-xl">
            {company.tagline}
          </h1>
          <p className="rise rise-3 mx-auto mt-6 max-w-2xl text-body-lg text-white/85">
            Feeding livestock. Nourishing relationships. Growing communities. One family-owned
            Nebraska farm, two brands you can trust.
          </p>
          <div className="rise rise-4 mx-auto mt-10 grid w-full max-w-3xl gap-5 sm:grid-cols-2">
            <Link
              href={brands.beef.path}
              className="group flex flex-col items-center gap-5 rounded-xl border border-white/20 bg-surface/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-24px_rgba(0,0,0,0.8)] md:p-7"
            >
              <span className="flex h-28 items-center justify-center md:h-32">
                <img
                  src={brands.beef.logo}
                  alt={brands.beef.name}
                  className="max-h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105 md:max-h-32"
                />
              </span>
              <span className="inline-flex items-center gap-2 rounded bg-barn px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:bg-barn-dark">
                <Beef size={17} /> {brands.beef.cta} <ArrowRight size={16} />
              </span>
            </Link>
            <Link
              href={brands.feed.path}
              className="group flex flex-col items-center gap-5 rounded-xl border border-white/20 bg-surface/95 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-24px_rgba(0,0,0,0.8)] md:p-7"
            >
              <span className="flex h-28 items-center justify-center md:h-32">
                <img
                  src={brands.feed.logo}
                  alt={brands.feed.name}
                  className="max-h-20 w-auto object-contain px-2 transition-transform duration-300 group-hover:scale-105 md:max-h-24"
                />
              </span>
              <span className="inline-flex items-center gap-2 rounded bg-field px-7 py-3.5 font-body text-[13px] font-semibold uppercase tracking-[0.14em] text-white transition-colors group-hover:bg-field-dark">
                <Wheat size={17} /> {brands.feed.cta} <ArrowRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Dual brand split — video panels route to either brand */}
      <section className="paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Family of Companies"
            title="Two brands, one family farm"
            intro="Whether you're stocking your freezer or feeding your herd, you're working with the same Nebraska family — and the same commitment to doing things the right way."
          />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-2">
            <BrandPanel
              brand={brands.beef}
              video="/videos/home-1.mp4"
              poster="/images/poster-beef.jpg"
              accent="barn"
              icon={Beef}
            />
            <BrandPanel
              brand={brands.feed}
              video="/videos/home-3.mp4"
              poster="/images/poster-feed.jpg"
              accent="field"
              icon={Wheat}
            />
          </div>
        </div>
      </section>

      {/* YouTube feature — full-width centerpiece */}
      <section className="bg-ink py-20 md:py-28">
        <div className="container-x">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-label-lg uppercase tracking-[0.2em] text-gold-light">
              <PlayCircle size={17} /> Watch
            </p>
            <h2 className="mt-4 font-display text-display-lg-mobile text-white md:text-display-lg">
              Meet the family behind the farm
            </h2>
            <span className="hr-rule mx-auto mt-5 block w-14" />
            <p className="mt-6 text-body-lg text-white/80">
              From our Nebraska pastures to your family's table — how we raise our cattle, the care
              behind Down Home Beef, and why relationships come before sales at A &amp; E Feeds.
            </p>
          </div>
          <div className="reveal mx-auto mt-12 max-w-5xl">
            <VideoEmbed id="yYq5XxY9-rU" title="Fass Farms — Our Story" />
          </div>
          <div className="reveal mt-10 text-center">
            <Button href="/our-story" variant="gold">
              Read Our Story <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      </section>

      {/* Story teaser */}
      <section className="bg-surface-dim py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal parallax-frame aspect-[5/4] rounded-lg shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
            <img src="/images/farm-6600.jpg" alt="The Fass family" className="parallax" />
          </div>
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="From five mama cows to a family legacy"
            />
            <p className="mt-6 text-body-lg text-on-surface-variant">
              It started in 2013 with five mama cows, a rusty tractor, and a big dream near Syracuse,
              Nebraska. Today, Fass Farms is a faith-driven, multi-family operation serving families
              and producers across the Midwest.
            </p>
            <p className="mt-4 text-body-md text-on-surface-variant">
              We believe in honesty, hard work, and caring for both people and animals — because
              farming is more than a business. It's a way to strengthen families and communities.
            </p>
            <div className="mt-8">
              <Button href="/our-story" variant="outline">
                Read Our Story <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="paper py-20 md:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Faith · Family · Community" title="The values at our core" />
          <div className="reveal-group mt-12 grid gap-6 md:grid-cols-3">
            {storyValues.map((v, i) => {
              const Icon = valueIcons[i]
              return (
                <div
                  key={v.title}
                  className="lift rounded-lg border border-outline bg-surface p-8 text-center"
                >
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-headline-sm text-ink">{v.title}</h3>
                  <p className="mt-3 text-body-md text-on-surface-variant">{v.blurb}</p>
                </div>
              )
            })}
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

      {/* CTA band */}
      <section className="relative overflow-hidden bg-ink py-20 text-center md:py-24">
        <div className="container-x relative z-10">
          <h2 className="mx-auto max-w-2xl font-display text-headline-lg text-white">
            From our Nebraska farm to your family
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-body-lg text-white/75">
            Reserve a beef share, request a feed quote, or just say hello — we'd love to hear from
            you.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/down-home-beef" variant="gold">
              Shop Down Home Beef
            </Button>
            <Button href="/contact" variant="light">
              Get in Touch
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
