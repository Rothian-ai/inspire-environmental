import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { sectors, sectorBySlug } from '../data/sectors'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { DetailTemplate } from '../components/sections/DetailTemplate'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Stagger, StaggerItem } from '../components/ui/Reveal'
import NotFound from './NotFound'

export function SectorsIndex() {
  return (
    <>
      <PageHero
        eyebrow="Sectors"
        title="Our Sectors"
        intro="INSPIRE delivers innovative technologies and marine science expertise to support science-based decision making for diverse sectors, including Offshore Energy and Telecommunications, Integrated Sediment Management, Government, Climate Solutions, and Aquaculture."
        image="/images/hero-sectors.webp"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Industries"
            title="Science-Based Decisions Across Five Sectors"
            description="Our dedication to scientific excellence and practical solutions ensures we remain at the forefront of industry advancements, driving positive change in marine ecosystems worldwide."
          />

          <Stagger className="mt-16 grid gap-6 md:grid-cols-2" stagger={0.09}>
            {sectors.map((sector, i) => (
              <StaggerItem key={sector.slug} className={i === 0 ? 'md:col-span-2' : ''}>
                <Link
                  to={`/sector/${sector.slug}`}
                  className={`group relative flex w-full flex-col justify-end overflow-hidden rounded-3xl bg-abyss p-8 md:p-10 ${
                    i === 0 ? 'h-[30rem]' : 'h-[24rem]'
                  }`}
                >
                  <img
                    src={sector.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss/95 via-abyss/35 to-transparent" />
                  <div className="relative">
                    <h3 className="max-w-lg text-2xl font-extrabold leading-tight text-white md:text-3xl">{sector.title}</h3>
                    <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/70">{sector.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-label text-mint-bright">
                      Learn More
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}

export function SectorDetail() {
  const { slug } = useParams()
  const entry = slug ? sectorBySlug[slug] : undefined
  if (!entry) return <NotFound />
  return <DetailTemplate entry={entry} eyebrow="Sector" />
}
