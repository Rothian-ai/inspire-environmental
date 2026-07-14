import { MapPin, ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { SocialBand } from '../components/home/SocialBand'

const openPositions = [
  {
    title: 'Environmental Data Analyst',
    location: 'Newport, RI',
    description:
      'We are seeking a full-time Environmental Data Analyst to support management, analysis, quality assurance, and visualization of marine environmental datasets, and contribute to the continued development of reproducible data pipelines.',
    href: 'https://www.inspireenvironmental.com/wp-content/uploads/2026/06/Environmental_Data_Analyst_2026-06-29.pdf',
  },
  {
    title: 'Senior Oceanographic Technician',
    location: 'Newport, RI',
    description:
      'We are seeking a full-time experienced Senior Oceanographic Technician to support offshore survey operations, lead field deployments, maintain specialized instrumentation, and contribute to the continued development of innovative marine monitoring systems.',
    href: 'https://www.inspireenvironmental.com/wp-content/uploads/2026/06/Senior-Ocean-Tech-20260521.pdf',
  },
  {
    title: 'Senior Fisheries Scientist',
    location: 'Aberdeen, Scotland UK',
    description:
      'We are seeking an experienced Senior Fisheries Scientist to join our multidisciplinary team and lead fisheries projects supporting offshore renewable energy and coastal projects. The successful candidate will manage fisheries survey and advisory programs, oversee project teams, and design innovative fisheries studies.',
    href: 'https://www.inspireenvironmental.com/wp-content/uploads/2026/03/UK-Senior-Fisheries-Scientist-Job-Posting.pdf',
  },
]

export default function Careers() {
  return (
    <>
      <PageHero
        eyebrow="Embark on an Exciting Career in Applied Marine Science"
        title="Join our team"
        image="/images/hero-careers.jpg"
        tall
      />

      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <p className="text-balance text-center text-xl font-bold leading-relaxed text-ink md:text-[1.6rem] md:leading-snug">
              We are committed to advancing diversity through fair hiring, promotions, leadership development, and contractor selection
              that reflect the communities we serve. Our focus on equity ensures all employees, regardless of background, have equal
              opportunities for pay, benefits, and career growth. We foster an inclusive environment where every voice is valued, and we
              actively combat discrimination, bias, and harassment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Careers" title="Open Positions" />

          <Stagger className="mt-14 flex flex-col gap-5" stagger={0.1}>
            {openPositions.map((job) => (
              <StaggerItem key={job.title}>
                <a
                  href={job.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid items-center gap-6 rounded-3xl border border-ink/10 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_24px_50px_-20px_rgba(4,18,15,0.25)] md:grid-cols-[1fr_auto] md:p-10"
                >
                  <div>
                    <p className="eyebrow flex items-center gap-2 text-mint">
                      <MapPin className="size-4" aria-hidden />
                      {job.location}
                    </p>
                    <h3 className="mt-3 text-2xl font-black text-ink transition-colors group-hover:text-mint md:text-3xl">{job.title}</h3>
                    <p className="mt-4 max-w-3xl leading-relaxed text-mist">{job.description}</p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-3 rounded-full bg-mint px-7 py-4 text-xs font-bold uppercase tracking-label text-ink transition-all duration-300 group-hover:bg-mint-bright group-hover:shadow-[0_12px_40px_-12px_rgba(29,224,177,0.65)]">
                    Apply Now
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <SocialBand />
      <CtaBanner
        eyebrow="Don't see the right role?"
        title="We're always looking for exceptional scientists"
        body="Reach out and tell us how you can contribute to our mission of trusted science and effective decision-making."
      />
    </>
  )
}
