import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { featuredServices } from '../../data/services'
import { SectionHeading } from '../ui/SectionHeading'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { Button } from '../ui/Button'

/** Featured services in a premium card grid. */
export function FeaturedServices() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Featured services" title="Services We Offer" />
          <Button to="/services" variant="outline" className="mb-2">
            See all Services
          </Button>
        </div>

        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {featuredServices.map((service) => (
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
                  <h3 className="text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{service.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{service.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-label text-mint">
                    Learn More
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
