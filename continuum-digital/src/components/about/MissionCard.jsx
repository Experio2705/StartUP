import { Compass } from 'lucide-react'
import { motion } from 'framer-motion'
import { motion as motionTokens } from '../../design/tokens.js'

export default function MissionCard({ heading, text }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: motionTokens.ease }}
      className="surface-glass h-full p-6 sm:p-8"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-electric-300">
        <Compass size={22} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-2xl font-semibold text-white">{heading}</h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist-400">{text}</p>
    </motion.article>
  )
}
