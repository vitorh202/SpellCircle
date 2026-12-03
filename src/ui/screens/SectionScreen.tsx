import { ArrowLeft, Construction } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ROUTES } from '../navigation/navigation'
import type { NavigationItem } from '../navigation/navigation'

interface SectionScreenProps {
  item: NavigationItem
}

export default function SectionScreen({
  item,
}: SectionScreenProps) {
  const Icon = item.icon

  return (
    <div className="mx-auto max-w-7xl space-y-6">

      {/* Título da página */}
      <div className="flex items-center gap-4">
        <div
          className="flex h-14 w-14 items-center
            justify-center rounded-xl border
            border-violet-500/20 bg-violet-500/10"
        >
          <Icon size={27} className="text-violet-400" />
        </div>

        <div>
          <h2
            className="text-2xl font-bold
              text-white sm:text-3xl"
          >
            {item.label}
          </h2>

          <p className="mt-1 text-sm text-slate-400">
            {item.description}
          </p>
        </div>
      </div>

      {/* Conteúdo provisório */}
      <section
        className="flex min-h-80 flex-col
          items-center justify-center rounded-2xl
          border border-dashed border-white/10
          bg-[#12151f] p-8 text-center"
      >
        <Construction
          size={48}
          className="mb-5 text-violet-400/70"
        />

        <h3 className="text-xl font-semibold text-white">
          Em desenvolvimento
        </h3>

        <p
          className="mt-3 max-w-md text-sm
            leading-relaxed text-slate-400"
        >
          Esta funcionalidade será disponibilizada
          em uma próxima versão do SpellCircle.
        </p>

        <Link
          to={ROUTES.HOME}
          className="mt-6 inline-flex items-center
            gap-2 rounded-lg border border-white/10
            bg-white/5 px-4 py-2 text-sm
            text-slate-300 transition hover:bg-white/10"
        >
          <ArrowLeft size={17} />
          Voltar ao início
        </Link>
      </section>
    </div>
  )
}