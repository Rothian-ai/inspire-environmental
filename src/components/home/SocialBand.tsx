import { LinkedinIcon } from '../ui/icons'
import { company } from '../../data/company'
import { Reveal, Stagger, StaggerItem } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'

const gallery = [
  { src: '/images/social-3.jpg', className: 'aspect-square' },
  { src: '/images/team-field-2.jpg', className: 'aspect-[3/4]' },
  { src: '/images/social-1.jpg', className: 'aspect-[4/3]' },
  { src: '/images/team-field-4.jpg', className: 'aspect-[3/4]' },
  { src: '/images/social-2.jpg', className: 'aspect-[4/3]' },
  { src: '/images/team-field-3.jpg', className: 'aspect-[4/3]' },
]

/** "Let's Get Social" — masonry-esque gallery + LinkedIn CTA. */
export function SocialBand() {
  return (
    <section className="bg-white py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div>
            <Reveal y={16}>
              <span className="eyebrow inline-flex items-center gap-3 text-mint">
                <span className="h-px w-10 bg-mint" aria-hidden />
                Behind the science
              </span>
            </Reveal>
            <SplitText text="Let's Get Social" className="display-2 mt-6 text-ink" />
            <Reveal delay={0.2}>
              <p className="mt-8 leading-relaxed text-mist">
                INSPIRE's skilled team of scientists and analysts is dedicated to making science understandable by applying innovative
                technology for effective solutions. Our scientists are best known as the original developers of Sediment Profile Imaging
                and our staff has more experience than anyone in acquiring and interpreting images.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group mt-10 inline-flex items-center gap-3 rounded-full border border-ink/20 px-7 py-4 text-xs font-bold uppercase tracking-label text-ink transition-all duration-300 hover:border-mint hover:bg-mint"
              >
                <LinkedinIcon className="size-4" />
                Visit LinkedIn
              </a>
            </Reveal>
          </div>

          <Stagger className="columns-2 gap-4 md:columns-3" stagger={0.07}>
            {gallery.map((img, i) => (
              <StaggerItem key={i} className="mb-4 break-inside-avoid">
                <div className="group overflow-hidden rounded-2xl">
                  <img
                    src={img.src}
                    alt="INSPIRE team in the field"
                    loading="lazy"
                    className={`${img.className} w-full object-cover transition-transform duration-700 group-hover:scale-105`}
                  />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
