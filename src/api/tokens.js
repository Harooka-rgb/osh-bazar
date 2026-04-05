import { STORAGE_KEYS } from './config'

export function getTokens() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.tokens)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setTokens(tokens) {
  if (!tokens) {
    localStorage.removeItem(STORAGE_KEYS.tokens)
    return
  }
  localStorage.setItem(STORAGE_KEYS.tokens, JSON.stringify(tokens))
}
