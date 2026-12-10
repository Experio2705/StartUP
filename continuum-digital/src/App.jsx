import { MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Hero from './sections/Hero.jsx'
import Services from './sections/Services.jsx'
import Why from './sections/Why.jsx'
import Process from './sections/Process.jsx'
import Work from './sections/Work.jsx'
import About from './sections/About.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-electric-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Services />
        <Why />
        <Process />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
