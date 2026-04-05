import { createElement, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Leaf, ShieldCheck, Truck, Palette } from 'lucide-react'
import { HeroSkeleton } from '../components/Skeleton'

const statBlocks = [
  { key: 'products', value: '120 000+', icon: Leaf },
  { key: 'sellers', value: '15 000+', icon: ShieldCheck },
  { key: 'buyers', value: '48 000+', icon: Truck },
  { key: 'years', value: '2 000+', icon: Palette },
]

const advKeys = ['fresh', 'craft', 'trust', 'delivery']

export function Home() {
  const { t } = useTranslation()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      setTimeout(() => setReady(true), 380)
    })
    return () => cancelAnimationFrame(id)
  }, [])

  if (!ready) {
    return <HeroSkeleton />
  }

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl dark:bg-orange-600/15" />
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl dark:bg-violet-500/15" />

      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        <div className="hero-float mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-orange-800 dark:border-amber-400/30 dark:bg-amber-500/10 dark:text-amber-200">
            Ош · Кыргызстан
          </p>
          <h1 className="bg-gradient-to-br from-slate-900 via-slate-800 to-orange-800 bg-clip-text text-4xl font-extrabold leading-tight tracking-tight text-transparent dark:from-white dark:via-slate-100 dark:to-amber-200 sm:text-5xl">
            {t('hero.title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{t('hero.subtitle')}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/catalog"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-orange-500/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-orange-500/45"
            >
              {t('hero.ctaCatalog')}
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/register"
              className="inline-flex rounded-2xl border border-slate-300/80 bg-white/80 px-8 py-3.5 text-base font-semibold text-slate-800 backdrop-blur transition-all duration-300 hover:border-violet-400/50 hover:bg-violet-50/50 dark:border-white/15 dark:bg-white/5 dark:text-slate-100 dark:hover:border-violet-400/40 dark:hover:bg-violet-950/30"
            >
              {t('hero.ctaRegister')}
            </Link>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="mb-10 text-center text-2xl font-bold text-slate-900 dark:text-white">{t('stats.title')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statBlocks.map(({ key, value, icon }) => (
            <div
              key={key}
              className="group rounded-3xl border border-slate-200/60 bg-white/70 p-6 text-center shadow-sm backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:border-orange-400/40 hover:shadow-lg dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-400/35"
            >
              {createElement(icon, {
                className:
                  'mx-auto mb-3 h-8 w-8 text-orange-500 transition-transform duration-300 group-hover:scale-110 dark:text-amber-400',
                strokeWidth: 1.5,
              })}
              <p className="text-3xl font-black text-transparent bg-gradient-to-r from-orange-600 to-violet-600 bg-clip-text dark:from-amber-300 dark:to-violet-300">
                {value}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t(`stats.${key}`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="mb-12 text-center text-2xl font-bold text-slate-900 dark:text-white">{t('advantages.title')}</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {advKeys.map((k) => (
            <div
              key={k}
              className="rounded-3xl border border-slate-200/50 bg-gradient-to-br from-white/90 to-orange-50/40 p-8 transition-all duration-500 hover:shadow-xl hover:shadow-orange-500/10 dark:border-white/10 dark:from-slate-900/80 dark:to-violet-950/40 dark:hover:shadow-violet-500/10"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t(`advantages.${k}.title`)}</h3>
              <p className="mt-3 text-slate-600 dark:text-slate-400">{t(`advantages.${k}.text`)}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
