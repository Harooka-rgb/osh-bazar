import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'
import { HeroSkeleton } from './Skeleton'
import { useAuth } from '../contexts/AuthContext'

const AUTH_PATHS = ['/login', '/register']

export function Layout() {
  const { bootstrapping } = useAuth()
  const { pathname } = useLocation()
  const showBootstrapShell = bootstrapping && !AUTH_PATHS.includes(pathname)

  return (
    <div className="flex min-h-svh flex-col bg-gradient-to-b from-slate-50 via-white to-orange-50/30 text-slate-900 transition-colors duration-500 dark:from-slate-950 dark:via-slate-950 dark:to-violet-950/40 dark:text-slate-100">
      <Header />
      <main className="flex-1">
        {showBootstrapShell ? (
          <HeroSkeleton />
        ) : (
          <PageTransition>
            <Outlet />
          </PageTransition>
        )}
      </main>
      <Footer />
    </div>
  )
}
