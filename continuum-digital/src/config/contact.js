// Fill in the email and WhatsApp number here. Do not invent or add placeholder contact details.
export const contact = {
  email: 'continuumdigital.team@gmail.com',
  whatsappNumber: '',
  location: 'Pune, Maharashtra, India',
}

export function getMailtoLink(email = contact.email) {
  return email ? `mailto:${email}` : null
}

export function getWhatsappLink(whatsappNumber = contact.whatsappNumber) {
  return whatsappNumber ? `https://wa.me/${whatsappNumber}` : null
}
