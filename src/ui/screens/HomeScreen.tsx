import {
    ArrowRight,
    Sparkles,
    Swords,
    Bot,
  } from 'lucide-react'
  
  import { Link } from 'react-router-dom'
  
  import {
    ROUTES,
    sectionItems,
  } from '../navigation/navigation'
  
  export default function HomeScreen() {
    return (
      <div className="mx-auto max-w-7xl space-y-8">
  
        {/* Apresentação principal */}
        <section
          className="relative overflow-hidden rounded-2xl
            border border-violet-500/20
            bg-gradient-to-br from-[#211a37]
            via-[#171726] to-[#11141e] p-6 sm:p-10"
        >
          {/* Elemento decorativo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -right-24 -top-24 h-80 w-80 rounded-full
              bg-violet-600/15 blur-3xl"
          />
  
          <div className="relative max-w-2xl">
  
            <div
              className="mb-5 inline-flex items-center
                gap-2 text-sm font-medium
                uppercase tracking-widest text-violet-400"
            >
              <Sparkles size={17} />
              Duelo de magos
            </div>
  
            <h2
              className="text-4xl font-bold
                tracking-tight text-white sm:text-6xl"
            >
              SpellCircle
            </h2>
  
            <p
              className="mt-4 max-w-lg text-base
                leading-relaxed text-slate-400 sm:text-lg"
            >
              Prepare seu deck, domine a saturação arcana
              e enfrente outros magos em duelos de estratégia.
            </p>
  
            <div className="mt-8 flex flex-wrap gap-3">
  
              <Link
                to={ROUTES.MULTIPLAYER}
                className="inline-flex items-center gap-3
                  rounded-lg bg-violet-600 px-5 py-3
                  font-semibold text-white transition
                  hover:bg-violet-500"
              >
                <Swords size={20} />
                Jogar multiplayer
              </Link>
  
              <Link
                to={ROUTES.SINGLEPLAYER}
                className="inline-flex items-center gap-3
                  rounded-lg border border-white/10
                  bg-white/5 px-5 py-3 font-medium
                  text-slate-200 transition hover:bg-white/10"
              >
                <Bot size={20} />
                Jogar contra IA
              </Link>
            </div>
          </div>
        </section>
  
        {/* Modos e ferramentas */}
        <section>
          <h2
            className="mb-4 text-xl font-semibold
              text-white"
          >
            Explore o SpellCircle
          </h2>
  
          <div
            className="grid grid-cols-1 gap-4
              sm:grid-cols-2 xl:grid-cols-3"
          >
            {sectionItems.map((item) => {
              const Icon = item.icon
  
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group flex min-h-44 flex-col
                    rounded-xl border border-white/10
                    bg-[#151925] p-5 transition
                    hover:border-violet-500/40
                    hover:bg-[#1b1d30]"
                >
                  <div
                    className="mb-4 flex h-11 w-11
                      items-center justify-center
                      rounded-lg bg-violet-500/10
                      text-violet-400"
                  >
                    <Icon size={23} />
                  </div>
  
                  <h3
                    className="text-lg font-semibold
                      text-white"
                  >
                    {item.label}
                  </h3>
  
                  <p
                    className="mt-2 text-sm
                      leading-relaxed text-slate-400"
                  >
                    {item.description}
                  </p>
  
                  <div
                    className="mt-auto flex justify-end
                      pt-4 text-slate-500
                      transition group-hover:text-violet-300"
                  >
                    <ArrowRight size={19} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
  
        {/* Informações da versão */}
        <section
          className="rounded-xl border border-white/5
            bg-[#12151f] p-5"
        >
          <h2 className="font-semibold text-slate-300">
            Versão em desenvolvimento
          </h2>
  
          <p className="mt-2 text-sm text-slate-500">
            O SpellCircle está em sua fase inicial.
            Novas funcionalidades serão disponibilizadas
            conforme o desenvolvimento do projeto.
          </p>
  
          {import.meta.env.DEV && (
            <Link
              to={ROUTES.DEVELOPMENT}
              className="mt-4 inline-block text-sm
                text-violet-400 hover:text-violet-300"
            >
              Acessar ferramentas de desenvolvimento
            </Link>
          )}
        </section>
      </div>
    )
  }