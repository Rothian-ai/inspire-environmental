import { Button } from '../components/ui/Button'
import { Reveal } from '../components/ui/Reveal'

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-abyss">
      <img src="/images/hero-ocean.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" aria-hidden />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/60 to-abyss/30" />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <Reveal>
          <p className="font-display text-8xl font-extrabold tracking-tight text-mint md:text-9xl">404</p>
          <h1 className="mt-4 text-3xl font-black text-white md:text-4xl">Lost at sea</h1>
          <p className="mx-auto mt-6 max-w-md text-white/70">
            The page you're looking for has drifted away. Let's navigate you back to familiar waters.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button to="/">Back to Home</Button>
            <Button to="/talk-to-an-expert" variant="outline-light">
              Talk to an expert
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
