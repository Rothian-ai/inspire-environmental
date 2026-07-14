import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import { testimonials } from '../../data/company'
import { Reveal } from '../ui/Reveal'

/** Rotating testimonials with an oversized editorial quote treatment. */
export function Testimonial() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 8000)
    return () => clearInterval(id)
  }, [])

  const t = testimonials[index]

  return (
    <section className="bg-white py-24 md:py-36" aria-label="Client testimonials">
      <div className="mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-foam text-mint">
            <Quote className="size-7" aria-hidden />
          </span>
        </Reveal>

        <div className="mt-10 min-h-[16rem] md:min-h-[14rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="text-balance text-xl font-bold leading-relaxed text-ink md:text-[1.65rem] md:leading-snug">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-sm font-extrabold uppercase tracking-label text-ink">{t.author}</p>
                <p className="mt-1 text-sm text-mist">{t.role}</p>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2" role="tablist" aria-label="Testimonials">
          {testimonials.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-10 bg-mint' : 'w-4 bg-ink/15 hover:bg-ink/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
