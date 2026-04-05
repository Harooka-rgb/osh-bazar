import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Loader2, Mail, Lock, User } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export function Register() {
  const { t } = useTranslation()
  const { user, register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  if (user) {
    return <Navigate to="/" replace />
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setPending(true)
    try {
      await register({ name, email, password })
    } catch (err) {
      if (err.code === 'EMAIL_TAKEN' || err.message === 'EMAIL_TAKEN') {
        setError(t('auth.errorEmail'))
      } else {
        setError(t('auth.errorGeneric'))
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-slate-200/60 bg-white/70 p-8 shadow-xl shadow-violet-500/5 backdrop-blur-xl transition-all duration-500 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-orange-500/10">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t('auth.registerTitle')}</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t('auth.demoHint')}</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{t('auth.name')}</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-11 pr-3 text-slate-900 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/25 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:focus:border-violet-400 dark:focus:ring-violet-400/25"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{t('auth.email')}</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-11 pr-3 text-slate-900 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/25 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:focus:border-violet-400 dark:focus:ring-violet-400/25"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">{t('auth.password')}</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                minLength={4}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-200/80 bg-white py-3 pl-11 pr-3 text-slate-900 transition-all duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/25 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:focus:border-violet-400 dark:focus:ring-violet-400/25"
              />
            </div>
          </div>
          {error ? (
            <p className="rounded-xl bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:bg-red-500/15 dark:text-red-300">{error}</p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-orange-500 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:scale-[1.01] hover:shadow-violet-500/40 disabled:pointer-events-none disabled:opacity-60"
          >
            {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
            {t('auth.submitRegister')}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-semibold text-violet-600 underline-offset-2 transition-colors hover:underline dark:text-violet-400">
            {t('nav.login')}
          </Link>
        </p>
      </div>
    </div>
  )
}
