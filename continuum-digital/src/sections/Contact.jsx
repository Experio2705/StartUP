import { motion } from 'framer-motion'
import ContactInfo from '../components/contact/ContactInfo.jsx'
import EnquiryForm from '../components/forms/EnquiryForm.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-ink-950 py-24 sm:py-32">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="Let's Talk"
            title="Have a Project in Mind?"
            description="Whether you need a new website, business automation or help growing your digital presence, let's discuss how we can help."
            align="center"
          />
        </motion.div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <ContactInfo />
          </motion.div>
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
