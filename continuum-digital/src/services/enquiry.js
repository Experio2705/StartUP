// The endpoint is public. Any backend that holds a secret must perform the sending.
export async function submitEnquiry(data) {
  if (data.company_website) return { status: 'success' }

  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT?.trim()
  if (!endpoint) return { status: 'not_configured' }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal,
    })

    return { status: response.ok ? 'success' : 'error' }
  } catch {
    return { status: 'error' }
  } finally {
    window.clearTimeout(timeout)
  }
}
