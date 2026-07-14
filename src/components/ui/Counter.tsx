import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

type CounterProps = {
  value: number
  suffix?: string
  prefix?: string
  className?: string
  duration?: number
}

/** Animated statistic that counts up when scrolled into view. */
export function Counter({ value, suffix = '', prefix = '', className, duration = 2 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduced) {
      ref.current.textContent = `${prefix}${value.toLocaleString()}${suffix}`
      return
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v).toLocaleString()}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, value, suffix, prefix, duration, reduced])

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  )
}
