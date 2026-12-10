import { Globe, TrendingUp, Workflow } from 'lucide-react'
import ServiceCard from '../components/ui/ServiceCard.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const SERVICES = [
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'Fast, responsive websites that present your business clearly and convert visitors into enquiries.',
    items: ['Business Websites', 'Landing Pages', 'E-commerce Websites', 'Website Maintenance'],
  },
  {
    icon: Workflow,
    title: 'Business Automation',
    description:
      'Practical automation that handles repetitive tasks so your team can focus on customers.',
    items: [
      'WhatsApp Automation',
      'Customer Enquiry Management',
      'Order Management',
      'Automated Follow-ups',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Digital Growth',
    description:
      "Consistent content and strategy that build your brand's presence across digital channels.",
    items: [
      'Social Media Management',
      'Content Creation',
      'Social Media Strategy',
      'Digital Brand Presence',
    ],
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="Everything You Need to Grow Digitally."
          description="From your first website to intelligent business automation, we help turn your digital ideas into practical business results."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              delay={index * 0.08}
              className={
                index === 2
                  ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:col-span-1 lg:w-auto'
                  : ''
              }
            />
          ))}
        </div>
      </div>
    </section>
  )
}
