import Hero from '@/components/sections/home/Hero'
import Features from '@/components/sections/home/Features'
import Testimonials from '@/components/sections/home/Testimonials'
import Stats from '@/components/sections/home/Stats'
import Pricing from '@/components/sections/home/Pricing'
import Cta from '@/components/sections/home/Cta'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="stats">
        <Stats />
      </section>
      <section id="pricing">
        <Pricing />
      </section>
      <section id="cta">
        <Cta />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}