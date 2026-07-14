import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, Search } from 'lucide-react'
import { services, serviceBySlug } from '../data/services'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import NotFound from './NotFound'

export function ServicesIndex() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return services
    return services.filter((s) => s.title.toLowerCase().includes(q) || s.excerpt.toLowerCase().includes(q))
  }, [query])

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Our Services"
        intro="We pride ourselves on scientific integrity, earning trust from regulators, academia, and industry. By integrating rigorous research with practical applications, we excel in environmental assessments, biodiversity conservation, and sustainable management. Our proven track record showcases our commitment to innovative, responsible marine stewardship and scientific advancement."
        image="/images/service-spi-pv.jpg"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-mint">
              Our scientists are the experts in seafloor health and in the environmental resources that depend on the seafloor
            </p>
            <h2 className="mt-6 max-w-4xl text-2xl font-extrabold leading-snug text-ink md:text-3xl">
              Our team provides marine environmental services that lead to practical solutions, combining advanced science with
              sustainable practices to ensure insightful and effective offshore development and management.
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="mt-14">
            <label className="flex max-w-md items-center gap-3 rounded-full border border-ink/15 bg-foam px-6 py-4 transition-colors focus-within:border-mint">
              <Search className="size-4 shrink-0 text-mist" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search ${services.length} services…`}
                aria-label="Search services"
                className="w-full bg-transparent text-sm text-ink placeholder:text-mist focus:outline-none"
              />
            </label>
          </Reveal>

          <Stagger key={query} className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {filtered.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/service/${service.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-mint/40 hover:shadow-[0_32px_64px_-24px_rgba(4,18,15,0.28)]"
                >
                  <div className="overflow-hidden">
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{service.title}</h3>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-bold uppercase tracking-label text-mint">
                      Learn More
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          {filtered.length === 0 && (
            <p className="mt-12 text-center text-mist">No services match “{query}”.</p>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const service = slug ? serviceBySlug[slug] : undefined
  if (!service) return <NotFound />

  const others = services.filter((s) => s.slug !== service.slug).slice(0, 6)

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} intro={service.excerpt} image={service.image}>
        <Button to="/talk-to-an-expert">Talk to an expert</Button>
      </PageHero>

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Reveal>
              <span className="eyebrow inline-flex items-center gap-3 text-mint">
                <span className="h-px w-10 bg-mint" aria-hidden />
                Other Services
              </span>
              <h2 className="display-3 mt-5 text-ink">Explore More of What We Do</h2>
            </Reveal>
            <Button to="/services" variant="outline" className="mb-2">
              All Services
            </Button>
          </div>

          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {others.map((s) => (
              <StaggerItem key={s.slug}>
                <Link
                  to={`/service/${s.slug}`}
                  className="group relative flex h-56 flex-col justify-end overflow-hidden rounded-2xl bg-abyss p-6"
                >
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-45"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent" />
                  <div className="relative flex items-end justify-between gap-4">
                    <h3 className="text-lg font-extrabold leading-snug text-white">{s.title}</h3>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:border-mint group-hover:bg-mint group-hover:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner
        eyebrow="We provide trusted expert support with a proven track record of success"
        title={`Interested in ${service.title}?`}
        body="Contact INSPIRE Environmental today for additional information about our services."
      />
    </>
  )
}
