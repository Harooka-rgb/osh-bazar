import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home, SearchX } from 'lucide-react'

export function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-20 text-center">
      <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-orange-500/20 to-violet-600/25 dark:from-orange-500/15 dark:to-violet-500/20">
        <SearchX className="h-12 w-12 text-orange-600 dark:text-amber-400" strokeWidth={1.5} />
      </div>
      <h1 className="text-4xl font-black text-slate-900 dark:text-white">404</h1>
      <p className="mt-4 text-xl font-semibold text-slate-800 dark:text-slate-200">{t('notFound.title')}</p>
      <p className="mt-3 text-slate-600 dark:text-slate-400">{t('notFound.text')}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 px-6 py-3 font-semibold text-white shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-[1.02]"
        >
          <Home className="h-5 w-5" />
          {t('notFound.home')}
        </Link>
        <Link
          to="/catalog"
          className="inline-flex rounded-2xl border border-slate-300/80 px-6 py-3 font-semibold text-slate-800 transition-all duration-300 hover:border-orange-400/50 dark:border-white/15 dark:text-slate-100 dark:hover:border-violet-400/50"
        >
          {t('notFound.catalog')}
        </Link>
      </div>
    </div>
  )
}
