import { Component, Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import OrbitalObject from './OrbitalObject.jsx'
import { useWebGLSupport } from '../../hooks/useWebGLSupport.js'

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

const FALLBACK_RINGS = [
  { inset: '6%', tilt: 'rotateX(68deg)', duration: 26, border: 'rgba(213, 219, 232, 0.45)' },
  { inset: '0%', tilt: 'rotateX(62deg) rotateY(30deg)', duration: 36, border: 'rgba(69, 104, 255, 0.7)' },
]

function OrbitalFallback({ reduced }) {
  return (
    <div className="relative mx-auto h-full w-full max-w-[420px]" style={{ perspective: '900px' }}>
      <div
        className="absolute rounded-full"
        style={{
          inset: '22%',
          background: 'radial-gradient(circle at 35% 30%, #93A7FF, #4568FF 45%, #0B1020 85%)',
          boxShadow: '0 0 80px -10px rgba(69, 104, 255, 0.6)',
        }}
      />
      {FALLBACK_RINGS.map((ring) => (
        <div
          key={ring.tilt}
          className="absolute inset-0"
          style={{ transform: ring.tilt, transformStyle: 'preserve-3d' }}
        >
          <motion.div
            className="absolute rounded-full border"
            style={{ inset: ring.inset, borderColor: ring.border }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
          />
        </div>
      ))}
      <div className="shadow-glow-signal absolute right-[18%] top-[22%] h-3 w-3 rounded-full bg-signal-500" />
    </div>
  )
}

export default function HeroScene() {
  const containerRef = useRef(null)
  const reduced = Boolean(useReducedMotion())
  const hasWebGL = useWebGLSupport()
  const inView = useInView(containerRef, { margin: '120px' })

  const fallback = <OrbitalFallback reduced={reduced} />
  const frameloop = !inView ? 'never' : reduced ? 'demand' : 'always'

  return (
    <div ref={containerRef} aria-hidden="true" className="relative h-full w-full min-w-0">
      {hasWebGL ? (
        <SceneErrorBoundary fallback={fallback}>
          <Canvas
            camera={{ position: [0, 0, 6], fov: 40 }}
            dpr={[1, 1.75]}
            frameloop={frameloop}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          >
            <Suspense fallback={null}>
              <OrbitalObject reduced={reduced} />
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  )
}
