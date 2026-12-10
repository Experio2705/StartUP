import { motion } from 'framer-motion'
import { motion as motionTokens } from '../../design/tokens.js'

export default function ApproachCard({ number, title, description, icon: Icon, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: motionTokens.ease }}
      className="surface-glass group relative p-6 transition-colors duration-300 hover:border-electric-300/40 hover:shadow-glow-electric"
    >
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">{number}</p>
      <div className="mt-5 flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-electric-300">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist-400">{description}</p>
    </motion.article>
  )
}
