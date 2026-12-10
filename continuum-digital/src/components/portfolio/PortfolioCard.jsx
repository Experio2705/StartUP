import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { motion as motionTokens } from '../../design/tokens.js'
import { mockups } from './mockups/index.js'

export default function PortfolioCard({ project, onOpen, delay = 0 }) {
  const Mockup = mockups[project.visual]

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: motionTokens.ease }}
      className="surface-glass group flex h-full flex-col overflow-hidden transition-colors duration-300 hover:border-electric-300/40"
    >
      <button
        type="button"
        aria-label={`Open ${project.title} concept`}
        onClick={(event) => onOpen(project, event.currentTarget)}
        className="h-64 w-full overflow-hidden bg-ink-900 text-left sm:h-72"
      >
        <div className="h-full w-full transition-transform duration-700 ease-premium group-hover:scale-[1.04]">
          <Mockup size="card" />
        </div>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">
          {project.category}
        </p>
        <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-mist-400">{project.description}</p>
        <div className="mt-6 flex items-center justify-between gap-3">
          <span className="rounded-full border border-electric-300/30 px-3 py-1 text-xs text-electric-300">
            Concept Project
          </span>
          <button
            type="button"
            onClick={(event) => onOpen(project, event.currentTarget)}
            className="inline-flex items-center gap-2 text-sm font-medium text-electric-300 transition-colors hover:text-electric-400"
          >
            View Concept
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
