import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ROUTES } from '../navigation/navigation'

export default function NotFoundScreen() {
  return (
    <div
      className="flex min-h-[60vh] flex-col
        items-center justify-center p-6 text-center"
    >
      <Compass
        size={64}
        className="mb-6 text-violet-400"
      />

      <h2
        className="text-7xl font-bold
          text-violet-500/40"
      >
        404
      </h2>

      <h3 className="mt-4 text-2xl font-bold text-white">
        Página não encontrada
      </h3>

      <p className="mt-3 text-sm text-slate-400">
        Parece que você se perdeu no círculo arcano.
      </p>

      <Link
        to={ROUTES.HOME}
        className="mt-8 inline-flex items-center
          gap-2 rounded-lg bg-violet-600
          px-5 py-3 font-medium text-white
          transition hover:bg-violet-500"
      >
        <ArrowLeft size={18} />
        Voltar ao início
      </Link>
    </div>
  )
}