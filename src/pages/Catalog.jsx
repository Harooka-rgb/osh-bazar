import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useDebounce } from '../hooks/useDebounce'
import { PRODUCTS, CATEGORIES } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { CatalogSkeletonGrid } from '../components/Skeleton'

export function Catalog() {
  const { t } = useTranslation()
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 320)
  const [category, setCategory] = useState('all')
  const [maxPrice, setMaxPrice] = useState(5000)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const show = setTimeout(() => setLoading(true), 0)
    const hide = setTimeout(() => setLoading(false), 520)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
  }, [debouncedSearch, category, maxPrice])

  const filtered = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (p.price > maxPrice) return false
      if (!q) return true
      const ru = p.nameRu.toLowerCase()
      const ky = p.nameKy.toLowerCase()
      return ru.includes(q) || ky.includes(q)
    })
  }, [debouncedSearch, category, maxPrice])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{t('catalog.title')}</h1>
        <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">{t('catalog.subtitle')}</p>
      </header>

      <div className="mb-10 flex flex-col gap-6 rounded-3xl border border-slate-200/60 bg-white/60 p-5 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:flex-row sm:items-end sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('catalog.searchPlaceholder')}
            className="w-full rounded-2xl border border-slate-200/80 bg-white py-3.5 pl-12 pr-4 text-slate-900 shadow-inner transition-all duration-300 placeholder:text-slate-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30 dark:border-white/10 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-violet-400 dark:focus:ring-violet-400/30"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400">
            <SlidersHorizontal className="h-4 w-4" />
            {t('catalog.category')}
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 transition-colors duration-300 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/25 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-100 dark:focus:border-violet-400 dark:focus:ring-violet-400/25"
          >
            <option value="all">{t('catalog.all')}</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {t(c.key)}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[200px]">
          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-500">
            {t('catalog.priceMax')}: {maxPrice}
          </label>
          <input
            type="range"
            min={150}
            max={5000}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-orange-500 dark:accent-violet-500"
          />
        </div>
      </div>

      <p className="mb-6 text-sm font-medium text-slate-600 dark:text-slate-400">
        {t('catalog.found', { count: filtered.length })}
      </p>

      {loading ? (
        <CatalogSkeletonGrid />
      ) : filtered.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-slate-300/80 bg-slate-50/50 py-16 text-center text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-400">
          {t('catalog.empty')}
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
