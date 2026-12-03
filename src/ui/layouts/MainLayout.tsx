import { Sparkles } from 'lucide-react'
import { Link, Outlet } from 'react-router-dom'

import MainNavigation from '../components/navigation/MainNavigation'
import { ROUTES } from '../navigation/navigation'

import { appConfig } from '../../shared/config/appConfig'

export default function MainLayout() {
  return (
    <div
      className="min-h-screen bg-[#0b0d14] text-slate-200
        lg:grid lg:grid-cols-[250px_minmax(0,1fr)]"
    >
      {/* Sidebar e navegação mobile */}
      <aside
        className="flex flex-col border-b border-white/10
          bg-[#12151f] lg:sticky lg:top-0 lg:h-screen
          lg:overflow-y-auto lg:border-r lg:border-b-0"
      >
        {/* Identidade do jogo */}
        <Link
          to={ROUTES.HOME}
          className="flex items-center gap-3
            px-5 py-6 lg:py-8"
        >
          <div
            className="flex h-12 w-12 items-center
              justify-center rounded-xl border
              border-violet-500/30 bg-violet-500/10"
          >
            <Sparkles
              size={27}
              className="text-violet-400"
            />
          </div>

          <div>
            <h1
              className="text-xl font-bold
                tracking-wide text-white"
            >
              {appConfig.name}
            </h1>

            <p
              className="text-[10px] uppercase
                tracking-[0.2em] text-violet-400"
            >
              Cardgame
            </p>
          </div>
        </Link>

        <div className="mx-4 border-t border-white/5" />

        {/* Menu principal */}
        <MainNavigation />

        {/* Rodapé da sidebar */}
        <div
          className="mt-auto hidden border-t
            border-white/5 p-5 lg:block"
        >
          <p
            className="text-xs font-medium
              text-slate-400"
          >
            SpellCircle
          </p>

          <p className="mt-1 text-xs text-slate-500">
            v0.1.0 — Desenvolvimento
          </p>
        </div>
      </aside>

      {/* Área principal */}
      <div className="flex min-w-0 flex-col">

        {/* Header */}
        <header
          className="flex items-center justify-between
            border-b border-white/5 px-5 py-4 lg:px-8"
        >
          <span
            className="text-sm font-medium
              tracking-wide text-slate-400"
          >
            SpellCircle
          </span>

          <span
            className="rounded-md border
              border-violet-500/20 bg-violet-500/10
              px-3 py-1 text-xs font-medium
              tracking-widest text-violet-300"
          >
             {appConfig.isDevelopment ? 'DEV' : 'ALPHA'}
          </span>
        </header>

        {/* Página atual */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        {/* Rodapé mobile */}
        <footer
          className="border-t border-white/5
            p-4 text-center text-xs
            text-slate-500 lg:hidden"
        >
          SpellCircle — v0.1.0
        </footer>
      </div>
    </div>
  )
}