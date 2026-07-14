import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { resources, resourceCategories, type ResourceCategory } from '../data/resources'

export default function Resources() {
  const [filter, setFilter] = useState<ResourceCategory | 'All'>('All')

  const filtered = useMemo(
    () => (filter === 'All' ? resources : resources.filter((r) => r.category === filter)),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow="Knowledge base"
        title="Resource Library"
        intro="Brochures, publications, news, webinars, story maps, and videos — explore the science behind INSPIRE's work."
        image="/images/hero-news.jpg"
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
            <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter resources by category">
              {(['All', ...resourceCategories] as const).map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-label transition-all duration-300 ${
                    filter === cat ? 'border-mint bg-mint text-ink' : 'border-ink/15 text-mist hover:border-ink/40 hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          <Stagger key={filter} className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {filtered.map((item) => (
              <StaggerItem key={item.title}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-mint/40 hover:shadow-[0_32px_64px_-24px_rgba(4,18,15,0.28)]">
                  {item.image && (
                    <div className="relative overflow-hidden">
                      <img
                        src={item.image}
                        alt=""
                        loading="lazy"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="eyebrow absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur">
                        {item.category}
                      </span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    {item.date && <p className="text-xs font-bold text-mist">{item.date}</p>}
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{item.title}</h3>
                    {item.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{item.excerpt}</p>}
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-label text-mint">
                      Read More
                      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                    </span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
