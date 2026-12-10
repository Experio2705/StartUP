import { motion, useReducedMotion } from 'framer-motion'

export default function AboutVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(69,104,255,0.22),transparent_58%)]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 440 320"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <motion.g
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '220px 160px' }}
        >
          <circle cx="220" cy="160" r="116" stroke="#93A7FF" strokeOpacity=".18" />
          <circle cx="220" cy="160" r="82" stroke="#93A7FF" strokeOpacity=".24" />
          <circle cx="220" cy="160" r="50" stroke="#93A7FF" strokeOpacity=".32" />
          <path d="M220 44V276M104 160H336" stroke="#93A7FF" strokeOpacity=".12" />
          <path d="M138 78L302 242M302 78L138 242" stroke="#93A7FF" strokeOpacity=".09" />
        </motion.g>

        <g stroke="#93A7FF" strokeOpacity=".28">
          <path d="M220 160L120 108M220 160L315 105M220 160L315 224M220 160L126 226" />
        </g>
        <g fill="#93A7FF">
          <circle cx="220" cy="160" r="8" fillOpacity=".95" />
          <circle cx="120" cy="108" r="5" fillOpacity=".7" />
          <circle cx="315" cy="105" r="5" fillOpacity=".7" />
          <circle cx="315" cy="224" r="5" fillOpacity=".7" />
          <circle cx="126" cy="226" r="5" fillOpacity=".7" />
        </g>
        <circle cx="315" cy="105" r="10" fill="#FF8A3D" fillOpacity=".85" />
        <circle cx="315" cy="105" r="18" stroke="#FF8A3D" strokeOpacity=".24" />
      </svg>
    </div>
  )
}
