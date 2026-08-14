// Thin API client for the FastAPI research backend.
// All backend calls live here so components never talk to fetch() directly.

const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function request(path, options = {}) {
  let res
  try {
    res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch (networkErr) {
    throw new ApiError(
      'Can’t reach the research server. Make sure the FastAPI backend is running at ' + API_URL,
      0
    )
  }

  if (!res.ok) {
    let detail = res.statusText || 'Something went wrong.'
    try {
      const body = await res.json()
      if (body?.detail) detail = body.detail
    } catch {
      // response wasn't JSON — keep the default detail
    }
    throw new ApiError(detail, res.status)
  }

  try {
    return await res.json()
  } catch {
    throw new ApiError('The server returned an unreadable response.', res.status)
  }
}

export function checkHealth() {
  return request('/health')
}

export function startResearch(topic) {
  return request('/research', {
    method: 'POST',
    body: JSON.stringify({ topic }),
  })
}

export function getResearchJob(jobId) {
  return request(`/research/${jobId}`)
}

export function getResearchHistory() {
  return request('/research')
}

export { API_URL }
