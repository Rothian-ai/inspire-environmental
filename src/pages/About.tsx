import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { SplitText } from '../components/ui/SplitText'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Button } from '../components/ui/Button'
import { SafetyBand } from '../components/home/SafetyBand'
import { Testimonial } from '../components/home/Testimonial'
import { teamGroups, timeline } from '../data/team'

export default function About() {
  const [activeYear, setActiveYear] = useState(timeline.length - 1)
  const event = timeline[activeYear]

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Leaders in Integrated Marine Science"
        intro="With teams in the U.S. and UK, INSPIRE delivers integrated marine science that is practical, credible, and built to support better project outcomes worldwide."
        image="/images/about-hero-1.jpg"
        tall
      />

      {/* Mission */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div>
            <Reveal y={16}>
              <span className="eyebrow inline-flex items-center gap-3 text-mint">
                <span className="h-px w-10 bg-mint" aria-hidden />
                Our Mission
              </span>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-xl font-bold leading-relaxed text-ink md:text-2xl md:leading-snug">
                Our company was formed to study and assess the seafloor to support an understanding of potential impacts from both
                natural and human disturbance. Today, that foundation supports a broader, integrated approach to ocean science and
                decision-making.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 leading-relaxed text-mist">
                We bring one of the industry's most comprehensive toolkits for benthic and fisheries surveys, guided by science and
                tailored to the question. From image-based and non-extractive methods like SPI/PV and high-resolution video to targeted
                traditional techniques, we design proportionate, multi-method programs that deliver better data, faster. Our
                capabilities integrate state-of-the-art marine acoustic modelling, science-grounded Nature-Based Design, and advanced
                data management and visualization. We turn complex datasets into clear, decision-ready insights through strong
                scientific communication and storytelling.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ParallaxImage src="/images/about-hero-2.jpg" alt="The INSPIRE office in Newport" className="aspect-[4/5] rounded-3xl" strength={8} />
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative overflow-hidden bg-abyss py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-96 w-[40rem] glow-mint" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Our journey" title="A Decade of Ocean Science" dark />

          {/* year selector */}
          <div className="mt-14 flex flex-wrap items-center gap-2" role="tablist" aria-label="Company timeline">
            {timeline.map((t, i) => (
              <button
                key={t.year}
                role="tab"
                aria-selected={i === activeYear}
                onClick={() => setActiveYear(i)}
                className={`rounded-full border px-5 py-2.5 font-display text-sm font-bold transition-all duration-300 ${
                  i === activeYear ? 'border-mint bg-mint text-ink' : 'border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                }`}
              >
                {t.year}
              </button>
            ))}
          </div>

          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-6xl font-extrabold tracking-tight text-mint md:text-7xl">{event.year}</p>
                <h3 className="mt-4 text-3xl font-black text-white">{event.title}</h3>
                <p className="mt-6 leading-relaxed text-white/70">{event.body}</p>
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait">
              <motion.div
                key={event.image + event.year}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="overflow-hidden rounded-3xl"
              >
                <img src={event.image} alt={event.title} className="aspect-[16/10] w-full object-cover" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionHeading eyebrow="Our people" title="Meet the People Behind INSPIRE Environmental" />
          <div className="mt-8 flex flex-col gap-20">
            {teamGroups.map((group) => (
              <div key={group.title}>
                <Reveal>
                  <h3 className="border-b border-ink/10 pb-4 text-xl font-black uppercase tracking-label text-ink">{group.title}</h3>
                </Reveal>
                <Stagger className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4" stagger={0.05}>
                  {group.members.map((member) => (
                    <StaggerItem key={member.name}>
                      <div className="group">
                        <div className="overflow-hidden rounded-2xl bg-foam">
                          <img
                            src={member.image}
                            alt={member.name}
                            loading="lazy"
                            className="aspect-square w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                          />
                        </div>
                        <h4 className="mt-4 text-base font-extrabold text-ink">{member.name}</h4>
                        <p className="mt-1 text-sm text-mist">{member.role}</p>
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join our team */}
      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <ParallaxImage src="/images/join-team.jpg" alt="INSPIRE scientists collaborating" className="aspect-[4/5] max-h-[34rem] rounded-3xl" strength={8} />
          </Reveal>
          <div>
            <Reveal y={16}>
              <span className="eyebrow inline-flex items-center gap-3 text-mint">
                <span className="h-px w-10 bg-mint" aria-hidden />
                Careers
              </span>
            </Reveal>
            <SplitText text="Join Our Team" className="display-2 mt-6 text-ink" />
            <Reveal delay={0.2}>
              <p className="mt-8 leading-relaxed text-mist">
                INSPIRE is an integrated team of marine scientists and analysts working across benthic and fisheries science, marine
                acoustics, and Nature-Based Design. We apply a wide range of survey methods, advanced analytics, and visualization to
                deliver clear, science-led insights. Our work is diverse in scope and complexity, supporting projects in dynamic marine
                environments around the world.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-10">
                <Button to="/careers">Join Our Team</Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <SafetyBand />
      <Testimonial />
      <CtaBanner />
    </>
  )
}
