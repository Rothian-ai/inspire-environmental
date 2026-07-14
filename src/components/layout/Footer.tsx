import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react'
import { LinkedinIcon } from '../ui/icons'
import { company } from '../../data/company'
import { Reveal } from '../ui/Reveal'

const footerLinks = [
  { label: 'Expertise', to: '/our-expertise' },
  { label: 'Sectors', to: '/sectors' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Safety and Responsibility', to: '/safety-and-responsibility' },
  { label: 'Careers', to: '/careers' },
  { label: 'Resources', to: '/resources' },
  { label: 'About Us', to: '/about-us' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const onSubscribe = (e: FormEvent) => {
    e.preventDefault()
    // Frontend-only: mock the newsletter subscription.
    if (email.trim()) setSubscribed(true)
  }

  return (
    <footer className="relative overflow-hidden bg-abyss text-white">
      {/* ambient glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[60rem] -translate-x-1/2 glow-mint" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
            <div>
              <img src="/logos/logo-light.svg" alt="INSPIRE Environmental" className="h-9 w-auto" />
              <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-lg font-bold">
                {company.locations.map((loc) => (
                  <span key={loc} className="inline-flex items-center gap-2">
                    <MapPin className="size-4 text-mint" aria-hidden />
                    {loc}
                  </span>
                ))}
              </p>
            </div>

            <form onSubmit={onSubscribe} className="w-full max-w-md" aria-label="Newsletter signup">
              <p className="eyebrow mb-4 text-mint-bright">Stay in touch</p>
              {subscribed ? (
                <p className="rounded-full border border-mint/40 bg-mint/10 px-6 py-4 text-sm font-semibold text-mint-bright">
                  Thank you — you're on the list.
                </p>
              ) : (
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/5 p-1.5 backdrop-blur transition-colors focus-within:border-mint">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address"
                    className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-mint px-6 py-3 text-xs font-bold uppercase tracking-label text-ink transition-colors hover:bg-mint-bright"
                  >
                    Submit
                  </button>
                </div>
              )}
            </form>
          </div>
        </Reveal>

        <div className="grid gap-12 border-b border-white/10 py-14 md:grid-cols-3">
          <Reveal delay={0.05}>
            <nav aria-label="Footer">
              <p className="eyebrow mb-6 text-white/40">Explore</p>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
                {footerLinks.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="group inline-flex items-center gap-1 text-sm font-semibold text-white/70 transition-colors hover:text-mint-bright">
                      {link.label}
                      <ArrowUpRight className="size-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <p className="eyebrow mb-6 text-white/40">Contact</p>
              <ul className="flex flex-col gap-4 text-sm text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                  {company.addresses.usa}
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden />
                  {company.addresses.uk}
                </li>
                <li>
                  <a href={company.phoneHref} className="inline-flex items-center gap-3 transition-colors hover:text-mint-bright">
                    <Phone className="size-4 text-mint" aria-hidden />
                    {company.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className="inline-flex items-center gap-3 transition-colors hover:text-mint-bright">
                    <Mail className="size-4 text-mint" aria-hidden />
                    {company.email}
                  </a>
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-col items-start gap-5">
              <p className="eyebrow text-white/40">Take action</p>
              <Link
                to="/talk-to-an-expert"
                className="rounded-full bg-mint px-7 py-4 text-xs font-bold uppercase tracking-label text-ink transition-all hover:bg-mint-bright hover:shadow-[0_12px_40px_-12px_rgba(29,224,177,0.6)]"
              >
                Talk to an expert
              </Link>
              <a
                href={company.portal}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-7 py-4 text-xs font-bold uppercase tracking-label text-white transition-colors hover:border-mint-bright hover:text-mint-bright"
              >
                Portal
              </a>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-xs uppercase tracking-label text-white/40">Follow us</span>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="INSPIRE Environmental on LinkedIn"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white/70 transition-all hover:border-mint hover:text-mint-bright"
                >
                  <LinkedinIcon className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/40 md:flex-row">
          <p>© 2026 INSPIRE Environmental, All rights reserved</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <a href={company.venterra} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <img src="/logos/venterra.png" alt="Venterra Group" className="h-5 w-auto opacity-70" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
