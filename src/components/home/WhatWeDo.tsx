import { whatWeDo } from '../../data/company'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Button } from '../ui/Button'

/** Editorial two-column: sticky imagery left, numbered pillars right. */
export function WhatWeDo() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Learn about" title="What We Do" />

        <div className="mt-16 grid items-start gap-14 lg:grid-cols-[5fr_6fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <div className="relative">
                <ParallaxImage
                  src="/images/what-we-do.jpg"
                  alt="INSPIRE scientists at work on deck"
                  className="aspect-[4/5] rounded-3xl"
                  strength={8}
                />
                <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-white shadow-2xl md:block lg:-right-10">
                  <img src="/images/what-we-do-2.jpg" alt="Field deployment of survey equipment" loading="lazy" className="aspect-square w-full object-cover" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-16">
              <Button to="/about-us" variant="outline">
                About Us
              </Button>
            </Reveal>
          </div>

          <Stagger className="flex flex-col" stagger={0.12}>
            {whatWeDo.map((pillar, i) => (
              <StaggerItem key={pillar.title}>
                <article className="group border-t border-ink/10 py-9 first:border-t-0 first:pt-0">
                  <div className="flex items-baseline gap-6">
                    <span className="font-display text-sm font-extrabold text-mint">{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <h3 className="text-2xl font-extrabold text-ink transition-colors duration-300 group-hover:text-mint md:text-3xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 leading-relaxed text-mist">{pillar.body}</p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
