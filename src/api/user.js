import { API_BASE_URL } from './config'
import { apiFetch } from './client'
import { parsePayload } from './jwt'
import { getTokens } from './tokens'

/** Профиль из access-токена (демо) или GET /user/me при реальном API */
export async function getProfile() {
  if (!API_BASE_URL) {
    await new Promise((r) => setTimeout(r, 480))
    const tokens = getTokens()
    if (!tokens?.access) return null
    const p = parsePayload(tokens.access)
    if (!p || p.typ !== 'access') return null
    return {
      id: p.sub,
      email: p.email,
      name: p.name,
    }
  }

  const res = await apiFetch('/user/me', { method: 'GET' })
  if (res.status === 401) return null
  if (!res.ok) throw new Error('PROFILE_FAILED')
  return res.json()
}
