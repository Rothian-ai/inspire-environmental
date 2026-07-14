import { motion, useReducedMotion } from 'framer-motion'
import type { ElementType } from 'react'

type SplitTextProps = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  /** stagger between words in seconds */
  stagger?: number
}

/** Splits a heading into words that rise into view with a masked reveal. */
export function SplitText({ text, as: Tag = 'h2', className, delay = 0, stagger = 0.045 }: SplitTextProps) {
  const reduced = useReducedMotion()
  const words = text.split(' ')

  if (reduced) return <Tag className={className}>{text}</Tag>

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top" aria-hidden>
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
