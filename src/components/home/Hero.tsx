import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { company } from '../../data/company'
import { Button } from '../ui/Button'

/**
 * Cinematic homepage hero: slow Ken Burns drift on the ocean imagery,
 * layered gradient scrims, masked line-by-line title reveal, and a
 * scroll-linked fade-out as the user moves into the page.
 *
 * NOTE: to upgrade this to a fullscreen video hero, drop a file at
 * public/videos/hero-ocean.mp4 and swap the <img> for a <video autoPlay muted loop playsInline>.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const lines = ['Trusted Science.', 'Effective Decision-Making.']

  return (
    <section ref={ref} className="relative flex min-h-svh items-center overflow-hidden bg-abyss" aria-label="Intro">
      {/* Background with slow cinematic zoom */}
      <motion.div aria-hidden className="absolute inset-0" style={reduced ? undefined : { y }}>
        <motion.img
          src="/images/hero-ocean.jpg"
          alt=""
          className="h-full w-full object-cover"
          initial={reduced ? undefined : { scale: 1.15 }}
          animate={reduced ? undefined : { scale: 1.02 }}
          transition={{ duration: 14, ease: 'linear' }}
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-abyss/85 via-abyss/45 to-transparent" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-black/40" />
      {/* ambient mint light */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[34rem] w-[54rem] glow-mint"
        animate={reduced ? undefined : { opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-40 md:px-8" style={reduced ? undefined : { opacity }}>
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow mb-8 flex items-center gap-3 text-mint-bright"
        >
          <span className="h-px w-12 bg-mint-bright" aria-hidden />
          Marine Environmental Science
        </motion.p>

        <h1 className="display-1 text-white" aria-label={company.tagline}>
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]" aria-hidden>
              <motion.span
                className="block will-change-transform"
                initial={reduced ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.35 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                {i === 1 ? (
                  <>
                    Effective <span className="text-mint">Decision-Making.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
        >
          {company.subTagline}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-wrap gap-4"
        >
          <Button to="/talk-to-an-expert">Talk to an expert</Button>
          <Button to="/services" variant="outline-light">
            See Our Services
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">Scroll</span>
        <div className="h-12 w-px overflow-hidden bg-white/20">
          <motion.div
            className="h-4 w-px bg-mint-bright"
            animate={reduced ? undefined : { y: [-16, 48] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}
