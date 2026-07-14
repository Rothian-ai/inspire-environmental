import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { expertise, expertiseBySlug } from '../data/expertise'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { DetailTemplate } from '../components/sections/DetailTemplate'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Stagger, StaggerItem } from '../components/ui/Reveal'
import NotFound from './NotFound'

export function ExpertiseIndex() {
  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title="Our Expertise"
        intro="We engage in empirical science to support responsible management and diverse uses of complex marine environments. We provide specialized approaches, innovative technologies, and technical expertise for the assessment, monitoring and management of marine resources."
        image="/images/hero-expertise.jpg"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="What we offer" title="Seven Integrated Disciplines" />

          <Stagger className="mt-16 flex flex-col gap-20 md:gap-28" stagger={0.05}>
            {expertise.map((area, i) => (
              <StaggerItem key={area.slug}>
                <Link
                  to={`/expertise/${area.slug}`}
                  className={`group grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
                >
                  <div className="overflow-hidden rounded-3xl">
                    <img
                      src={area.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div>
                    <span className="font-display text-sm font-extrabold text-mint">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-3 text-3xl font-black text-ink transition-colors duration-300 group-hover:text-mint md:text-4xl">
                      {area.title}
                    </h3>
                    <p className="mt-5 leading-relaxed text-mist">{area.excerpt}</p>
                    <span className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-label text-mint">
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

export function ExpertiseDetail() {
  const { slug } = useParams()
  const entry = slug ? expertiseBySlug[slug] : undefined
  if (!entry) return <NotFound />
  return <DetailTemplate entry={entry} eyebrow="Expertise" />
}
