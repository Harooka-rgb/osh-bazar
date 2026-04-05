import { Link, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LogIn, LogOut, ShoppingBag, Store, UserPlus } from 'lucide-react'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'
import { useAuth } from '../contexts/AuthContext'

const linkClass = ({ isActive }) =>
  `rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 ${
    isActive
      ? 'bg-gradient-to-r from-orange-500/90 to-amber-600/90 text-white shadow-md shadow-orange-500/20'
      : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
  }`

export function Header() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/75 backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-2xl outline-offset-4 transition-transform duration-300 hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-500"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-violet-600 shadow-lg shadow-orange-500/30 transition-shadow duration-300 group-hover:shadow-orange-500/50">
            <ShoppingBag className="h-6 w-6 text-white" strokeWidth={1.75} />
          </span>
          <span className="text-left">
            <span className="block bg-gradient-to-r from-orange-600 to-violet-600 bg-clip-text text-lg font-bold tracking-tight text-transparent dark:from-amber-300 dark:to-violet-300">
              {t('brand')}
            </span>
            <span className="text-xs text-slate-500 transition-colors duration-500 dark:text-slate-400">{t('tagline')}</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-1 sm:gap-2" aria-label="Main">
          <NavLink to="/" className={linkClass} end>
            <span className="flex items-center gap-1.5">
              <Store className="h-4 w-4 opacity-80" />
              {t('nav.home')}
            </span>
          </NavLink>
          <NavLink to="/catalog" className={linkClass}>
            {t('nav.catalog')}
          </NavLink>
        </nav>

        <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          {user ? (
            <>
              <span className="hidden max-w-[10rem] truncate text-sm text-slate-600 dark:text-slate-300 sm:inline">
                {t('user.hello', { name: user.name })}
              </span>
              <button
                type="button"
                onClick={logout}
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:border-red-300/50 hover:bg-red-50/80 hover:text-red-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-red-400/40 dark:hover:bg-red-950/40 dark:hover:text-red-200"
              >
                <LogOut className="h-4 w-4" />
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition-all duration-300 hover:border-orange-300/60 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-orange-400/50"
              >
                <LogIn className="h-4 w-4" />
                {t('nav.login')}
              </Link>
              <Link
                to="/register"
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-violet-600 px-3 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-orange-500/40"
              >
                <UserPlus className="h-4 w-4" />
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
