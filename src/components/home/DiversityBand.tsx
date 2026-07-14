import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Button } from '../ui/Button'

/** DEI statement — editorial split with portrait imagery. */
export function DiversityBand() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[6fr_5fr] lg:gap-24">
        <div>
          <Reveal y={16}>
            <span className="eyebrow inline-flex items-center gap-3 text-mint">
              <span className="h-px w-10 bg-mint" aria-hidden />
              Our Commitment to a Diverse Workforce
            </span>
          </Reveal>
          <SplitText text="Diverse Perspectives Engender Innovative Solutions" className="display-2 mt-6 text-ink" />
          <Reveal delay={0.2}>
            <p className="mt-8 leading-relaxed text-mist">
              At INSPIRE Environmental, we believe that a diverse team is essential for driving impactful and sustainable growth in
              marine science. INSPIRE Environmental is steadfast in its dedication to Diversity, Equity, and Inclusion (DEI) within our
              marine science practice. With over half of our staff comprised of women, we exemplify our commitment to gender diversity.
              Beyond gender, we embrace a broad range of disciplines, fostering an inclusive environment where individuals from various
              backgrounds and expertise converge to address complex environmental challenges.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10">
              <Button to="/talk-to-an-expert">Talk to an expert</Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-2 gap-4">
            <ParallaxImage src="/images/about-team.jpg" alt="INSPIRE team members" className="row-span-2 aspect-[3/4.5] rounded-3xl" strength={7} />
            <img src="/images/team-field-1.jpg" alt="Scientist in the field" loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover" />
            <img src="/images/team-field-3.jpg" alt="Fieldwork on deck" loading="lazy" className="aspect-[3/2.1] w-full rounded-3xl object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
