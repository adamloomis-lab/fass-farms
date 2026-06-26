import type { ReactNode } from 'react'

export default function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  video,
  poster,
  children,
}: {
  readonly eyebrow?: string
  readonly title: ReactNode
  readonly intro?: ReactNode
  readonly photo?: string
  readonly video?: string
  readonly poster?: string
  readonly children?: ReactNode
}) {
  return (
    <section className="relative flex min-h-[52vh] items-center overflow-hidden">
      {video ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          aria-hidden="true"
        >
          <source src={video} type="video/mp4" />
        </video>
      ) : (
        <img
          src={photo}
          alt=""
          aria-hidden="true"
          className="kenburns absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="hero-scrim absolute inset-0" />
      <div className="container-x relative z-10 py-24">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="rise rise-1 text-label-lg uppercase tracking-[0.2em] text-gold-light">
              {eyebrow}
            </p>
          )}
          <h1 className="rise rise-2 mt-4 font-display text-display-lg-mobile text-white md:text-display-lg">
            {title}
          </h1>
          {intro && <p className="rise rise-3 mt-5 max-w-2xl text-body-lg text-white/85">{intro}</p>}
          {children && <div className="rise rise-4 mt-8">{children}</div>}
        </div>
      </div>
    </section>
  )
}
