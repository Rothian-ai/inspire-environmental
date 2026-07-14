import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects, projectBySlug } from '../data/projects'
import { sectors } from '../data/sectors'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { SplitText } from '../components/ui/SplitText'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Button } from '../components/ui/Button'
import { RelatedProjectsRail } from '../components/sections/RelatedRails'
import NotFound from './NotFound'

export function ProjectsIndex() {
  const [filter, setFilter] = useState<string>('All')
  const sectorNames = ['All', ...sectors.map((s) => s.title)]

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.sectors.includes(filter))),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Our Projects"
        intro="Our company has implemented nearly 500 marine science projects across North America, Europe, Asia, Australia, and Africa. These projects characterize marine and freshwater systems, providing critical insights for sustainable development and management. Our global reach highlights our commitment to impactful marine science solutions."
        image="/images/project-sfw.jpg"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter projects by sector">
              {sectorNames.map((name) => (
                <button
                  key={name}
                  role="tab"
                  aria-selected={filter === name}
                  onClick={() => setFilter(name)}
                  className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-label transition-all duration-300 ${
                    filter === name
                      ? 'border-mint bg-mint text-ink'
                      : 'border-ink/15 text-mist hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </Reveal>

          <Stagger key={filter} className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {filtered.map((project) => (
              <StaggerItem key={project.slug}>
                <Link to={`/project/${project.slug}`} className="group block">
                  <div className="overflow-hidden rounded-3xl">
                    <img
                      src={project.image ?? '/images/hero-ocean.jpg'}
                      alt=""
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.sectors.map((s) => (
                      <span key={s} className="rounded-full bg-foam px-3 py-1 text-[10px] font-bold uppercase tracking-label text-mint">
                        {s}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{project.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{project.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-label text-mint">
                    Learn More
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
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

export function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? projectBySlug[slug] : undefined
  if (!project) return <NotFound />

  const related = projects
    .filter((p) => p.slug !== project.slug && p.sectors.some((s) => project.sectors.includes(s)))
    .slice(0, 3)
    .map((p) => ({ title: p.title, excerpt: p.excerpt, slug: p.slug, image: p.image }))

  return (
    <>
      <PageHero eyebrow={project.sectors.join(' · ')} title={project.title} intro={project.excerpt} image={project.image ?? '/images/hero-ocean.jpg'}>
        <Button to="/talk-to-an-expert">Talk to an expert</Button>
      </PageHero>

      {project.meta && (
        <section className="border-b border-ink/10 bg-white">
          <div className="mx-auto grid max-w-7xl gap-px overflow-hidden px-5 py-12 sm:grid-cols-3 md:px-8">
            {project.meta.map((m) => (
              <Reveal key={m.label}>
                <div className="px-2 py-4 sm:px-6 sm:first:pl-0">
                  <p className="eyebrow text-mint">{m.label}</p>
                  <p className="mt-2 text-lg font-extrabold text-ink">{m.value}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {project.sections && (
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 md:gap-32 md:px-8">
            {project.sections.map((section, i) => (
              <div
                key={section.title}
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                <div>
                  <SplitText text={section.title} className="display-3 text-ink" />
                  <Reveal delay={0.15}>
                    <p className="mt-6 leading-relaxed text-mist">{section.body}</p>
                  </Reveal>
                </div>
                {section.image && (
                  <Reveal delay={0.1}>
                    <ParallaxImage src={section.image} alt="" className="aspect-[4/3] rounded-3xl" strength={7} />
                  </Reveal>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && <RelatedProjectsRail projects={related} dark />}

      <CtaBanner
        eyebrow="Interested in speaking with us about your projects?"
        title="How can we support your next project?"
      />
    </>
  )
}
