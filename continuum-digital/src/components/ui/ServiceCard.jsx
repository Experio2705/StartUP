import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { motion as motionTokens } from '../../design/tokens.js'

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  items,
  delay = 0,
  className = '',
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: motionTokens.ease }}
      className={`surface-glass group flex h-full flex-col p-6 transition-colors duration-300 hover:border-electric-300/40 ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-electric-300">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-mist-400">{description}</p>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-mist-400">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-electric-300" />
            {item}
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium text-electric-300 transition-colors duration-300 hover:text-electric-400"
      >
        Learn More
        <ArrowRight size={16} aria-hidden="true" />
      </a>
    </motion.article>
  )
}
