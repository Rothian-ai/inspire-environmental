import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { sectors } from '../../data/sectors'
import { SectionHeading } from '../ui/SectionHeading'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { Button } from '../ui/Button'

/** Asymmetric editorial grid of sector cards with image-zoom hovers. */
export function Sectors() {
  return (
    <section className="bg-foam py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Who we serve" title="Explore the Sectors We Serve" />
          <Button to="/sectors" variant="outline" className="mb-2">
            View All
          </Button>
        </div>

        <Stagger className="mt-16 grid gap-6 md:grid-cols-6" stagger={0.09}>
          {sectors.map((sector, i) => {
            // editorial rhythm: 2 wide cards, then 3 standard
            const span = i < 2 ? 'md:col-span-3' : 'md:col-span-2'
            const height = i < 2 ? 'h-[26rem]' : 'h-[22rem]'
            return (
              <StaggerItem key={sector.slug} className={span}>
                <Link
                  to={`/sector/${sector.slug}`}
                  className={`group relative flex ${height} w-full flex-col justify-end overflow-hidden rounded-3xl bg-abyss p-8`}
                >
                  <img
                    src={sector.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-108"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss/95 via-abyss/35 to-transparent transition-opacity duration-500" />
                  <div className="relative">
                    <h3 className="max-w-sm text-2xl font-extrabold leading-tight text-white md:text-[1.7rem]">{sector.title}</h3>
                    <p className="mt-3 line-clamp-2 max-w-md text-sm leading-relaxed text-white/70 opacity-0 transition-all duration-500 group-hover:opacity-100 md:line-clamp-3">
                      {sector.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-label text-mint-bright">
                      Learn More
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
