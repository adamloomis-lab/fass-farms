import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="paper flex min-h-[70vh] items-center">
      <div className="container-x text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 font-display text-display-lg-mobile text-ink md:text-display-lg">
          We couldn't find that page
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-body-lg text-on-surface-variant">
          The page you're looking for may have moved. Head back home or explore one of our brands.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" variant="gold">Back Home</Button>
          <Button href="/down-home-beef" variant="outline">Down Home Beef</Button>
          <Button href="/feed" variant="outline">A &amp; E Feeds</Button>
        </div>
      </div>
    </section>
  )
}
