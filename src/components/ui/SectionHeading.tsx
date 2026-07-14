import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  dark?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <div className={`flex flex-col gap-5 ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal y={16}>
          <span
            className={`eyebrow inline-flex items-center gap-3 ${dark ? 'text-mint-bright' : 'text-mint'}`}
          >
            <span className={`h-px w-10 ${dark ? 'bg-mint-bright' : 'bg-mint'}`} aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <SplitText text={title} className={`display-2 max-w-4xl ${dark ? 'text-white' : 'text-ink'}`} />
      {description && (
        <Reveal delay={0.15}>
          <p className={`max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/70' : 'text-mist'}`}>{description}</p>
        </Reveal>
      )}
    </div>
  )
}
