import { Moon, Sun } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../contexts/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useTranslation()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-700 shadow-sm backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:border-orange-300/60 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-amber-100/90 dark:hover:border-violet-400/40"
      aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
    >
      {theme === 'dark' ? (
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-orange-500/15 to-violet-600/20 transition-opacity duration-500" />
      ) : null}
      <span className="relative transition-transform duration-500 ease-out">
        {theme === 'dark' ? <Sun className="h-5 w-5" strokeWidth={1.75} /> : <Moon className="h-5 w-5" strokeWidth={1.75} />}
      </span>
    </button>
  )
}
