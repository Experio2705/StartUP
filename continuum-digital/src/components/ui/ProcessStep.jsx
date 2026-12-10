import { motion } from 'framer-motion'
import { motion as motionTokens } from '../../design/tokens.js'

export default function ProcessStep({ number, title, description, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: motionTokens.ease }}
      className="relative flex gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
    >
      <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-electric-300/40 bg-ink-950">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-electric-300 shadow-glow-electric"
        />
      </div>
      <div className="pt-1 lg:pt-6">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">{number}</p>
        <h3 className="mt-3 text-lg font-semibold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist-400">{description}</p>
      </div>
    </motion.article>
  )
}
