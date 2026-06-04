import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import './App.css'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Subsidiaries from './sections/Subsidiaries'
import Capabilities from './sections/Capabilities'
import Partners from './sections/Partners'
import WhyPentacone from './sections/WhyPentacone'
import Testimonials from './sections/Testimonials'
import News from './sections/News'
import Careers from './sections/Careers'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative">
      <Navigation />
      <Hero />
      <About />
      <Subsidiaries />
      <Capabilities />
      <Partners />
      <WhyPentacone />
      <Testimonials />
      <News />
      <Careers />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
