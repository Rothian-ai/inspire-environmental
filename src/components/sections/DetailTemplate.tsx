import type { DetailEntry } from '../../data/types'
import { PageHero } from './PageHero'
import { CtaBanner } from './CtaBanner'
import { RelatedServicesRail, RelatedProjectsRail, RelatedResourcesRail, StaffRail } from './RelatedRails'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Button } from '../ui/Button'

/**
 * Shared premium template for expertise & sector detail pages:
 * hero → overview → alternating editorial sections → staff → related rails → CTA.
 */
export function DetailTemplate({ entry, eyebrow }: { entry: DetailEntry; eyebrow: string }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={entry.title} intro={entry.intro} image={entry.image}>
        <Button to="/talk-to-an-expert">Talk to an expert</Button>
        <Button to="/services" variant="outline-light">
          See Our Services
        </Button>
      </PageHero>

      {entry.overview && (
        <section className="bg-white py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[7fr_5fr] lg:gap-20">
            <div>
              <Reveal y={16}>
                <span className="eyebrow inline-flex items-center gap-3 text-mint">
                  <span className="h-px w-10 bg-mint" aria-hidden />
                  Overview
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 text-xl font-bold leading-relaxed text-ink md:text-2xl md:leading-snug">{entry.overview}</p>
              </Reveal>
            </div>
            {entry.overviewImage && (
              <Reveal delay={0.2}>
                <ParallaxImage src={entry.overviewImage} alt="" className="aspect-[4/5] rounded-3xl" strength={8} />
              </Reveal>
            )}
          </div>
        </section>
      )}

      {entry.sections.length > 0 && (
        <section className="bg-foam py-24 md:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 md:gap-32 md:px-8">
            {entry.sections.map((section, i) => (
              <div
                key={section.title}
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                <div>
                  {section.eyebrow && (
                    <Reveal y={16}>
                      <span className="eyebrow inline-flex items-center gap-3 text-mint">
                        <span className="h-px w-10 bg-mint" aria-hidden />
                        {section.eyebrow}
                      </span>
                    </Reveal>
                  )}
                  <SplitText text={section.title} className={`display-3 text-ink ${section.eyebrow ? 'mt-5' : ''}`} />
                  <Reveal delay={0.15}>
                    <p className="mt-6 leading-relaxed text-mist">{section.body}</p>
                  </Reveal>
                </div>
                {section.image && (
                  <Reveal delay={0.1}>
                    <ParallaxImage
                      src={section.image}
                      alt={section.imageAlt ?? ''}
                      className="aspect-[4/3] rounded-3xl"
                      strength={7}
                    />
                  </Reveal>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {entry.staff && <StaffRail staff={entry.staff} />}
      {entry.relatedServices && <RelatedServicesRail titles={entry.relatedServices} />}
      {entry.projects && <RelatedProjectsRail projects={entry.projects} dark />}
      {entry.resources && <RelatedResourcesRail resources={entry.resources} />}

      <CtaBanner
        title={`Interested in ${entry.title}?`}
        body="Contact INSPIRE Environmental today for additional information about our services."
      />
    </>
  )
}
