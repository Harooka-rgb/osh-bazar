import { useTranslation } from 'react-i18next'
import { MapPin } from 'lucide-react'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="mt-auto border-t border-slate-200/60 bg-gradient-to-b from-transparent to-slate-100/50 py-10 transition-colors duration-500 dark:border-white/10 dark:to-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
          <MapPin className="h-5 w-5 text-orange-500" strokeWidth={1.75} />
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-200">{t('brand')}</p>
            <p className="text-sm">{t('footer.rights')}</p>
          </div>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-500">{t('footer.made')}</p>
      </div>
    </footer>
  )
}
