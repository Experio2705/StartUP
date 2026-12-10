// The endpoint is public. Formspree handles delivery to the business email configured in its dashboard.
export async function submitEnquiry(values) {
  if (values.company_website) return { status: 'spam' }

  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
  if (!endpoint) return { status: 'not_configured' }

  const formData = new FormData()
  const fields = [
    'fullName',
    'businessName',
    'email',
    'phone',
    'service',
    'budget',
    'projectDetails',
  ]
  fields.forEach((field) => formData.append(field, values[field] ?? ''))
  formData.append('_replyto', values.email)
  formData.append('_subject', `New website enquiry from ${values.fullName}`)

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })

    let body
    try {
      body = await response.json()
    } catch {
      return { status: 'error' }
    }

    if (response.ok && body?.ok === true) {
      return { status: 'success' }
    }

    if ((response.status === 400 || response.status === 422) && Array.isArray(body?.errors)) {
      const fieldErrors = {}
      const general = []
      const supportedFields = new Set([
        'fullName',
        'email',
        'phone',
        'service',
        'projectDetails',
        'budget',
      ])

      body.errors.forEach(({ field, message }) => {
        if (supportedFields.has(field)) {
          fieldErrors[field] = message
        } else {
          general.push(message)
        }
      })

      return {
        status: 'validation_error',
        fieldErrors,
        general,
      }
    }

    return { status: 'error' }
  } catch {
    return { status: 'error' }
  } finally {
    window.clearTimeout(timeout)
  }
}
