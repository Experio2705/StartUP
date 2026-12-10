import { motion } from 'framer-motion'
import { motion as motionTokens } from '../../design/tokens.js'

export default function FeatureCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: motionTokens.ease }}
      className="surface-glass group p-6 transition-colors duration-300 hover:border-electric-300/40"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-electric-300">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist-400">{description}</p>
    </motion.article>
  )
}
