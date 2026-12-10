import { useEffect, useRef, useState } from 'react'
import { Check, Copy, Mail, MapPin, MessageCircle } from 'lucide-react'
import { contact, getMailtoLink, getWhatsappLink } from '../../config/contact.js'

const Item = ({ icon: Icon, label, children, href }) => {
  const content = (
    <>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 text-electric-300 transition-colors duration-300 ease-premium group-hover:border-electric-300/40">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-mist-400">{label}</p>
        <div className="mt-1 text-sm text-mist-50 transition-colors duration-300 ease-premium group-hover:text-electric-300">
          {children}
        </div>
      </div>
    </>
  )

  const className = `surface-glass flex items-center gap-4 p-5 transition-colors duration-300 ease-premium ${
    href ? 'group' : ''
  }`

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with CONTINUUM DIGITAL"
      className={className}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default function ContactInfo() {
  const [copyStatus, setCopyStatus] = useState('idle')
  const resetTimerRef = useRef(null)
  const emailLink = getMailtoLink()
  const whatsappLink = getWhatsappLink()

  useEffect(
    () => () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
    },
    [],
  )

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email)
      } else {
        const textarea = document.createElement('textarea')
        textarea.value = contact.email
        textarea.setAttribute('readonly', '')
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()

        try {
          if (!document.execCommand('copy')) throw new Error('Copy command failed')
        } finally {
          document.body.removeChild(textarea)
        }
      }

      setCopyStatus('copied')
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current)
      resetTimerRef.current = window.setTimeout(() => setCopyStatus('idle'), 2000)
    } catch {
      setCopyStatus('failed')
    }
  }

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
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={emailLink}
                className="transition-colors duration-300 ease-premium hover:text-electric-300"
              >
                {contact.email}
              </a>
              <button
                type="button"
                aria-label="Copy email address"
                onClick={copyEmail}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 px-3 py-1 text-xs text-mist-50 transition-colors duration-300 ease-premium hover:bg-white/5"
              >
                {copyStatus === 'copied' ? (
                  <Check size={12} aria-hidden="true" />
                ) : (
                  <Copy size={12} aria-hidden="true" />
                )}
                Copy
              </button>
              <span role="status" className="text-xs">
                {copyStatus === 'copied' && <span className="text-electric-300">Copied</span>}
                {copyStatus === 'failed' && (
                  <span className="text-signal-400">Copy failed, select the address manually</span>
                )}
              </span>
            </div>
          ) : (
            <span className="text-mist-600">Not set up yet</span>
          )}
        </Item>
        <Item icon={MapPin} label="Location">
          {contact.location}
        </Item>
        <Item icon={MessageCircle} label="WhatsApp" href={whatsappLink}>
          {whatsappLink ? (
            <>
              <span>Chat on WhatsApp</span>
              <span className="block text-xs text-mist-400">{contact.whatsappDisplay}</span>
            </>
          ) : (
            <span className="text-mist-600">Not set up yet</span>
          )}
        </Item>
      </div>
    </div>
  )
}
