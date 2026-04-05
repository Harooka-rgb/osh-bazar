import { API_BASE_URL, STORAGE_KEYS } from './config'
import {
  createAccessToken,
  createRefreshToken,
  isTokenExpired,
  parsePayload,
} from './jwt'
import { setTokens as storeTokens } from './tokens'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

function getMockUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.mockUsers)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function saveMockUsers(db) {
  localStorage.setItem(STORAGE_KEYS.mockUsers, JSON.stringify(db))
}

function userFromPayload(p) {
  if (!p?.sub) return null
  return { id: p.sub, email: p.email, name: p.name }
}

async function mockRegister({ name, email, password }) {
  await delay(650)
  const db = getMockUsers()
  const key = email.toLowerCase().trim()
  if (db[key]) {
    const err = new Error('EMAIL_TAKEN')
    err.code = 'EMAIL_TAKEN'
    throw err
  }
  const id = `u_${Math.random().toString(36).slice(2, 12)}`
  db[key] = { id, name: name.trim(), email: key, password }
  saveMockUsers(db)
  const user = { id, name: name.trim(), email: key }
  const access = createAccessToken(user, 900)
  const refresh = createRefreshToken(user)
  storeTokens({ access, refresh })
  return { user, access, refresh }
}

async function mockLogin({ email, password }) {
  await delay(550)
  const key = email.toLowerCase().trim()
  const db = getMockUsers()
  const row = db[key]
  if (!row || row.password !== password) {
    const err = new Error('INVALID_CREDENTIALS')
    err.code = 'INVALID_CREDENTIALS'
    throw err
  }
  const user = { id: row.id, name: row.name, email: row.email }
  const access = createAccessToken(user, 900)
  const refresh = createRefreshToken(user)
  storeTokens({ access, refresh })
  return { user, access, refresh }
}

async function mockRefresh(refreshToken) {
  await delay(400)
  const p = parsePayload(refreshToken)
  if (!p || p.typ !== 'refresh' || isTokenExpired(refreshToken)) {
    const err = new Error('REFRESH_INVALID')
    err.code = 'REFRESH_INVALID'
    throw err
  }
  const user = userFromPayload(p)
  const access = createAccessToken(user, 900)
  const refresh = createRefreshToken(user)
  storeTokens({ access, refresh })
  return { access, refresh }
}

/** Регистрация: в проде — POST /auth/register */
export async function register(body) {
  if (!API_BASE_URL) return mockRegister(body)

  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'REGISTER_FAILED')
  storeTokens({ access: data.access, refresh: data.refresh })
  return data
}

/** Вход: в проде — POST /auth/login */
export async function login(body) {
  if (!API_BASE_URL) return mockLogin(body)

  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'LOGIN_FAILED')
  storeTokens({ access: data.access, refresh: data.refresh })
  return data
}

/** Обновление пары токенов: в проде — POST /auth/refresh */
export async function refresh(refreshToken) {
  if (!API_BASE_URL) return mockRefresh(refreshToken)

  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh: refreshToken }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'REFRESH_FAILED')
  storeTokens({ access: data.access, refresh: data.refresh })
  return { access: data.access, refresh: data.refresh }
}

export function logout() {
  storeTokens(null)
}
