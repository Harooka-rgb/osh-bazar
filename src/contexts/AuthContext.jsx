/* eslint-disable react-refresh/only-export-components -- хук рядом с провайдером */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'
import { getTokens } from '../api/tokens'
import { isTokenExpired, parsePayload } from '../api/jwt'
import { getProfile } from '../api/user'

const AuthContext = createContext(null)

function userFromAccessToken(token) {
  const p = parsePayload(token)
  if (!p || p.typ !== 'access') return null
  return { id: p.sub, email: p.email, name: p.name }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [bootstrapping, setBootstrapping] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function bootstrap() {
      const tokens = getTokens()
      if (!tokens?.access && !tokens?.refresh) {
        if (!cancelled) {
          setUser(null)
          setBootstrapping(false)
        }
        return
      }

      if (tokens.access && !isTokenExpired(tokens.access)) {
        const u = userFromAccessToken(tokens.access)
        if (!cancelled) {
          setUser(u)
          try {
            const profile = await getProfile()
            if (!cancelled && profile) setUser(profile)
          } catch {
            /* оставляем из токена */
          }
          setBootstrapping(false)
        }
        return
      }

      if (tokens.refresh) {
        try {
          await authApi.refresh(tokens.refresh)
          const next = getTokens()
          const u = userFromAccessToken(next?.access)
          if (!cancelled) {
            setUser(u)
            try {
              const profile = await getProfile()
              if (!cancelled && profile) setUser(profile)
            } catch {
              /* */
            }
          }
        } catch {
          authApi.logout()
          if (!cancelled) setUser(null)
        }
      } else {
        authApi.logout()
        if (!cancelled) setUser(null)
      }

      if (!cancelled) setBootstrapping(false)
    }

    bootstrap()
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (body) => {
    const data = await authApi.login(body)
    setUser(data.user)
    return data
  }, [])

  const register = useCallback(async (body) => {
    const data = await authApi.register(body)
    setUser(data.user)
    return data
  }, [])

  const logout = useCallback(() => {
    authApi.logout()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      bootstrapping,
      login,
      register,
      logout,
    }),
    [user, bootstrapping, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth вне AuthProvider')
  return ctx
}
