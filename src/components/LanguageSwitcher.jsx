import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Languages } from 'lucide-react'

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()
  const [animKey, setAnimKey] = useState(0)

  const lng = i18n.language?.startsWith('ky') ? 'ky' : 'ru'

  const switchTo = (code) => {
    if (code === lng) return
    setAnimKey((k) => k + 1)
    void i18n.changeLanguage(code)
  }

  return (
    <div
      className="flex items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/70 p-1 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5"
      role="group"
      aria-label={t('lang.ru')}
    >
      <Languages className="ml-2 h-4 w-4 text-slate-500 dark:text-slate-400" strokeWidth={1.75} />
      {['ru', 'ky'].map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => switchTo(code)}
          className={`relative min-w-[3.25rem] rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 ${
            lng === code
              ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md shadow-orange-500/25'
              : 'text-slate-600 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-white/10'
          }`}
        >
          {lng === code ? (
            <span key={animKey} className="lang-animate inline-block">
              {t(`lang.${code}`)}
            </span>
          ) : (
            t(`lang.${code}`)
          )}
        </button>
      ))}
    </div>
  )
}
