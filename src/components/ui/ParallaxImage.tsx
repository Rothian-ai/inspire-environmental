import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

type ParallaxImageProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  /** parallax travel in percent of image height */
  strength?: number
  loading?: 'lazy' | 'eager'
}

/** Image that drifts subtly against scroll inside an overflow-hidden frame. */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  strength = 12,
  loading = 'lazy',
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={reduced ? undefined : { y, scale: 1 + strength / 45 }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  )
}
