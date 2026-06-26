import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import PageHero from '../components/PageHero'
import Button from '../components/Button'
import { faqs } from '../data/site'

function FaqItem({ q, a }: { readonly q: string; readonly a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-outline">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-display text-headline-sm text-ink">{q}</span>
        <span className="shrink-0 text-gold-dark">{open ? <Minus size={20} /> : <Plus size={20} />}</span>
      </button>
      {open && <p className="pb-6 text-body-md text-on-surface-variant">{a}</p>}
    </div>
  )
}

export default function Faq() {
  return (
    <>
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Answers about beef & feed"
        intro="Everything you need to know about reserving a beef share or starting a feed program. Still have a question? We're happy to help."
        photo="/images/farm-4262.jpg"
      />

      <section className="paper py-20 md:py-24">
        <div className="container-x mx-auto max-w-3xl space-y-14">
          {faqs.map((group) => (
            <div key={group.group}>
              <h2 className="eyebrow mb-2">{group.group}</h2>
              <div>
                {group.items.map((item) => (
                  <FaqItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface-dim py-16 text-center">
        <div className="container-x">
          <h2 className="font-display text-headline-md text-ink">Still have questions?</h2>
          <p className="mx-auto mt-4 max-w-xl text-body-md text-on-surface-variant">
            Reach out and we'll get back to you as quickly as we can.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="gold">Contact Us</Button>
          </div>
        </div>
      </section>
    </>
  )
}
