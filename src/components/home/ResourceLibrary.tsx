import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Stagger, StaggerItem } from '../ui/Reveal'

const featured = [
  {
    title: 'South Fork Wind Farm Storymap',
    excerpt: 'Learn more about our South Fork Wind benthic monitoring program.',
    image: '/images/resource-south-fork.jpg',
    tag: 'Story Map',
  },
  {
    title: 'Innovative Benthic Surveying',
    excerpt: 'Delivering superior results at similar or lower cost, SPI/PV offers an ideal solution for offshore energy siting, permitting, and ecological monitoring.',
    image: '/images/resource-benthic-surveying.jpg',
    tag: 'Brochure',
  },
  {
    title: 'Venterra VAST – Acoustic Modelling',
    excerpt: 'Learn how INSPIRE and Venterra use VAST, our 3D numerical physics based acoustic model, to predict underwater noise with industry-leading precision.',
    image: '/images/expertise-acoustics.jpg',
    tag: 'Video',
  },
]

/** Teaser cards into the resource library. */
export function ResourceLibrary() {
  return (
    <section className="bg-foam py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Knowledge base" title="Explore INSPIRE's Resource Library" align="center" className="mx-auto" />

        <Stagger className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.1}>
          {featured.map((item) => (
            <StaggerItem key={item.title}>
              <Link
                to="/resources"
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_64px_-24px_rgba(4,18,15,0.25)]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="eyebrow absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-ink backdrop-blur">{item.tag}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-mint">{item.title}</h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-mist">{item.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-bold uppercase tracking-label text-mint">
                    Read More
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
