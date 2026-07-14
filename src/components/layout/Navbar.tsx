import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react'
import { company, navigation } from '../../data/company'

/**
 * Scroll-aware navbar: transparent over dark heroes at the top of the page,
 * then a solid white bar with the dark logo once scrolled.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const solid = scrolled || mobileOpen

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-white/90 shadow-[0_1px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl' : 'bg-gradient-to-b from-black/60 to-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-[90rem] items-center justify-between gap-4 px-5 md:h-24 md:px-8" aria-label="Main">
        <Link to="/" className="shrink-0" aria-label="INSPIRE Environmental — Home">
          <img
            src={solid ? '/logos/logo-default.svg' : '/logos/logo-light.svg'}
            alt="INSPIRE Environmental"
            className="h-7 w-auto md:h-8"
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 xl:flex">
          {navigation.map((item) => (
            <li
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-bold uppercase tracking-label 2xl:px-4 2xl:text-sm transition-colors duration-300 ${
                    solid ? 'text-ink hover:text-mint' : 'text-white hover:text-mint-bright'
                  } ${isActive ? (solid ? 'text-mint' : 'text-mint-bright') : ''}`
                }
              >
                {item.label}
                {item.children && <ChevronDown className="size-3.5" aria-hidden />}
              </NavLink>

              <AnimatePresence>
                {item.children && openMenu === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-ink/5 bg-white p-2 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.25)]">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="group flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-foam hover:text-ink"
                        >
                          {child.label}
                          <ArrowUpRight className="size-4 shrink-0 text-mint opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                        </Link>
                      ))}
                      <Link
                        to={item.to}
                        className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3 text-xs font-bold uppercase tracking-label text-white transition-colors hover:bg-mint hover:text-ink"
                      >
                        View All
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={company.portal}
            target="_blank"
            rel="noreferrer"
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-label transition-colors duration-300 ${
              solid ? 'border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white' : 'border-white/40 text-white hover:border-white hover:bg-white/10'
            }`}
          >
            Portal
          </a>
          <Link
            to="/talk-to-an-expert"
            className="whitespace-nowrap rounded-full border border-mint bg-mint px-4 py-2.5 text-xs font-bold uppercase tracking-label text-ink transition-all duration-300 hover:border-mint-bright hover:bg-mint-bright hover:shadow-[0_8px_30px_-8px_rgba(29,224,177,0.7)]"
          >
            Talk to an expert
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`inline-flex size-11 items-center justify-center rounded-full xl:hidden ${solid ? 'text-ink' : 'text-white'}`}
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/5 bg-white xl:hidden"
          >
            <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto px-5 pb-8 pt-4">
              <ul className="flex flex-col">
                {navigation.map((item) => (
                  <li key={item.label} className="border-b border-ink/5">
                    {item.children ? (
                      <MobileGroup label={item.label} to={item.to} childrenItems={item.children} />
                    ) : (
                      <Link to={item.to} className="block py-4 text-base font-bold uppercase tracking-label text-ink">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/talk-to-an-expert"
                  className="rounded-full bg-mint px-6 py-4 text-center text-sm font-bold uppercase tracking-label text-ink"
                >
                  Talk to an expert
                </Link>
                <a
                  href={company.portal}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/20 px-6 py-4 text-center text-sm font-bold uppercase tracking-label text-ink"
                >
                  Portal
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function MobileGroup({ label, to, childrenItems }: { label: string; to: string; childrenItems: { label: string; to: string }[] }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        className="flex w-full items-center justify-between py-4 text-base font-bold uppercase tracking-label text-ink"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {label}
        <ChevronDown className={`size-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1 pb-4 pl-4">
              {childrenItems.map((child) => (
                <Link key={child.to} to={child.to} className="py-2 text-sm font-semibold text-mist">
                  {child.label}
                </Link>
              ))}
              <Link to={to} className="py-2 text-sm font-bold uppercase tracking-label text-mint">
                View All
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
