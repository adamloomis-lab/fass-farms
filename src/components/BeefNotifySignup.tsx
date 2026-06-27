import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Mail } from 'lucide-react'
import { FloatField, SheenSubmit, SuccessCheck } from './FluidField'

const encode = (data: Record<string, string>) =>
  Object.keys(data)
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
    .join('&')

// "Notify me when beef shares open" — a no-promise email list (no subscriptions
// or shipping commitments). Posts to Netlify Forms (form name: beef-notify).
export default function BeefNotifySignup() {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [fields, setFields] = useState({ name: '', email: '' })

  const update = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(false)
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form) as never) as Record<string, string>
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'beef-notify', ...data }),
      })
      if (!res.ok) throw new Error()
      setFirstName((fields.name.trim().split(/\s+/)[0] || '').replace(/[^\p{L}'-]/gu, ''))
      setSent(true)
      form.reset()
      setFields({ name: '', email: '' })
    } catch {
      setError(true)
    }
  }

  return (
    <section className="bg-surface-dim py-14 md:py-16">
      <div className="container-x">
        <div className="reveal lift mx-auto max-w-3xl rounded-xl border border-outline bg-surface p-7 shadow-[0_24px_50px_-28px_rgba(34,31,24,0.45)] md:p-10">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-label-lg uppercase tracking-[0.18em] text-barn">
                <Mail size={16} /> Beef Drops Fill Up Fast
              </span>
              <h2 className="mt-3 font-display text-headline-md text-ink">
                Get notified when shares open
              </h2>
              <p className="mt-3 text-body-md text-on-surface-variant">
                We'll send you a quick heads-up when our next batch of quarter, half, and whole shares
                is ready to reserve. No spam, no subscription — just a friendly note from the farm.
              </p>
            </div>

            {sent ? (
              <div className="flex flex-col items-center gap-3 rounded-lg border border-barn/30 bg-barn/5 px-6 py-8 text-center">
                <SuccessCheck color="#7c2117" />
                <p className="font-display text-headline-sm text-ink">
                  {firstName ? `You're on the list, ${firstName}!` : "You're on the list!"}
                </p>
                <p className="text-body-md text-on-surface-variant">
                  We'll be in touch the next time beef shares open.
                </p>
              </div>
            ) : (
              <form
                name="beef-notify"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={onSubmit}
                className="space-y-3"
              >
                <input type="hidden" name="form-name" value="beef-notify" />
                <p className="hidden">
                  <label>
                    Don't fill this out: <input name="bot-field" />
                  </label>
                </p>
                <FloatField
                  idPrefix="beef-notify" name="name" label="Your name (optional)" accent="barn"
                  value={fields.name} onChange={update}
                />
                <FloatField
                  idPrefix="beef-notify" name="email" label="Email address" type="email" accent="barn"
                  value={fields.email} onChange={update} required
                />
                {error && (
                  <p className="text-body-md text-error">
                    Hmm, something went wrong. Please try again in a moment.
                  </p>
                )}
                <SheenSubmit accent="barn">Notify Me When Shares Open</SheenSubmit>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
