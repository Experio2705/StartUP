import ProcessStep from '../components/ui/ProcessStep.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'We understand your business, audience, goals and requirements.',
  },
  {
    number: '02',
    title: 'Plan & Design',
    description: 'We define the right solution and create a clear design and development plan.',
  },
  {
    number: '03',
    title: 'Build & Launch',
    description:
      'We develop, test and launch your solution with attention to quality and performance.',
  },
  {
    number: '04',
    title: 'Support & Grow',
    description:
      'We provide ongoing support and help improve your digital presence over time.',
  },
]

export default function Process() {
  return (
    <section id="process" className="bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Our Process"
          title="Simple Process. Meaningful Results."
          description="A clear and collaborative approach that takes your idea from discussion to delivery."
          align="center"
        />

        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-5 top-5 w-px bg-gradient-to-b from-electric-500/30 to-signal-500/30 lg:left-[12.5%] lg:right-[12.5%] lg:top-5 lg:h-px lg:w-auto lg:bg-gradient-to-r"
          />

          <div className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, index) => (
              <ProcessStep key={step.number} {...step} delay={index * 0.08} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
