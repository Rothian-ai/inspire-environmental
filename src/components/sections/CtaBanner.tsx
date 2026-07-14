import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { SplitText } from '../ui/SplitText'
import { ParallaxImage } from '../ui/ParallaxImage'

type CtaBannerProps = {
  eyebrow?: string
  title?: string
  body?: string
}

/** Full-width cinematic call-to-action banner over ocean imagery. */
export function CtaBanner({
  eyebrow = 'Proven Science. Confident Decisions.',
  title = 'How can we support your next project?',
  body = 'Contact INSPIRE Environmental today for additional information about our services.',
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-abyss">
      <ParallaxImage src="/images/cta-banner.jpg" alt="" className="absolute inset-0" strength={10} />
      <div aria-hidden className="absolute inset-0 bg-abyss/80" />
      <div aria-hidden className="pointer-events-none absolute -top-24 right-0 h-80 w-[40rem] glow-mint" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-5 py-28 text-center md:px-8 md:py-36">
        <Reveal y={16}>
          <span className="eyebrow mb-6 inline-block text-mint-bright">{eyebrow}</span>
        </Reveal>
        <SplitText text={title} className="display-2 text-white" />
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg text-white/70">{body}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10">
            <Button to="/talk-to-an-expert">Talk to an expert</Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
