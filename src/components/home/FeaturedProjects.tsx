import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { featuredProjects } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { Button } from '../ui/Button'

/** Full-bleed cinematic project carousel with crossfading imagery. */
export function FeaturedProjects() {
  const [index, setIndex] = useState(0)
  const project = featuredProjects[index]

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + featuredProjects.length) % featuredProjects.length)

  return (
    <section className="relative overflow-hidden bg-abyss" aria-label="Featured projects">
      {/* Crossfading background */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
          aria-hidden
        >
          <img src={project.image} alt="" className="h-full w-full object-cover" />
        </motion.div>
      </AnimatePresence>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-abyss/95 via-abyss/70 to-abyss/30" />

      <div className="relative mx-auto flex min-h-[42rem] max-w-7xl flex-col justify-between px-5 py-24 md:px-8 md:py-28">
        <Reveal y={16}>
          <span className="eyebrow inline-flex items-center gap-3 text-mint-bright">
            <span className="h-px w-10 bg-mint-bright" aria-hidden />
            Featured Projects
          </span>
        </Reveal>

        <div className="mt-14 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="display-2 text-white">{project.title}</h2>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">{project.excerpt}</p>
              <div className="mt-9 flex flex-wrap gap-4">
                <Button to={`/project/${project.slug}`}>Learn More</Button>
                <Button to="/projects" variant="outline-light">
                  View All Projects
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls + progress */}
        <div className="mt-16 flex items-center justify-between gap-6">
          <div className="flex gap-3">
            <button
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-mint hover:bg-mint hover:text-ink"
            >
              <ArrowLeft className="size-5" aria-hidden />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next project"
              className="flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-all hover:border-mint hover:bg-mint hover:text-ink"
            >
              <ArrowRight className="size-5" aria-hidden />
            </button>
          </div>

          <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
            {featuredProjects.map((p, i) => (
              <button
                key={p.slug}
                role="tab"
                aria-selected={i === index}
                aria-label={`Show project: ${p.title}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-10 bg-mint' : 'w-4 bg-white/25 hover:bg-white/50'}`}
              />
            ))}
          </div>

          <span className="hidden font-display text-sm font-bold text-white/50 md:block" aria-hidden>
            {String(index + 1).padStart(2, '0')} / {String(featuredProjects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* invisible link to satisfy a11y for section context */}
      <Link to="/projects" className="sr-only">
        View all projects
      </Link>
    </section>
  )
}
