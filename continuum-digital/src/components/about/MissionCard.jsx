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
      className="surface-glass relative p-6 sm:p-8"
    >
      <span
        aria-hidden="true"
        className="absolute bottom-6 left-6 top-6 w-px bg-electric-400/50 sm:left-8 sm:top-8 sm:bottom-8"
      />
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 text-electric-300">
          <Compass size={22} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white sm:text-2xl">{heading}</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-mist-400">{text}</p>
        </div>
      </div>
    </motion.article>
  )
}
