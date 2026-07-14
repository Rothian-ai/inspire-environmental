import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { RelatedProject, RelatedResource, StaffMember } from '../../data/types'
import { serviceByTitle } from '../../data/services'
import { SectionHeading } from '../ui/SectionHeading'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { Button } from '../ui/Button'

/** Grid of related service pills/cards used on expertise & sector pages. */
export function RelatedServicesRail({ titles }: { titles: string[] }) {
  if (!titles.length) return null
  return (
    <section className="bg-foam py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="What we deliver" title="Related Services" />
          <Button to="/services" variant="outline" className="mb-2">
            Find More Services
          </Button>
        </div>
        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {titles.map((title) => {
            const svc = serviceByTitle[title]
            return (
              <StaggerItem key={title}>
                <Link
                  to={svc ? `/service/${svc.slug}` : '/services'}
                  className="group relative flex h-64 flex-col justify-end overflow-hidden rounded-2xl bg-abyss p-6"
                >
                  {svc && (
                    <img
                      src={svc.image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-45"
                    />
                  )}
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/30 to-transparent" />
                  <div className="relative flex items-end justify-between gap-4">
                    <h3 className="text-lg font-extrabold leading-snug text-white">{title}</h3>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 group-hover:border-mint group-hover:bg-mint group-hover:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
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

/** Horizontal cards of related projects. */
export function RelatedProjectsRail({ projects, dark = false }: { projects: RelatedProject[]; dark?: boolean }) {
  if (!projects.length) return null
  return (
    <section className={`py-24 md:py-32 ${dark ? 'bg-abyss' : 'bg-white'}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Proven in the field" title="Related Projects" dark={dark} />
          <Button to="/projects" variant={dark ? 'outline-light' : 'outline'} className="mb-2">
            View All Projects
          </Button>
        </div>
        <Stagger className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {projects.map((p) => (
            <StaggerItem key={p.title}>
              <Link to={p.slug ? `/project/${p.slug}` : '/projects'} className="group block">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={p.image ?? '/images/hero-ocean.jpg'}
                    alt=""
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <h3 className={`mt-5 text-xl font-extrabold leading-snug transition-colors ${dark ? 'text-white group-hover:text-mint-bright' : 'text-ink group-hover:text-mint'}`}>
                  {p.title}
                </h3>
                {p.excerpt && <p className={`mt-3 line-clamp-3 text-sm leading-relaxed ${dark ? 'text-white/60' : 'text-mist'}`}>{p.excerpt}</p>}
                <span className={`mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-label ${dark ? 'text-mint-bright' : 'text-mint'}`}>
                  Learn More
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                </span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** "Stay Informed" resource teasers. */
export function RelatedResourcesRail({ resources }: { resources: RelatedResource[] }) {
  if (!resources.length) return null
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="Stay informed" title="Explore Related Resources" />
          <Button to="/resources" variant="outline" className="mb-2">
            See All Resources
          </Button>
        </div>
        <Stagger className="mt-14 grid gap-6 md:grid-cols-3" stagger={0.08}>
          {resources.map((r) => (
            <StaggerItem key={r.title}>
              <Link
                to="/resources"
                className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_24px_50px_-20px_rgba(4,18,15,0.25)]"
              >
                <span className="eyebrow inline-flex w-fit items-center rounded-full bg-foam px-3 py-1.5 text-mint">{r.type}</span>
                <h3 className="mt-5 text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{r.title}</h3>
                {r.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{r.excerpt}</p>}
                <span className="mt-auto pt-5 text-xs font-bold uppercase tracking-label text-mint">Read More</span>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

/** Staff cards with grayscale-to-color hover. */
export function StaffRail({ staff, eyebrow = 'Meet our staff' }: { staff: StaffMember[]; eyebrow?: string }) {
  if (!staff.length) return null
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow={eyebrow} title="The Experts Behind the Science" />
        <Stagger className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4" stagger={0.06}>
          {staff.map((member) => (
            <StaggerItem key={member.name}>
              <div className="group">
                <div className="overflow-hidden rounded-2xl bg-foam">
                  <img
                    src={member.image ?? '/images/team/jeanine.jpg'}
                    alt={member.name}
                    loading="lazy"
                    className="aspect-square w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-ink">{member.name}</h3>
                <p className="mt-1 text-sm text-mist">{member.role}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
