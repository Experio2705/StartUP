// Fill in the email and WhatsApp number here. Do not invent or add placeholder contact details.
export const contact = {
  email: 'continuumdigital.team@gmail.com',
  whatsappNumber: '918767867635',
  whatsappDisplay: '+91 87678 67635',
  whatsappMessage:
    "Hello CONTINUUM DIGITAL! I'm interested in your services and would like to discuss a project.",
  location: 'Pune, Maharashtra, India',
}

export function getMailtoLink(email = contact.email) {
  return email ? `mailto:${email}` : null
}

export function getWhatsappLink(
  whatsappNumber = contact.whatsappNumber,
  message = contact.whatsappMessage,
) {
  if (!whatsappNumber) return null
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
