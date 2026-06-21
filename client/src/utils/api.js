import { getToken, logout } from './auth'

const BASE = '/api'

const buildHeaders = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {})
})

const handleResponse = async (res) => {
  if (res.status === 401) { logout(); return }
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'حدث خطأ')
  return data
}

export const api = {
  get: (url) =>
    fetch(`${BASE}${url}`, { headers: buildHeaders() })
      .then(handleResponse),

  post: (url, body) =>
    fetch(`${BASE}${url}`, {
      method: 'POST',
      headers: buildHeaders(),
      body: JSON.stringify(body)
    }).then(handleResponse),

  put: (url, body) =>
    fetch(`${BASE}${url}`, {
      method: 'PUT',
      headers: buildHeaders(),
      body: JSON.stringify(body)
    }).then(handleResponse),

  delete: (url) =>
    fetch(`${BASE}${url}`, {
      method: 'DELETE',
      headers: buildHeaders()
    }).then(handleResponse),
}