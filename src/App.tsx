import { Sparkles, Plus, RotateCcw } from 'lucide-react'
import { create } from 'zustand'

interface TestStore {
  saturation: number
  increase: () => void
  reset: () => void
}

const useTestStore = create<TestStore>((set) => ({
  saturation: 0,

  increase: () =>
    set((state) => ({
      saturation: Math.min(state.saturation + 1, 10),
    })),

  reset: () => set({ saturation: 0 }),
}))

function App() {
  const { saturation, increase, reset } = useTestStore()

  return (
    <main className="flex min-h-screen items-center justify-center
      bg-[#0b0d14] p-6">

      <div className="w-full max-w-md rounded-2xl border
        border-violet-500/20 bg-[#151824] p-8 text-center
        shadow-2xl">

        <Sparkles
          size={64}
          className="mx-auto mb-6 text-violet-400"
        />

        <h1 className="mb-2 text-3xl font-bold text-white">
          Mage Cardgame
        </h1>

        <p className="text-sm tracking-widest text-violet-400">
          v0.1.0
        </p>

        <p className="mt-4 text-slate-400">
          Ambiente de desenvolvimento
        </p>

        <div className="my-8 rounded-xl border
          border-slate-700 bg-black/20 p-5">

          <p className="mb-3 text-sm text-slate-400">
            Saturação Arcana
          </p>

          <div className="mb-4 text-4xl font-bold text-violet-300">
            {saturation}
            <span className="text-xl text-slate-500">
              /10
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full
            bg-slate-800">

            <div
              className="h-full rounded-full bg-violet-500
                transition-all duration-300"
              style={{ width: `${saturation * 10}%` }}
            />
          </div>

          <div className="mt-5 flex gap-3">

            <button
              onClick={increase}
              disabled={saturation >= 10}
              className="flex flex-1 items-center justify-center
                gap-2 rounded-lg bg-violet-600 px-4 py-3
                font-semibold text-white transition
                hover:bg-violet-500 disabled:opacity-40"
            >
              <Plus size={18} />
              Saturação
            </button>

            <button
              onClick={reset}
              aria-label="Restaurar saturação"
              className="rounded-lg border border-slate-700
                bg-slate-800 px-4 py-3 transition
                hover:bg-slate-700"
            >
              <RotateCcw size={18} />
            </button>

          </div>
        </div>

        <p className="text-sm text-emerald-400">
          Ambiente configurado com sucesso!
        </p>

      </div>
    </main>
  )
}

export default App
