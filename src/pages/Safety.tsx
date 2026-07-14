import { PageHero } from '../components/sections/PageHero'
import { CtaBanner } from '../components/sections/CtaBanner'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { SplitText } from '../components/ui/SplitText'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Counter } from '../components/ui/Counter'
import { Button } from '../components/ui/Button'
import { Testimonial } from '../components/home/Testimonial'

const safetyStats = [
  { value: 71018, suffix: '', label: 'In 2025, our employees worked over 71,000 hours with zero injuries recorded in this time frame.' },
  { value: 10, suffix: '+', label: 'Years in business with a stellar safety record and the highest commitment to compliance.' },
  { value: 50, suffix: '+', label: 'Countries worldwide with INSPIRE projects that were executed with exceptional HSSE track records.' },
]

const pillars = [
  {
    title: 'Safety & Responsibility',
    body: "Developed by our dedicated HSSE Manager and implemented by the INSPIRE Safety Committee, INSPIRE's Safety Management System (SMS) is a series of programs and resources at the heart of our HSSE Program. In the field or in the office, all staff participate in the program – and all are encouraged to log safety observations and to use their \"stop work\" authority anytime unsafe acts are observed.",
    image: '/images/safety-spi.jpg',
  },
  {
    title: 'Diversity, Equity and Inclusion',
    body: 'INSPIRE Environmental is dedicated to fostering diversity, equity, and inclusion. We strive to create a safe and inclusive environment, attract a diverse workforce, and eliminate barriers and biases. We believe that embracing diversity in all its forms enriches our company culture, strengthens our relationships with clients, and enhances our ability to provide innovative and effective solutions for our clients and communities.',
    image: '/images/safety-dei.jpg',
  },
  {
    title: 'Environmental Responsibility',
    body: 'At INSPIRE Environmental, we are deeply committed to environmental responsibility in everything we do. We recognize the importance of protecting and preserving our planet for future generations. We strive to minimize our ecological footprint by integrating sustainable practices into our operations. From reducing waste and conserving energy to promoting responsible resource management, we actively seek ways to minimize our impact on the environment.',
    image: '/images/safety-misc-1.jpg',
  },
  {
    title: 'How We Give Back',
    body: 'INSPIRE Environmental is dedicated to championing the Blue Economy and empowering individuals to explore marine industries and coastal communities. We proudly volunteer our time and expertise to community school events and STEM initiatives. Through engaging workshops and interactive activities, we help people of all ages develop a deeper understanding of, and lasting interest in marine issues and studies.',
    image: '/images/safety-giveback.jpg',
  },
]

export default function Safety() {
  return (
    <>
      <PageHero
        eyebrow="At INSPIRE Environmental, safety, environmental health, and individual well-being drive everything we do"
        title="Safety & Responsibility"
        image="/images/safety-presenting.jpg"
      >
        <Button to="/talk-to-an-expert">Talk to an expert</Button>
        <Button to="/services" variant="outline-light">
          See Our Services
        </Button>
      </PageHero>

      {/* Intro statement */}
      <section className="bg-white py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal>
            <p className="text-balance text-center text-xl font-bold leading-relaxed text-ink md:text-[1.65rem] md:leading-snug">
              No matter where we work in the world, our commitment to safety starts with our people and extends to our projects and
              clients. Our employees are our greatest asset and protecting them is our greatest responsibility. We provide in-depth
              training and develop rigorous programs to ensure that we can achieve a healthy work environment that is free from injury
              and complies with all applicable laws, requirements and standards, globally.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Safety by the numbers */}
      <section className="relative overflow-hidden bg-abyss py-24 md:py-32">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-80 w-[50rem] -translate-x-1/2 glow-mint" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8">
          <SplitText text="Safety by the numbers." className="display-2 text-center text-white" />
          <Stagger className="mt-16 grid gap-12 md:grid-cols-3" stagger={0.12}>
            {safetyStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <div className="text-center">
                  <p className="font-display text-6xl font-extrabold tracking-tight text-mint md:text-7xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mx-auto mt-5 max-w-xs leading-relaxed text-white/70">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Pillars */}
      <section className="bg-foam py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-24 px-5 md:gap-32 md:px-8">
          {pillars.map((pillar, i) => (
            <div
              key={pillar.title}
              className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div>
                <SplitText text={pillar.title} className="display-3 text-ink" />
                <Reveal delay={0.15}>
                  <p className="mt-6 leading-relaxed text-mist">{pillar.body}</p>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <ParallaxImage src={pillar.image} alt="" className="aspect-[4/3] rounded-3xl" strength={7} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <Testimonial />
      <CtaBanner />
    </>
  )
}
