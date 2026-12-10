import { Code, Headphones, Layers, Target } from 'lucide-react'
import FeatureCard from '../components/ui/FeatureCard.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const FEATURES = [
  {
    icon: Target,
    title: 'Built Around Your Business',
    description: 'We understand your business goals first and create solutions that fit your actual needs.',
  },
  {
    icon: Code,
    title: 'Modern Technology',
    description:
      'We use modern tools and reliable technologies to build fast, responsive and maintainable digital experiences.',
  },
  {
    icon: Layers,
    title: 'One Connected Partner',
    description:
      'From websites to automation and digital growth, get multiple digital services from one team.',
  },
  {
    icon: Headphones,
    title: 'Long-Term Support',
    description:
      "We don't disappear after launch. We can help maintain, improve and support your digital presence as your business grows.",
  },
]

export default function Why() {
  return (
    <section id="why" className="bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Why Continuum"
          title="Why Businesses Choose Continuum."
          description="We combine thoughtful design, practical technology and a business-first approach to create digital solutions that make a difference."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} delay={index * 0.08} />
          ))}
        </div>
      </div>
    </section>
  )
}
