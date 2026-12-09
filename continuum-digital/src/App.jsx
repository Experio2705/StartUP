import { MotionConfig } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Hero from './sections/Hero.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
      </main>
    </MotionConfig>
  )
}
