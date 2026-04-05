/** Упрощённые JWT-подобные токены для демо (подменяются реальным бэкендом). */

function b64urlEncode(obj) {
  const json = JSON.stringify(obj)
  const b64 = btoa(unescape(encodeURIComponent(json)))
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function b64urlDecode(segment) {
  const pad = segment.length % 4 === 0 ? '' : '='.repeat(4 - (segment.length % 4))
  const b64 = segment.replace(/-/g, '+').replace(/_/g, '/') + pad
  const json = decodeURIComponent(escape(atob(b64)))
  return JSON.parse(json)
}

export function createAccessToken(user, expSec = 3600) {
  const payload = {
    typ: 'access',
    sub: user.id,
    email: user.email,
    name: user.name,
    exp: Math.floor(Date.now() / 1000) + expSec,
  }
  return `${b64urlEncode({ alg: 'none', typ: 'JWT' })}.${b64urlEncode(payload)}.mock`
}

export function createRefreshToken(user, expSec = 60 * 60 * 24 * 14) {
  const payload = {
    typ: 'refresh',
    sub: user.id,
    email: user.email,
    name: user.name,
    exp: Math.floor(Date.now() / 1000) + expSec,
  }
  return `${b64urlEncode({ alg: 'none', typ: 'JWT' })}.${b64urlEncode(payload)}.mock`
}

export function parsePayload(token) {
  try {
    const parts = token.split('.')
    if (parts.length < 2) return null
    return b64urlDecode(parts[1])
  } catch {
    return null
  }
}

export function isTokenExpired(token) {
  const p = parsePayload(token)
  if (!p?.exp) return true
  return Date.now() / 1000 > p.exp - 5
}
