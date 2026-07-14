import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { SplitText } from '../ui/SplitText'
import { Reveal } from '../ui/Reveal'

type PageHeroProps = {
  eyebrow?: string
  title: string
  intro?: string
  image: string
  children?: ReactNode
  /** taller cinematic variant */
  tall?: boolean
}

/**
 * Interior page hero: full-bleed image with a dark gradient scrim,
 * parallax drift on scroll, and masked-word title reveal.
 */
export function PageHero({ eyebrow, title, intro, image, children, tall = false }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '24%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18])

  return (
    <section ref={ref} className={`relative flex items-end overflow-hidden bg-abyss ${tall ? 'min-h-[86svh]' : 'min-h-[64svh]'}`}>
      <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { y, scale }}>
        <img src={image} alt="" className="h-full w-full object-cover" loading="eager" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/55 to-black/30" />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-[46rem] glow-mint" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-44 md:px-8 md:pb-24">
        {eyebrow && (
          <Reveal y={16}>
            <span className="eyebrow mb-6 inline-flex items-center gap-3 text-mint-bright">
              <span className="h-px w-10 bg-mint-bright" aria-hidden />
              {eyebrow}
            </span>
          </Reveal>
        )}
        <SplitText text={title} as="h1" className="display-1 max-w-5xl text-white" />
        {intro && (
          <Reveal delay={0.25}>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/80 md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children && (
          <Reveal delay={0.35}>
            <div className="mt-10 flex flex-wrap gap-4">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
