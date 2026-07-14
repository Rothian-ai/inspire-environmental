import { useState, type FormEvent } from 'react'
import { MapPin, Phone, Mail, CheckCircle2 } from 'lucide-react'
import { LinkedinIcon } from '../components/ui/icons'
import { PageHero } from '../components/sections/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { company } from '../data/company'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Frontend-only build: simulate a successful submission.
    setSubmitted(true)
    e.currentTarget.reset()
  }

  const inputClasses =
    'w-full rounded-2xl border border-ink/15 bg-white px-5 py-4 text-sm text-ink placeholder:text-mist/70 transition-colors focus:border-mint focus:outline-none focus:ring-2 focus:ring-mint/20'

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to an Expert"
        intro="Contact INSPIRE Environmental today for additional information about our services. We will be happy to answer any questions you may have or discuss pricing information."
        image="/images/hero-ocean.jpg"
      />

      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[7fr_5fr] lg:gap-20">
          {/* Form */}
          <Reveal>
            <div className="rounded-3xl bg-white p-8 shadow-[0_32px_80px_-32px_rgba(4,18,15,0.18)] md:p-12">
              {submitted ? (
                <div className="flex flex-col items-center py-16 text-center">
                  <CheckCircle2 className="size-14 text-mint" aria-hidden />
                  <h2 className="mt-6 text-2xl font-black text-ink">Thank you for reaching out</h2>
                  <p className="mt-3 max-w-md text-mist">
                    Your message has been received. One of our experts will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 rounded-full border border-ink/20 px-7 py-3.5 text-xs font-bold uppercase tracking-label text-ink transition-colors hover:border-ink"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="eyebrow mb-3 block text-ink">
                        Your Name <span className="text-mint">*</span>
                      </label>
                      <input id="name" name="name" type="text" required placeholder="Jane Smith" className={inputClasses} />
                    </div>
                    <div>
                      <label htmlFor="email" className="eyebrow mb-3 block text-ink">
                        Your Email <span className="text-mint">*</span>
                      </label>
                      <input id="email" name="email" type="email" required placeholder="jane@company.com" className={inputClasses} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="eyebrow mb-3 block text-ink">
                      Subject
                    </label>
                    <input id="subject" name="subject" type="text" placeholder="How can we help?" className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="message" className="eyebrow mb-3 block text-ink">
                      Message
                    </label>
                    <textarea id="message" name="message" rows={7} placeholder="Tell us about your project…" className={inputClasses} />
                  </div>
                  <label className="flex items-start gap-3 text-sm text-mist">
                    <input type="checkbox" required className="mt-1 size-4 accent-[#1de0b1]" />
                    <span>
                      I agree to the{' '}
                      <a href="/privacy-policy" className="font-semibold text-mint underline-offset-2 hover:underline">
                        privacy policy
                      </a>
                      . <span className="text-mint">*</span>
                    </span>
                  </label>
                  <button
                    type="submit"
                    className="mt-2 w-fit rounded-full bg-mint px-9 py-4 text-sm font-bold uppercase tracking-label text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-mint-bright hover:shadow-[0_12px_40px_-12px_rgba(29,224,177,0.65)]"
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-abyss p-8 text-white md:p-10">
                <h2 className="text-xl font-black uppercase tracking-label">Our Offices</h2>
                <ul className="mt-8 flex flex-col gap-7">
                  <li className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-bright">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-extrabold">Newport, RI, USA</p>
                      <p className="mt-1 text-sm text-white/60">{company.addresses.usa}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-bright">
                      <MapPin className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-extrabold">Aberdeen, Scotland</p>
                      <p className="mt-1 text-sm text-white/60">{company.addresses.uk}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-bright">
                      <Phone className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-extrabold">Phone</p>
                      <a href={company.phoneHref} className="mt-1 block text-sm text-white/60 transition-colors hover:text-mint-bright">
                        {company.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-bright">
                      <Mail className="size-5" aria-hidden />
                    </span>
                    <div>
                      <p className="font-extrabold">Email</p>
                      <a
                        href={`mailto:${company.email}`}
                        className="mt-1 block break-all text-sm text-white/60 transition-colors hover:text-mint-bright"
                      >
                        {company.email}
                      </a>
                    </div>
                  </li>
                </ul>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-label text-white transition-colors hover:border-mint-bright hover:text-mint-bright"
                >
                  <LinkedinIcon className="size-4" />
                  Follow us on LinkedIn
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="overflow-hidden rounded-3xl">
                <img src="/images/team-field-2.jpg" alt="INSPIRE scientist in the field" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
