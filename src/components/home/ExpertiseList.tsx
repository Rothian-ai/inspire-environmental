import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { expertise } from '../../data/expertise'
import { SectionHeading } from '../ui/SectionHeading'
import { Stagger, StaggerItem } from '../ui/Reveal'
import { Button } from '../ui/Button'

/**
 * Award-style interactive index: hovering a row reveals a floating
 * preview image on desktop; rows expand with the excerpt.
 */
export function ExpertiseList() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="relative bg-abyss py-24 md:py-36" aria-labelledby="expertise-heading">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-96 w-[42rem] glow-mint" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading eyebrow="What we do" title="Our Expertise" dark />
          <Button to="/our-expertise" variant="outline-light" className="mb-2">
            View All
          </Button>
        </div>

        <div className="relative mt-16" onMouseLeave={() => setActive(null)}>
          {/* floating preview image (desktop) */}
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute right-8 top-1/2 z-10 hidden w-[26rem] -translate-y-1/2 overflow-hidden rounded-2xl shadow-2xl lg:block"
                aria-hidden
              >
                <img src={expertise[active].image} alt="" className="aspect-[16/10] w-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>

          <Stagger stagger={0.06}>
            {expertise.map((area, i) => (
              <StaggerItem key={area.slug}>
                <Link
                  to={`/expertise/${area.slug}`}
                  className="group relative block border-t border-white/10 py-7 transition-colors duration-300 last:border-b hover:border-mint/40 md:py-9"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <div className="flex items-center justify-between gap-6">
                    <div className="flex items-baseline gap-5 md:gap-10">
                      <span className="text-xs font-bold text-mint md:text-sm">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="text-2xl font-extrabold text-white transition-all duration-300 group-hover:translate-x-2 group-hover:text-mint-bright md:text-4xl lg:max-w-xl">
                        {area.title}
                      </h3>
                    </div>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 group-hover:rotate-45 group-hover:border-mint group-hover:bg-mint group-hover:text-ink md:size-14">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </div>
                  <p className="mt-4 line-clamp-2 max-w-2xl pl-8 text-sm leading-relaxed text-white/50 md:pl-16 md:text-base lg:max-w-xl">
                    {area.excerpt}
                  </p>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
