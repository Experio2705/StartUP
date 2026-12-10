import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { motion as motionTokens } from '../design/tokens.js'

const HeroScene = lazy(() => import('../components/three/HeroScene.jsx'))

const GRID_LINE = 'rgba(147, 167, 255, 0.07)'
const GRID_MASK = 'radial-gradient(ellipse at 70% 50%, black 15%, transparent 70%)'
const GLOW = 'radial-gradient(closest-side, rgba(69, 104, 255, 0.22), rgba(69, 104, 255, 0.06) 60%, transparent)'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: motionTokens.durationSlow, ease: motionTokens.ease },
  },
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${GRID_LINE} 1px, transparent 1px), linear-gradient(90deg, ${GRID_LINE} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage: GRID_MASK,
          WebkitMaskImage: GRID_MASK,
        }}
      />
      <div
        className="absolute left-1/2 top-[68%] h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full lg:left-[72%] lg:top-1/2"
        style={{ background: GLOW }}
      />
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-dvh w-full items-center overflow-hidden bg-ink-950 pb-16 pt-28 lg:pt-24"
    >
      <HeroBackdrop />

      <div className="container-page grid w-full items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left"
        >
          <motion.p
            variants={item}
            className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300"
          >
            DIGITAL EXPERIENCES. BUILT FOR GROWTH.
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            We Build. We Automate.{' '}
            We <span className="text-electric-400">Grow.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-mist-400 sm:text-lg"
          >
            We help ambitious businesses build a stronger digital presence through high-performance
            websites, intelligent automation and digital growth strategies.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <motion.a href="#contact" whileTap={{ scale: 0.97 }} className="btn-primary group w-full sm:w-auto">
              Start a Project
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-500 ease-premium group-hover:translate-x-1"
              />
            </motion.a>
            <motion.a href="#services" whileTap={{ scale: 0.97 }} className="btn-ghost w-full sm:w-auto">
              Explore Services
            </motion.a>
          </motion.div>

          <motion.p variants={item} className="mt-10 text-sm text-mist-400">
            Web Development · Automation · Digital Growth
          </motion.p>
        </motion.div>

        <div className="relative h-[320px] w-full min-w-0 sm:h-[440px] lg:h-[620px]">
          <Suspense fallback={<div aria-hidden="true" className="h-full w-full" />}>
            <HeroScene />
          </Suspense>
        </div>
      </div>
    </section>
  )
}
