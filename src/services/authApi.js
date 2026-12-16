const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '')
const validationRequests = new Map()

async function request(path, options = {}) {
  let response
  try {
    response = await fetch(`${apiBaseUrl}${path}`, {
      ...options,
      headers: { Accept: 'application/json', ...options.headers },
    })
  } catch {
    throw new Error('Unable to reach the server. Check your connection and try again.')
  }

  const body = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(body.detail || 'The request could not be completed.')
    error.status = response.status
    throw error
  }
  return body
}

export function loginRequest({ emailOrPhone, password }) {
  return request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email_or_phone: emailOrPhone, password }),
  })
}

export function validateRequest(token) {
  const existingRequest = validationRequests.get(token)
  if (existingRequest) return existingRequest

  const validationRequest = request('/auth/validate', {
    headers: { Authorization: `Bearer ${token}` },
  }).finally(() => {
    if (validationRequests.get(token) === validationRequest) {
      validationRequests.delete(token)
    }
  })

  validationRequests.set(token, validationRequest)
  return validationRequest
}