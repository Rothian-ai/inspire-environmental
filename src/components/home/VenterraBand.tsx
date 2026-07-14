import { venterraBlurb, company } from '../../data/company'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Button } from '../ui/Button'

/** Dark cinematic band for the Venterra Group affiliation. */
export function VenterraBand() {
  return (
    <section className="relative overflow-hidden bg-abyss py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-0 h-96 w-[40rem] glow-tide" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 h-96 w-[40rem] glow-mint" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[6fr_5fr] lg:gap-24">
        <div>
          <Reveal y={16}>
            <span className="eyebrow inline-flex items-center gap-3 text-mint-bright">
              <span className="h-px w-10 bg-mint-bright" aria-hidden />
              {venterraBlurb.eyebrow}
            </span>
          </Reveal>
          <SplitText text={venterraBlurb.title} className="display-3 mt-6 text-white" />
          <Reveal delay={0.2}>
            <p className="mt-8 leading-relaxed text-white/70">{venterraBlurb.body}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button href={company.venterra} target="_blank" rel="noreferrer">
                Read More
              </Button>
              <img src="/logos/venterra.png" alt="Venterra Group" className="h-8 w-auto opacity-80" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ParallaxImage
            src="/images/venterra-offshore.webp"
            alt="Offshore wind turbines at sea"
            className="aspect-[4/5] rounded-3xl"
            strength={9}
          />
        </Reveal>
      </div>
    </section>
  )
}
