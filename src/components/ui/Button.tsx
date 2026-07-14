import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

type Variant = 'primary' | 'outline' | 'outline-light' | 'ghost'

const base =
  'group inline-flex items-center justify-center gap-3 rounded-full border px-7 py-4 text-sm font-bold uppercase tracking-label transition-all duration-300 will-change-transform hover:-translate-y-0.5 active:translate-y-0'

const variants: Record<Variant, string> = {
  primary:
    'border-mint bg-mint text-ink hover:border-mint-bright hover:bg-mint-bright hover:shadow-[0_12px_40px_-12px_rgba(29,224,177,0.65)]',
  outline: 'border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white',
  'outline-light':
    'border-white/40 bg-transparent text-white hover:border-mint-bright hover:text-mint-bright',
  ghost: 'border-transparent bg-transparent px-0 text-ink hover:text-mint',
}

type CommonProps = {
  variant?: Variant
  withIcon?: boolean
  children: ReactNode
  className?: string
}

type ButtonAsLink = CommonProps & { to: string; href?: never }
type ButtonAsAnchor = CommonProps & { href: string; to?: never } & ComponentPropsWithoutRef<'a'>
type ButtonAsButton = CommonProps & { to?: never; href?: never } & ComponentPropsWithoutRef<'button'>

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton

export function Button({ variant = 'primary', withIcon = true, children, className = '', ...rest }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`
  const icon = withIcon && (
    <ArrowUpRight
      className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden
    />
  )

  if ('to' in rest && rest.to) {
    const { to } = rest
    return (
      <Link to={to} className={classes}>
        {children}
        {icon}
      </Link>
    )
  }
  if ('href' in rest && rest.href) {
    const { href, ...anchorProps } = rest as ButtonAsAnchor
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
        {icon}
      </a>
    )
  }
  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {children}
      {icon}
    </button>
  )
}
