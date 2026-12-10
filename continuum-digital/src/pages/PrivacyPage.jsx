import Footer from '../components/layout/Footer.jsx'
import ToConfirm from '../components/ui/ToConfirm.jsx'

function Section({ id, title, children }) {
  return (
    <section>
      <h2 id={id} className="text-2xl font-semibold text-white">
        {title}
      </h2>
      <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">{children}</div>
    </section>
  )
}

function BulletList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-ink-950 text-mist-50">
      <header className="border-b border-white/10 bg-ink-950">
        <div className="container-page flex items-center justify-between py-6">
          <a href="/" aria-label="CONTINUUM DIGITAL, back to home">
            <img
              src="/brand/continuum-logo-footer.png"
              alt="CONTINUUM DIGITAL"
              width="640"
              height="350"
              className="h-12 w-auto"
            />
          </a>
          <a
            href="/"
            className="text-sm text-mist-400 transition-colors duration-300 ease-premium hover:text-white"
          >
            Back to home
          </a>
        </div>
      </header>

      <main className="container-page">
        <article className="mx-auto max-w-3xl py-16 sm:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-electric-300">Legal</p>
          <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Privacy Policy</h1>
          <p className="mt-6 text-base leading-relaxed text-mist-400">
            Last updated: <ToConfirm>[to be added on publication]</ToConfirm>
          </p>

          <div className="mt-14 space-y-14">
            <Section id="who-we-are" title="1. Who We Are">
              <p>
                CONTINUUM DIGITAL is a digital agency being established by its founders. We operate
                from Pune, Maharashtra, India, and provide website development, business automation
                and digital growth services.
              </p>
              <p>We are currently preparing our business for formal registration.</p>
              <p>
                For privacy-related questions, contact us at{' '}
                <a
                  href="mailto:continuumdigital.team@gmail.com"
                  className="text-electric-300 underline underline-offset-2 hover:text-electric-400"
                >
                  continuumdigital.team@gmail.com
                </a>
                .
              </p>
            </Section>

            <Section id="information-we-collect" title="2. Information We Collect">
              <p>
                <span className="font-medium text-mist-50">Contact form.</span> When you send an
                enquiry, we collect the details you enter: your full name, your business name
                (optional), your email address, your phone number, the service you need, your project
                budget (optional) and your project details.
              </p>
              <p>
                <span className="font-medium text-mist-50">WhatsApp.</span> If you contact us on
                WhatsApp, we receive the messages you send us and the WhatsApp number you message from.
              </p>
              <p>
                <span className="font-medium text-mist-50">Website.</span> This website does not
                currently include analytics or advertising trackers, and it does not require you to
                create an account. We do not ask for payment details or passwords through the website.
                Our hosting provider may keep standard server access logs, such as IP address and browser
                information, to operate and secure the website.
              </p>
            </Section>

            <Section id="how-we-use-information" title="3. How We Use Your Information">
              <p>We use the information you provide to:</p>
              <BulletList
                items={[
                  'respond to your enquiries;',
                  'discuss the services you are interested in;',
                  'prepare proposals and quotations when requested;',
                  'communicate about active projects and provide the services you request.',
                ]}
              />
              <p>
                We do not use contact-form enquiry information to send unsolicited marketing or
                promotional messages.
              </p>
            </Section>

            <Section
              id="contact-form-and-formspree"
              title="4. Contact Form and Formspree"
            >
              <p>
                When you submit the contact form, your entries are sent to Formspree, a third-party form
                service, at https://formspree.io/f/xoewjpeb. Formspree processes the submission and
                delivers it to our business email inbox, continuumdigital.team@gmail.com.
              </p>
              <p>
                Formspree stores form submissions in its dashboard. On Formspree's Free plan, the
                dashboard displays the last 30 days of submissions. Older submissions are not
                automatically deleted from Formspree and may become accessible if the plan is upgraded.
                Showing a submission in the dashboard is not the same as deleting it from Formspree's
                systems. Formspree's own policies also apply to the data it processes.
              </p>
            </Section>

            <Section id="whatsapp-communication" title="5. WhatsApp Communication">
              <p>
                WhatsApp links on this website open WhatsApp in a new tab with a suggested message. You
                can edit or delete that message before sending it. Messages you send us on WhatsApp are
                handled by WhatsApp, operated by Meta, and are subject to WhatsApp's privacy policy. We
                handle the enquiries you send us through WhatsApp under this policy.
              </p>
            </Section>

            <Section id="email-and-access" title="6. Email and Access to Enquiries">
              <p>
                Enquiries are received in our business email inbox, continuumdigital.team@gmail.com,
                which is hosted by Google (Gmail). Both founders of CONTINUUM DIGITAL have access to
                this inbox. Gmail is subject to Google's privacy policy.
              </p>
            </Section>

            <Section
              id="third-party-services"
              title="7. Third-Party Services and Data Sharing"
            >
              <p>We use the following third-party services to handle enquiries and messages:</p>
              <BulletList
                items={[
                  'Formspree, which processes contact form submissions (section 4).',
                  'Google (Gmail), which hosts our business email inbox (section 6).',
                  'WhatsApp, operated by Meta, which handles messages you choose to send us (section 5).',
                ]}
              />
              <p>
                The website will be served by a third-party hosting provider, which may process
                standard server access logs as described in section 2. Each provider processes
                information under its own terms and privacy policy.
              </p>
              <p>
                We do not sell personal information. We share it only with the services listed above
                to run the contact form, email and messaging, and where the law requires it.
              </p>
            </Section>

            <Section id="retention-and-deletion" title="8. Data Retention and Deletion">
              <p>
                We intend to keep enquiry information for up to 12 months after the last communication
                about the enquiry. After that, we intend to delete it, unless it is still needed for
                legitimate business purposes, such as an active project, or to meet a legal obligation.
              </p>
              <p>
                Copies held by third-party services, including Formspree submissions and Gmail messages,
                are also subject to those services' own settings and policies and may remain there beyond
                this period. Where we can, we aim to apply the same retention period to those copies.
              </p>
            </Section>

            <Section id="data-security" title="9. Data Security">
              <p>
                Both founders have access to the business enquiry inbox. We take reasonable steps to
                protect enquiry information. However, no method of electronic transmission or storage
                is completely secure.
              </p>
              <p>
                Please avoid submitting sensitive personal information through our contact form.
              </p>
            </Section>

            <Section id="your-rights" title="10. Your Privacy Rights and How to Contact Us">
              <p>
                You may contact us at{' '}
                <a
                  href="mailto:continuumdigital.team@gmail.com"
                  className="text-electric-300 underline underline-offset-2 hover:text-electric-400"
                >
                  continuumdigital.team@gmail.com
                </a>{' '}
                to request access to, correction of, or deletion of personal information we hold about
                you. We aim to acknowledge and respond to privacy-related requests within 30 days,
                subject to applicable legal requirements.
              </p>
              <p>
                We handle personal information in accordance with applicable data protection and privacy
                laws in India, including the Digital Personal Data Protection Act, 2023 and the Digital
                Personal Data Protection Rules, 2025, to the extent their provisions apply and are in
                force.
              </p>
            </Section>

            <Section id="children" title="11. Children's Privacy">
              <p>
                Our services are intended for businesses and adults. Our website is not directed
                towards children, and we do not knowingly seek to collect children's personal
                information.
              </p>
            </Section>

            <Section id="changes" title="12. Changes to This Privacy Policy">
              <p>
                We may update this policy from time to time. The date at the top of this page shows when
                it was last changed.
              </p>
            </Section>

            <Section id="contact-information" title="13. Contact Information">
              <p>CONTINUUM DIGITAL</p>
              <p>Pune, Maharashtra, India</p>
              <p>
                Email:{' '}
                <a
                  href="mailto:continuumdigital.team@gmail.com"
                  className="text-electric-300 underline underline-offset-2 hover:text-electric-400"
                >
                  continuumdigital.team@gmail.com
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href="https://wa.me/918767867635"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-electric-300 underline underline-offset-2 hover:text-electric-400"
                >
                  +91 87678 67635
                </a>
              </p>
            </Section>
          </div>
        </article>
      </main>

      <Footer homePath="/" />
    </div>
  )
}
