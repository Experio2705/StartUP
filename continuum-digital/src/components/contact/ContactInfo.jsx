import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { contact, getMailtoLink, getWhatsappLink } from '../../config/contact.js'

const Item = ({ icon: Icon, label, children }) => (
  <div className="surface-glass flex items-center gap-4 p-5">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-electric-300">
      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
    </div>
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-mist-400">{label}</p>
      <div className="mt-1 text-sm text-mist-50">{children}</div>
    </div>
  </div>
)

export default function ContactInfo() {
  const emailLink = getMailtoLink()
  const whatsappLink = getWhatsappLink()

  return (
    <div>
      <h2 className="text-2xl font-semibold text-white sm:text-3xl">
        Let's Build Something Together.
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-mist-400">
        Tell us a little about your business and what you're looking to achieve. We'll get back to
        you to discuss the next steps.
      </p>

      <div className="mt-8 space-y-4">
        <Item icon={Mail} label="Email">
          {emailLink ? (
            <a
              href={emailLink}
              className="transition-colors duration-300 ease-premium hover:text-electric-300"
            >
              {contact.email}
            </a>
          ) : (
            <span className="text-mist-600">Not set up yet</span>
          )}
        </Item>
        <Item icon={MapPin} label="Location">
          {contact.location}
        </Item>
        <Item icon={MessageCircle} label="WhatsApp">
          {whatsappLink ? (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-300 ease-premium hover:text-electric-300"
            >
              Chat on WhatsApp
            </a>
          ) : (
            <span className="text-mist-600">Not set up yet</span>
          )}
        </Item>
      </div>
    </div>
  )
}
