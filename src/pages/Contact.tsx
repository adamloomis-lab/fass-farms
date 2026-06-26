import { useState } from 'react'
import type { FormEvent } from 'react'
import { MapPin, Mail, Facebook, Youtube, Check } from 'lucide-react'
import { company } from '../data/site'

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&')

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(false)
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form) as never) as Record<string, string>
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...data }),
      })
      if (!res.ok) throw new Error()
      setSent(true)
      form.reset()
    } catch {
      setError(true)
    }
  }

  const field =
    'w-full rounded border border-outline bg-surface px-4 py-3.5 text-body-md text-ink placeholder:text-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40'

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[44vh] items-center overflow-hidden">
        <img
          src="/images/farm-6693.jpg"
          alt=""
          aria-hidden="true"
          className="kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        <div className="container-x relative z-10 py-24 text-center">
          <p className="rise rise-1 text-label-lg uppercase tracking-[0.2em] text-gold-light">
            We'd Love to Hear From You
          </p>
          <h1 className="rise rise-2 mx-auto mt-5 max-w-3xl font-display text-display-lg-mobile text-white md:text-display-lg">
            Get in Touch
          </h1>
          <p className="rise rise-3 mx-auto mt-5 max-w-2xl text-body-lg text-white/85">
            Order beef, request feed pricing, or ask a question — we'll respond as quickly as we can.
          </p>
        </div>
      </section>

      {/* Details + form */}
      <section className="paper py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">Our Farm</p>
            <h2 className="mt-4 font-display text-headline-lg text-ink">{company.address.street}</h2>
            <span className="hr-rule mt-5" />

            <ul className="mt-8 space-y-5 text-body-md">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="mt-0.5 shrink-0 text-gold-dark" />
                <a
                  href={company.mapsDir}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-on-surface hover:text-gold-dark"
                >
                  {company.addressOneLine}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Mail size={20} className="mt-0.5 shrink-0 text-gold-dark" />
                <a href={company.emailHref} className="break-all text-on-surface hover:text-gold-dark">
                  {company.email}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              <a
                href={company.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline text-ink transition-colors hover:border-gold hover:text-gold-dark"
                aria-label="Fass Farms on Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={company.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-outline text-ink transition-colors hover:border-gold hover:text-gold-dark"
                aria-label="Down Home Beef on YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>

            <div className="mt-10 rounded-lg border border-outline bg-surface p-7 text-body-md text-on-surface-variant">
              <p>
                <strong className="text-ink">Beef orders</strong> are processed locally at MK Meats
                in Unadilla, Nebraska. Customers pick up their order directly at the locker.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="reveal">
            <div className="rounded-lg border border-outline bg-surface p-8 md:p-10">
              <p className="eyebrow">Send a Message</p>
              <h2 className="mt-4 font-display text-headline-md text-ink">How can we help?</h2>

              {sent ? (
                <div className="mt-8 flex flex-col items-center gap-4 rounded-lg border border-gold/40 bg-gold/5 px-6 py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-on-gold">
                    <Check size={28} />
                  </span>
                  <p className="font-display text-headline-sm text-ink">Thank you!</p>
                  <p className="text-body-md text-on-surface-variant">
                    Thanks for reaching out. We'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={onSubmit}
                  className="mt-7 space-y-4"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden">
                    <label>
                      Don't fill this out: <input name="bot-field" />
                    </label>
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">Name</label>
                      <input id="contact-name" className={field} type="text" name="name" placeholder="Name" required />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="sr-only">Phone</label>
                      <input id="contact-phone" className={field} type="tel" name="phone" placeholder="Phone" />
                    </div>
                  </div>
                  <label htmlFor="contact-email" className="sr-only">Email</label>
                  <input id="contact-email" className={field} type="email" name="email" placeholder="Email" required />
                  <label htmlFor="contact-subject" className="sr-only">Subject</label>
                  <select id="contact-subject" className={field} name="subject" defaultValue="Order Beef" required>
                    <option value="Order Beef">Order Beef</option>
                    <option value="Request Feed Pricing">Request Feed Pricing</option>
                    <option value="General Question">General Question</option>
                  </select>
                  <label htmlFor="contact-message" className="sr-only">Message</label>
                  <textarea
                    id="contact-message"
                    className={field}
                    name="message"
                    rows={5}
                    placeholder="Tell us a little about what you need…"
                    required
                  />
                  {error && (
                    <p className="text-body-md text-error">
                      Oops — there was an error sending your message. Please try again, or email us
                      at {company.email}.
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded bg-gold px-8 py-4 font-body text-[13px] font-semibold uppercase tracking-[0.16em] text-on-gold transition-colors hover:bg-gold-dark hover:text-white"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="border-t border-outline">
        <iframe
          title="Fass Farms location map"
          src={company.mapsEmbed}
          className="h-[440px] w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  )
}
