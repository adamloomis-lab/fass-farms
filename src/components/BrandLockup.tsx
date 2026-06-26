// Prominent brand-logo band placed near the top of a brand page so the brand
// mark is unmistakable in its own section. Logo sits on the parchment canvas
// (both brand logos are dark/colored on transparent, so they pop here).
export default function BrandLockup({
  logo,
  alt,
  tagline,
  maxH = 'max-h-40',
}: {
  readonly logo: string
  readonly alt: string
  readonly tagline?: string
  readonly maxH?: string
}) {
  return (
    <section className="paper border-b border-outline-variant py-12 md:py-14">
      <div className="container-x reveal flex flex-col items-center text-center">
        <img src={logo} alt={alt} className={`${maxH} w-auto object-contain`} />
        {tagline && (
          <p className="mt-5 max-w-xl text-body-lg text-on-surface-variant italic">{tagline}</p>
        )}
      </div>
    </section>
  )
}
