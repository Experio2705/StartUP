import { Hammer, Search, Sprout } from 'lucide-react'
import AboutVisual from '../components/about/AboutVisual.jsx'
import ApproachCard from '../components/about/ApproachCard.jsx'
import MissionCard from '../components/about/MissionCard.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { about } from '../data/about.js'

const APPROACH_ICONS = { Search, Hammer, Sprout }

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[55fr_45fr] lg:gap-14">
          <SectionHeading
            eyebrow={about.intro.eyebrow}
            title={about.intro.heading}
            description={about.intro.description}
          />
          <AboutVisual />
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <MissionCard heading={about.mission.heading} text={about.mission.text} />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">
              {about.approach.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
              {about.approach.heading}
            </h2>
          </div>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-6 hidden h-px bg-gradient-to-r from-electric-500/30 to-signal-500/30 lg:block"
          />
          <div className="relative grid gap-6 lg:grid-cols-3">
            {about.approach.points.map((point, index) => (
              <ApproachCard
                key={point.number}
                {...point}
                icon={APPROACH_ICONS[point.icon]}
                delay={index * 0.08}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
