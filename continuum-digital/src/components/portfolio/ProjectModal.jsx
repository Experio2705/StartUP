import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { motion as motionTokens } from '../../design/tokens.js'
import { mockups } from './mockups/index.js'

export default function ProjectModal({ project, onClose, returnFocusRef }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const Mockup = project ? mockups[project.visual] : null

  useEffect(() => {
    if (!project) return undefined

    const opener = returnFocusRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return

      // Keep focus inside the dialog: cycle between the first and last focusable element.
      const focusable = Array.from(
        dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (
        event.shiftKey &&
        (document.activeElement === first || !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault()
        last.focus()
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || !dialogRef.current.contains(document.activeElement))
      ) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      opener?.focus()
    }
  }, [project, onClose, returnFocusRef])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/90 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: motionTokens.ease }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-ink-950 shadow-2xl"
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Close project details"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-ink-950 text-mist-200 transition-colors hover:text-white"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div aria-hidden="true" className="h-[320px] overflow-hidden bg-ink-900 sm:h-[440px]">
              <Mockup size="modal" />
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">
                {project.category}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h2 id="project-modal-title" className="text-3xl font-semibold text-white">
                  {project.title}
                </h2>
                <span className="rounded-full border border-electric-300/30 px-3 py-1 text-xs text-electric-300">
                  Concept Project
                </span>
              </div>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-mist-400">
                {project.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-mist-400"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-mist-400">
                Concept project for demonstration. Not a client engagement.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
