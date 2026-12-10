import { motion, useReducedMotion } from 'framer-motion'

export default function AboutVisual() {
  const reduceMotion = useReducedMotion()

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 360"
      className="mx-auto h-auto w-full max-w-[320px] sm:max-w-[460px]"
      fill="none"
    >
      <defs>
        <radialGradient id="about-sphere" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#93A7FF" />
          <stop offset="100%" stopColor="#4568FF" />
        </radialGradient>
        <radialGradient id="about-ambient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4568FF" stopOpacity=".18" />
          <stop offset="100%" stopColor="#4568FF" stopOpacity="0" />
        </radialGradient>
        <filter id="about-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <filter id="about-node-glow" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <circle cx="240" cy="180" r="150" fill="url(#about-ambient)" />

      <motion.g
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '240px 180px' }}
      >
        <ellipse
          cx="240"
          cy="180"
          rx="150"
          ry="78"
          stroke="#93A7FF"
          strokeOpacity=".22"
          transform="rotate(18 240 180)"
        />
        <ellipse
          cx="240"
          cy="180"
          rx="132"
          ry="62"
          stroke="#93A7FF"
          strokeOpacity=".18"
          transform="rotate(-26 240 180)"
        />

        <g stroke="#93A7FF" strokeOpacity=".25">
          <path d="M240 180L112 116M240 180L349 91M240 180L374 228M240 180L126 258M349 91L374 228" />
        </g>
        <g fill="#93A7FF" fillOpacity=".7">
          <circle cx="112" cy="116" r="6" />
          <circle cx="349" cy="91" r="7" />
          <circle cx="374" cy="228" r="6" />
          <circle cx="126" cy="258" r="5" />
          <circle cx="92" cy="205" r="4" />
        </g>
        <circle cx="349" cy="91" r="15" fill="#FF8A3D" fillOpacity=".35" filter="url(#about-node-glow)" />
        <circle cx="349" cy="91" r="7" fill="#FF8A3D" />
      </motion.g>

      <circle cx="240" cy="180" r="72" fill="#4568FF" fillOpacity=".35" filter="url(#about-glow)" />
      <circle cx="240" cy="180" r="56" fill="url(#about-sphere)" />
      <circle cx="240" cy="180" r="56" stroke="#93A7FF" strokeOpacity=".35" />
    </svg>
  )
}
