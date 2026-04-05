import { useTranslation } from 'react-i18next'
import { Sparkles } from 'lucide-react'

export function ProductCard({ product }) {
  const { i18n, t } = useTranslation()
  const isKy = i18n.language?.startsWith('ky')
  const title = isKy ? product.nameKy : product.nameRu

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-slate-200/50 bg-white/60 shadow-sm backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-orange-400/40 hover:shadow-xl hover:shadow-orange-500/10 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-400/35 dark:hover:shadow-violet-500/10">
      <div
        className={`relative h-40 bg-gradient-to-br ${product.gradient} transition-transform duration-500 group-hover:scale-[1.03]`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_45%)] opacity-80 dark:opacity-40" />
        {product.hit ? (
          <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-orange-700 shadow-sm backdrop-blur dark:bg-slate-900/80 dark:text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t('product.badge')}
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold text-slate-900 transition-colors duration-300 group-hover:text-orange-700 dark:text-slate-100 dark:group-hover:text-amber-300">
          {title}
        </h3>
        <p className="mt-2 text-lg font-bold text-transparent bg-gradient-to-r from-orange-600 to-violet-600 bg-clip-text dark:from-amber-300 dark:to-violet-300">
          {t('product.price', { value: product.price })}
        </p>
      </div>
    </article>
  )
}
