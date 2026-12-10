import { useCallback, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PortfolioCard from '../components/portfolio/PortfolioCard.jsx'
import ProjectModal from '../components/portfolio/ProjectModal.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { projects } from '../data/projects.js'

const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Web Development', value: 'web' },
  { label: 'Automation', value: 'automation' },
]

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const openerRef = useRef(null)

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.filter === activeFilter),
    [activeFilter],
  )

  const openProject = useCallback((project, opener) => {
    openerRef.current = opener
    setSelectedProject(project)
  }, [])

  const closeProject = useCallback(() => setSelectedProject(null), [])

  return (
    <section id="work" className="scroll-mt-20 bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Work"
          title="Ideas Into Digital Experiences."
          description="Explore concept projects that demonstrate how we approach websites, business automation and digital experiences."
          align="center"
        />

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {FILTERS.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={activeFilter === filter.value ? 'btn-primary' : 'btn-ghost'}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onOpen={openProject}
                delay={index * 0.08}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <p className="mt-14 text-center text-sm text-mist-400">No projects match this filter.</p>
        )}

        <ProjectModal
          project={selectedProject}
          onClose={closeProject}
          returnFocusRef={openerRef}
        />
      </div>
    </section>
  )
}
