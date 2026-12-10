import { motion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { contact, getMailtoLink, getWhatsappLink } from '../../config/contact.js'
import { site } from '../../config/site.js'

const CURRENT_YEAR = new Date().getFullYear()

const columnMotion = (delay) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45, delay },
})

export default function Footer({ homePath = '' }) {
  const emailLink = getMailtoLink()
  const whatsappLink = getWhatsappLink()

  return (
    <footer className="border-t border-white/10 bg-ink-950">
      <div className="container-page">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div {...columnMotion(0)}>
            <img
              src="/brand/continuum-logo-footer.png"
              alt="CONTINUUM DIGITAL"
              width="640"
              height="350"
              loading="lazy"
              className="h-auto w-48 sm:w-56"
            />
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.2em] text-electric-300">
              {site.tagline}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-mist-400">
              {site.description}
            </p>
          </motion.div>

          <motion.div {...columnMotion(0.08)}>
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {site.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`${homePath}${link.href}`}
                    className="text-sm text-mist-400 transition-colors duration-300 ease-premium hover:text-electric-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...columnMotion(0.16)}>
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-5 space-y-3">
              {site.serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={`${homePath}${link.href}`}
                    className="text-sm text-mist-400 transition-colors duration-300 ease-premium hover:text-electric-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...columnMotion(0.24)}>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 text-electric-300" aria-hidden="true" />
                <div>
                  <p className="text-xs text-mist-400">Email</p>
                  {emailLink ? (
                    <a
                      href={emailLink}
                      className="mt-1 block text-sm text-mist-50 transition-colors duration-300 ease-premium hover:text-electric-300"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-mist-400">Not set up yet</p>
                  )}
                </div>
              </div>
              {whatsappLink ? (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp with CONTINUUM DIGITAL"
                  className="group flex items-start gap-3"
                >
                  <MessageCircle
                    size={18}
                    className="mt-0.5 text-electric-300 transition-colors duration-300 ease-premium group-hover:text-electric-300"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-mist-400">WhatsApp</p>
                    <p className="mt-1 text-sm text-mist-50 transition-colors duration-300 ease-premium group-hover:text-electric-300">
                      Chat on WhatsApp
                    </p>
                    <p className="mt-1 text-xs text-mist-400">{contact.whatsappDisplay}</p>
                  </div>
                </a>
              ) : (
                <div className="flex items-start gap-3">
                  <MessageCircle size={18} className="mt-0.5 text-electric-300" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-mist-400">WhatsApp</p>
                    <p className="mt-1 text-sm text-mist-400">Not set up yet</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-mist-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} CONTINUUM DIGITAL. All rights reserved.</p>
          <a
            href="/privacy"
            className="transition-colors duration-300 ease-premium hover:text-electric-300"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
