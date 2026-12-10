import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react'
import { getMailtoLink, getWhatsappLink } from '../../config/contact.js'
import { submitEnquiry } from '../../services/enquiry.js'
import { validateEnquiry } from '../../utils/validateEnquiry.js'
import FormField from './FormField.jsx'

const INITIAL_VALUES = {
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  service: '',
  budget: '',
  projectDetails: '',
  company_website: '',
}

const FIELD_ORDER = ['fullName', 'email', 'phone', 'service', 'projectDetails']

const fieldClass = (hasError) =>
  `w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-mist-50 placeholder:text-mist-600 transition-colors duration-300 ease-premium focus:border-electric-400 focus:ring-1 focus:ring-electric-400/40 ${
    hasError ? 'border-signal-500' : 'border-white/10'
  }`

export default function EnquiryForm() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [generalErrors, setGeneralErrors] = useState([])
  const [status, setStatus] = useState('idle')
  const [hasSubmitted, setHasSubmitted] = useState(false)
  const fieldRefs = useRef({})
  const isSubmittingRef = useRef(false)
  const emailLink = getMailtoLink()
  const whatsappLink = getWhatsappLink()

  const updateField = (event) => {
    const { name, value } = event.target
    const nextValues = { ...values, [name]: value }
    setValues(nextValues)

    if (hasSubmitted) {
      const nextErrors = validateEnquiry(nextValues)
      setErrors((current) => ({ ...current, [name]: nextErrors[name] }))
    }
  }

  const focusFirstError = (fieldErrors) => {
    const firstInvalid = FIELD_ORDER.find((field) => fieldErrors[field])
    fieldRefs.current[firstInvalid]?.focus()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmittingRef.current) return

    isSubmittingRef.current = true
    setHasSubmitted(true)
    setGeneralErrors([])

    try {
      const clientErrors = validateEnquiry(values)
      setErrors(clientErrors)

      const firstInvalid = FIELD_ORDER.find((field) => clientErrors[field])
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus()
        setStatus('idle')
        return
      }

      setStatus('submitting')
      const result = await submitEnquiry(values)

      if (result.status === 'success') {
        setValues(INITIAL_VALUES)
        setErrors({})
        setStatus('success')
      } else if (result.status === 'validation_error') {
        setErrors(result.fieldErrors)
        setGeneralErrors(result.general ?? [])
        setStatus('validation_error')
        focusFirstError(result.fieldErrors)
      } else {
        setStatus(result.status)
      }
    } finally {
      isSubmittingRef.current = false
    }
  }

  const resetForm = () => {
    setValues(INITIAL_VALUES)
    setErrors({})
    setGeneralErrors([])
    setHasSubmitted(false)
    setStatus('idle')
  }

  const directLinks = (
    <div className="mt-6 flex flex-wrap gap-3">
      {emailLink && (
        <a href={emailLink} className="btn-ghost">
          <Mail size={16} aria-hidden="true" />
          Email us
        </a>
      )}
      {whatsappLink && (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          <MessageCircle size={16} aria-hidden="true" />
          WhatsApp
        </a>
      )}
    </div>
  )

  const resultPanel = (() => {
    if (status === 'success') {
      return (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="flex min-h-[420px] flex-col items-center justify-center text-center"
        >
          <CheckCircle2 size={40} className="text-electric-300" aria-hidden="true" />
          <h3 className="mt-5 text-2xl font-semibold text-white">
            Thanks, your enquiry has been received. We'll get back to you soon.
          </h3>
          <button type="button" onClick={resetForm} className="btn-primary mt-8">
            Send another enquiry
          </button>
        </motion.div>
      )
    }

    if (status === 'error' || status === 'spam') {
      return (
        <motion.div
          key="error"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="flex min-h-[420px] flex-col items-center justify-center text-center"
        >
          <AlertCircle size={40} className="text-signal-500" aria-hidden="true" />
          <h3 className="mt-5 text-xl font-semibold text-white">
            We couldn't send your enquiry. Your details are still here, so please try again or email us
            directly.
          </h3>
          {directLinks}
          <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6">
            Edit enquiry
          </button>
        </motion.div>
      )
    }

    if (status === 'not_configured') {
      return (
        <motion.div
          key="not-configured"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="flex min-h-[420px] flex-col items-center justify-center text-center"
        >
          <AlertCircle size={40} className="text-electric-300" aria-hidden="true" />
          <h3 className="mt-5 text-xl font-semibold text-white">
            Online enquiries aren't connected yet. Please contact us directly
          </h3>
          {directLinks}
          <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-6">
            Edit enquiry
          </button>
        </motion.div>
      )
    }

    return null
  })()

  const showForm = status === 'idle' || status === 'submitting' || status === 'validation_error'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="surface-glass p-6 sm:p-8"
    >
      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            {generalErrors.length > 0 && (
              <div role="alert" className="text-sm text-signal-400">
                {generalErrors.map((message) => (
                  <p key={message}>{message}</p>
                ))}
              </div>
            )}

            <FormField id="fullName" label="Full Name" required error={errors.fullName}>
              <input
                ref={(node) => {
                  fieldRefs.current.fullName = node
                }}
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={updateField}
                disabled={status === 'submitting'}
                placeholder="Your full name"
                className={fieldClass(Boolean(errors.fullName))}
              />
            </FormField>

            <FormField id="businessName" label="Business Name">
              <input
                type="text"
                value={values.businessName}
                onChange={updateField}
                disabled={status === 'submitting'}
                placeholder="Your business name"
                className={fieldClass(false)}
              />
            </FormField>

            <FormField id="email" label="Email Address" required error={errors.email}>
              <input
                ref={(node) => {
                  fieldRefs.current.email = node
                }}
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={updateField}
                disabled={status === 'submitting'}
                placeholder="you@example.com"
                className={fieldClass(Boolean(errors.email))}
              />
            </FormField>

            <FormField id="phone" label="Phone Number" required error={errors.phone}>
              <input
                ref={(node) => {
                  fieldRefs.current.phone = node
                }}
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={updateField}
                disabled={status === 'submitting'}
                placeholder="Your phone number"
                className={fieldClass(Boolean(errors.phone))}
              />
            </FormField>

            <FormField id="service" label="Service Required" required error={errors.service}>
              <select
                ref={(node) => {
                  fieldRefs.current.service = node
                }}
                value={values.service}
                onChange={updateField}
                disabled={status === 'submitting'}
                className={fieldClass(Boolean(errors.service))}
              >
                <option value="" disabled>Select a service</option>
                <option>Website Development</option>
                <option>Business Automation</option>
                <option>Social Media Management</option>
                <option>Other</option>
              </select>
            </FormField>

            <FormField id="budget" label="Project Budget" error={errors.budget}>
              <select
                value={values.budget}
                onChange={updateField}
                disabled={status === 'submitting'}
                className={fieldClass(Boolean(errors.budget))}
              >
                <option value="">Select a range (optional)</option>
                <option>Under ₹10,000</option>
                <option>₹10,000–₹25,000</option>
                <option>₹25,000–₹50,000</option>
                <option>₹50,000+</option>
                <option>Not decided</option>
              </select>
            </FormField>

            <FormField
              id="projectDetails"
              label="Project Details"
              required
              error={errors.projectDetails}
            >
              <textarea
                ref={(node) => {
                  fieldRefs.current.projectDetails = node
                }}
                rows={5}
                maxLength={2000}
                value={values.projectDetails}
                onChange={updateField}
                disabled={status === 'submitting'}
                placeholder="Tell us about your project"
                className={`${fieldClass(Boolean(errors.projectDetails))} resize-y`}
              />
            </FormField>
            <p aria-live="off" className="-mt-3 text-right text-xs text-mist-600">
              {values.projectDetails.length} / 2000
            </p>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="company_website">Company website</label>
              <input
                id="company_website"
                name="company_website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company_website}
                onChange={updateField}
                disabled={status === 'submitting'}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary w-full sm:w-auto"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                'Send Enquiry'
              )}
            </button>
            {status === 'idle' && (
              <p className="mt-3 text-xs leading-relaxed text-mist-400">
                Your details are used only to respond to your enquiry and to discuss the services you
                asked about. They are sent through Formspree to our team. Read our{' '}
                <a
                  href="/privacy.html"
                  className="text-electric-300 underline underline-offset-2 hover:text-electric-400"
                >
                  Privacy Policy
                </a>
                .
              </p>
            )}
          </motion.form>
        ) : (
          <motion.div
            key="result"
            role={
              status === 'success' || status === 'not_configured' ? 'status' : 'alert'
            }
            aria-live={
              status === 'success' || status === 'not_configured' ? 'polite' : 'assertive'
            }
          >
            {resultPanel}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
