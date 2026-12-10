import Footer from '../components/layout/Footer.jsx'
import ToConfirm from '../components/ui/ToConfirm.jsx'

const bulletClass = 'flex gap-3'
const bulletDot = (
  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-300" />
)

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
            Last updated: <ToConfirm>[TO CONFIRM: publication date]</ToConfirm>
          </p>

          <div className="mt-14 space-y-14">
            <section>
              <h2 id="who-we-are" className="text-2xl font-semibold text-white">1. Who we are</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  CONTINUUM DIGITAL is a digital agency being established by its founders in Pune,
                  Maharashtra, India. We provide website development, business automation and digital
                  growth services.
                </p>
                <p>
                  We are currently preparing our business for formal registration.
                </p>
                <p>
                  For privacy-related questions, contact us at:
                  continuumdigital.team@gmail.com
                </p>
              </div>
            </section>

            <section>
              <h2 id="information-we-collect" className="text-2xl font-semibold text-white">
                2. Information we collect
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  When you send an enquiry through our contact form, we collect the details you enter:
                  your full name, your business name (optional), your email address, your phone number,
                  the service you need, your project budget (optional) and your project details.
                </p>
                <p>
                  If you contact us on WhatsApp, we receive the messages you choose to send, along with
                  the WhatsApp number you message from. WhatsApp handles those messages under its own
                  privacy policy.
                </p>
                <p>
                  This website does not include analytics or advertising trackers, and it does not
                  require you to create an account. Our hosting provider may keep standard server logs,
                  such as IP address and browser type, to operate the site.{' '}
                  <ToConfirm>
                    [TO CONFIRM: hosting provider, and how long its server logs are kept]
                  </ToConfirm>
                </p>
              </div>
            </section>

            <section>
              <h2 id="how-we-use-enquiry-information" className="text-2xl font-semibold text-white">
                3. How we use enquiry information
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>We use the information you provide to:</p>
                <ul className="space-y-3">
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>Respond to your enquiries.</span>
                  </li>
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>Discuss the services you are interested in.</span>
                  </li>
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>Prepare proposals and quotations when requested.</span>
                  </li>
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>Communicate about active projects.</span>
                  </li>
                </ul>
                <p>
                  We do not use contact-form enquiry information to send unsolicited marketing or
                  promotional messages.
                </p>
              </div>
            </section>

            <section>
              <h2 id="how-the-contact-form-works" className="text-2xl font-semibold text-white">
                4. How the contact form works
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  When you click Send Enquiry, your entries are sent to Formspree, a third-party form
                  service. Formspree delivers the enquiry to our email inbox,
                  continuumdigital.team@gmail.com. Formspree processes the submission on our behalf. Your
                  details are not stored on this website's own server.
                </p>
              </div>
            </section>

            <section>
              <h2 id="third-parties" className="text-2xl font-semibold text-white">
                5. Third parties that process your information
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <ul className="space-y-3">
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>
                      Formspree: receives and forwards form submissions.{' '}
                      <ToConfirm>
                        [TO CONFIRM: whether submissions are stored in the Formspree dashboard, and for
                        how long.]
                      </ToConfirm>
                    </span>
                  </li>
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>Google (Gmail): hosts our email inbox where enquiries are received.</span>
                  </li>
                  <li className={bulletClass}>
                    {bulletDot}
                    <span>
                      WhatsApp (operated by Meta): if you choose to message us through WhatsApp.
                    </span>
                  </li>
                </ul>
                <p>
                  We do not sell your personal information. We share it only with the services above,
                  which we use to run the contact form, email and messaging, and where the law requires
                  it.{' '}
                  <ToConfirm>
                    [TO CONFIRM: any other service providers that receive enquiry details, such as a CRM
                    or invoicing tool. If none, state that none are used.]
                  </ToConfirm>
                </p>
              </div>
            </section>

            <section>
              <h2 id="whatsapp-communication" className="text-2xl font-semibold text-white">
                6. WhatsApp communication
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  Our WhatsApp links open WhatsApp in a new tab with a suggested message. You can edit or
                  delete that message before sending. Once you send a message on WhatsApp, the
                  conversation is handled by WhatsApp and is subject to its privacy policy.
                </p>
              </div>
            </section>

            <section>
              <h2 id="retention" className="text-2xl font-semibold text-white">7. Retention</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  We aim to retain enquiry information for up to 12 months after the last communication
                  relating to the enquiry.
                </p>
                <p>
                  Information associated with an active project or legal obligation may need to be
                  retained for longer where necessary.
                </p>
                <p>
                  Emails and submissions held by third-party providers may follow their own retention
                  policies and settings.
                </p>
              </div>
            </section>

            <section>
              <h2 id="security" className="text-2xl font-semibold text-white">8. Security</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  Access to the business enquiry inbox is restricted to the two founders of CONTINUUM
                  DIGITAL.{' '}
                  <ToConfirm>
                    [TO CONFIRM: access to the Formspree dashboard is also restricted to the two founders]
                  </ToConfirm>
                </p>
                <p>
                  We take reasonable steps to protect enquiry information. However, no method of
                  electronic transmission or storage is completely secure.
                </p>
                <p>
                  Please avoid submitting sensitive personal information through our contact form.
                </p>
                <p>
                  The contact form is served over HTTPS.{' '}
                  <ToConfirm>[TO CONFIRM: the live site is served over HTTPS]</ToConfirm>
                </p>
              </div>
            </section>

            <section>
              <h2 id="your-choices" className="text-2xl font-semibold text-white">
                9. Your choices and requests
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  You may contact us at continuumdigital.team@gmail.com to request access to, correction
                  of, or deletion of personal information we hold about you.
                </p>
                <p>
                  We aim to acknowledge and respond to privacy-related requests within 30 days, subject
                  to applicable legal requirements.
                </p>
                <p>
                  Your rights may also depend on the data protection laws applicable to you.{' '}
                  <ToConfirm>
                    [TO CONFIRM: which data protection laws are referenced here, for example the Digital
                    Personal Data Protection Act, 2023, ideally after legal advice]
                  </ToConfirm>
                </p>
              </div>
            </section>

            <section>
              <h2 id="children" className="text-2xl font-semibold text-white">10. Children</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>
                  Our services are intended for businesses and adults. We do not knowingly collect
                  information from children. <ToConfirm>[TO CONFIRM: this statement.]</ToConfirm>
                </p>
              </div>
            </section>

            <section>
              <h2 id="changes" className="text-2xl font-semibold text-white">
                11. Changes to this policy
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>We may update this policy. The date at the top shows when it was last changed.</p>
              </div>
            </section>

            <section>
              <h2 id="contact-us" className="text-2xl font-semibold text-white">12. Contact us</h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-mist-400">
                <p>Email: continuumdigital.team@gmail.com</p>
                <p>
                  WhatsApp: +91 87678 67635 (the WhatsApp link on this site opens a chat with us)
                </p>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer homePath="/" />
    </div>
  )
}
