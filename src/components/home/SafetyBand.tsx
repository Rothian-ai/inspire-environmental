import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Button } from '../ui/Button'

/** Safety & Responsibility teaser with layered imagery. */
export function SafetyBand() {
  return (
    <section className="bg-foam py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <div className="relative">
            <ParallaxImage src="/images/safety.jpg" alt="Safe field operations aboard a survey vessel" className="aspect-[4/3] rounded-3xl" strength={8} />
            <div className="absolute -bottom-10 -right-4 hidden w-64 overflow-hidden rounded-2xl border-4 border-foam shadow-2xl md:block lg:-right-8">
              <img src="/images/safety-2.jpg" alt="Crew conducting equipment checks" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal y={16}>
            <span className="eyebrow inline-flex items-center gap-3 text-mint">
              <span className="h-px w-10 bg-mint" aria-hidden />
              How we approach safety
            </span>
          </Reveal>
          <SplitText text="Safety & Responsibility" className="display-2 mt-6 text-ink" />
          <Reveal delay={0.2}>
            <p className="mt-8 leading-relaxed text-mist">
              At INSPIRE Environmental, safety is paramount and ingrained as a fundamental value rather than just a priority. We adopt a
              proactive approach, emphasizing meticulous planning, rigorous training, and continuous risk identification and mitigation
              strategies. Our commitment to safety extends beyond compliance; it's a core principle that guides every aspect of our
              operations. By prioritizing safety, we ensure the well-being of our team, clients, and the environment in all our
              endeavors.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10">
              <Button to="/safety-and-responsibility" variant="outline">
                Learn More
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
