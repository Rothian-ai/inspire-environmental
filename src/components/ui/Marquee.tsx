import type { ReactNode } from 'react'

type MarqueeProps = {
  children: ReactNode
  className?: string
  /** seconds for one full loop */
  speed?: number
}

/** Infinite horizontal marquee; content is duplicated for a seamless loop. */
export function Marquee({ children, className = '', speed = 40 }: MarqueeProps) {
  return (
    <div
      className={`group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
      <div
        className="flex w-max animate-marquee items-center gap-16 pr-16 group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: `${speed}s` }}
      >
        {children}
        <div className="flex items-center gap-16" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
