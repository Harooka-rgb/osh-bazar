import { API_BASE_URL } from './config'
import { getTokens, setTokens } from './tokens'

/**
 * HTTP-клиент с Authorization и одной попыткой refresh при 401.
 * При пустом VITE_API_URL не вызывайте напрямую — используйте моки в auth/user.
 */
export async function apiFetch(path, options = {}, _retried = false) {
  if (!API_BASE_URL) {
    throw new Error('VITE_API_URL не задан')
  }

  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  const headers = new Headers(options.headers || {})
  if (!headers.has('Content-Type') && options.body && typeof options.body === 'string') {
    headers.set('Content-Type', 'application/json')
  }

  const tokens = getTokens()
  if (tokens?.access) {
    headers.set('Authorization', `Bearer ${tokens.access}`)
  }

  let res = await fetch(url, { ...options, headers })

  if (res.status === 401 && tokens?.refresh && !_retried) {
    try {
      const { refresh } = await import('./auth.js')
      const next = await refresh(tokens.refresh)
      setTokens({ access: next.access, refresh: next.refresh })
      headers.set('Authorization', `Bearer ${next.access}`)
      res = await fetch(url, { ...options, headers })
    } catch {
      setTokens(null)
    }
  }

  return res
}

export { getTokens, setTokens }
