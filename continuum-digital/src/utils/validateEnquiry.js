function trimValue(value) {
  return typeof value === 'string' ? value.trim() : ''
}

export function validateEnquiry(values) {
  const errors = {}
  const fullName = trimValue(values.fullName)
  const email = trimValue(values.email)
  const phone = trimValue(values.phone)
  const service = trimValue(values.service)
  const details = trimValue(values.projectDetails)

  if (!fullName || fullName.length < 2 || fullName.length > 80) {
    errors.fullName = 'Please enter your full name.'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!phone) {
    errors.phone = 'Please enter your phone number.'
  } else {
    const normalizedPhone = phone.replace(/[\s\-()]/g, '').replace(/^\+/, '')
    if (!/^\d{7,15}$/.test(normalizedPhone)) {
      errors.phone = 'Please enter a valid phone number.'
    }
  }

  if (!service) {
    errors.service = 'Please choose a service.'
  }

  if (!details) {
    errors.projectDetails = 'Please describe your project.'
  } else if (details.length < 20) {
    errors.projectDetails = 'Please add a few more details (at least 20 characters).'
  } else if (details.length > 2000) {
    errors.projectDetails = 'Please add a few more details (at least 20 characters).'
  }

  return errors
}
