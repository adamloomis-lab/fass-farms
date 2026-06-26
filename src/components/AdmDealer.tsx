import Button from './Button'

// Prominent "Authorized ADM Dealer" band — shows the ADM Animal Nutrition
// banner crisply (uncropped, full width) rather than as a darkened background,
// so the partnership reads clearly. Used on the Feed pages.
export default function AdmDealer({ compact = false }: { readonly compact?: boolean }) {
  return (
    <section className={`paper ${compact ? 'py-14' : 'py-16 md:py-20'}`}>
      <div className="container-x reveal text-center">
        <p className="eyebrow">Authorized ADM Dealer</p>
        <h2 className="mt-4 font-display text-headline-lg text-ink md:text-[40px]">
          Backed by ADM Animal Nutrition
        </h2>
        <span className="hr-rule mx-auto mt-5 block w-14" />
        <p className="mx-auto mt-6 max-w-2xl text-body-lg text-on-surface-variant">
          As your local ADM Animal Nutrition dealer, A &amp; E Feeds brings you ADM's proven,
          research-backed product lines — minerals, supplements, complete feeds, and show rations —
          paired with hands-on local support and custom rations built for your herd.
        </p>
        <div className="lift mx-auto mt-9 max-w-4xl overflow-hidden rounded-xl border border-outline shadow-[0_30px_60px_-30px_rgba(34,31,24,0.5)]">
          <img
            src="/images/adm-banner.jpg"
            alt="ADM Animal Nutrition — authorized dealer"
            className="w-full"
            width={1249}
            height={406}
            loading="lazy"
          />
        </div>
        {!compact && (
          <div className="mt-9">
            <Button href="/feed-products" variant="field">
              Browse ADM Products
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
