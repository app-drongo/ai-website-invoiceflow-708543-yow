import { Hero, Features, Pricing, CallToAction, Contact } from '@/components/sections/home'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="cta">
        <CallToAction />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}