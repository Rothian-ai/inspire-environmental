import { clientLogos, stats } from '../../data/company'
import { Marquee } from '../ui/Marquee'
import { Counter } from '../ui/Counter'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'

/** Client logo marquee + animated proof-point statistics. */
export function Clients() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <p className="eyebrow text-center text-mint">We are trusted by</p>
          <h2 className="mt-4 text-center text-3xl font-black text-ink md:text-4xl">Our Clients</h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-14">
          <Marquee speed={35}>
            {clientLogos.map((logo, i) => (
              <img
                key={i}
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="h-14 w-auto shrink-0 opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:h-16"
              />
            ))}
          </Marquee>
        </Reveal>

        <Stagger className="mt-20 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-ink/10 pt-16 lg:grid-cols-4" stagger={0.1}>
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center lg:text-left">
                <p className="font-display text-5xl font-extrabold tracking-tight text-ink md:text-6xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mx-auto mt-3 max-w-[16rem] text-sm leading-relaxed text-mist lg:mx-0">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
