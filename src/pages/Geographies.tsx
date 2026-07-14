import { MapPin } from 'lucide-react'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { VenterraBand } from '../components/home/VenterraBand'
import { company } from '../data/company'

const offices = [
  {
    city: 'Newport, Rhode Island',
    country: 'United States',
    address: company.addresses.usa,
    image: '/images/timeline-2018.jpg',
  },
  {
    city: 'Aberdeen, Scotland',
    country: 'United Kingdom',
    address: company.addresses.uk,
    image: '/images/timeline-2026.jpg',
  },
]

export default function Geographies() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Geographies We Serve"
        intro="With teams in the U.S. and UK, INSPIRE delivers integrated marine science that is practical, credible, and built to support better project outcomes worldwide."
        image="/images/hero-geographies.jpg"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <p className="mx-auto max-w-4xl text-center text-xl font-bold leading-relaxed text-ink md:text-2xl md:leading-snug">
              As the leader of Venterra's environmental service offerings, INSPIRE supports offshore projects worldwide across the full
              lifecycle—from planning and site selection through construction, operation, and end of life.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-mist">
              From offices in the U.S. and UK, our integrated approach combines benthic and fisheries science, state-of-the-art marine
              acoustic modelling, and science-grounded Nature-Based Design to inform better project decisions. We have contributed to
              hundreds of marine and freshwater projects around the world, delivering science-led, data-driven solutions tailored to
              regional conditions and project needs.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-16">
            <div className="overflow-hidden rounded-3xl border border-ink/10 bg-foam p-4 md:p-8">
              <img src="/images/venterra-map.png" alt="Map of Venterra and INSPIRE geographies worldwide" loading="lazy" className="w-full rounded-2xl" />
            </div>
          </Reveal>

          <Stagger className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.12}>
            {offices.map((office) => (
              <StaggerItem key={office.city}>
                <div className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl bg-abyss p-8">
                  <img
                    src={office.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss/95 via-abyss/40 to-transparent" />
                  <div className="relative">
                    <p className="eyebrow flex items-center gap-2 text-mint-bright">
                      <MapPin className="size-4" aria-hidden />
                      {office.country}
                    </p>
                    <h3 className="mt-3 text-3xl font-black text-white">{office.city}</h3>
                    <p className="mt-3 text-sm text-white/70">{office.address}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <VenterraBand />
      <CtaBanner />
    </>
  )
}
