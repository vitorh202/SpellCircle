import {
  useId,
  useLayoutEffect,
  useRef,
} from 'react'

import {
  X,
  BookOpen,
  Sparkles,
  Shield,
  Skull,
} from 'lucide-react'

import type {
  CardDefinition,
} from '../../../shared/types'

import {
  GLOSSARY_CATEGORY_LABELS,
} from '../../../data/cardGlossary'

import type {
  GlossaryCategory,
} from '../../../data/cardGlossary'

import CardRenderer from './CardRenderer'
import CardEffectText from './CardEffectText'

import {
  getCardTypeLabel,
  getCardSubtypeLabel,
} from './cardPresentation'

import {
  getCardGlossary,
} from './cardTextParser'

// ==================================================
// PROPRIEDADES
// ==================================================

interface CardDetailModalProps {
  readonly card: CardDefinition
  readonly onClose: () => void
}

// ==================================================
// ESTILO DAS CATEGORIAS
// ==================================================

const CATEGORY_STYLES: Record<
  GlossaryCategory,
  string
> = {
  keyword:
    'border-slate-700 bg-slate-800/40',

  curse:
    'border-red-500/25 bg-red-950/15',

  blessing:
    'border-green-500/25 bg-green-950/15',
}

const CATEGORY_TEXT: Record<
  GlossaryCategory,
  string
> = {
  keyword: 'text-slate-200',
  curse: 'text-red-400',
  blessing: 'text-green-400',
}

const CATEGORY_ICONS = {
  keyword: Sparkles,
  curse: Skull,
  blessing: Shield,
}

// ==================================================
// MODAL
// ==================================================

export default function CardDetailModal({
  card,
  onClose,
}: CardDetailModalProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null)

  const titleId = useId()

  const glossary = getCardGlossary(
    card.description,
    card.effects,
  )

  const typeLabel = getCardTypeLabel(card)
  const subtypeLabel = getCardSubtypeLabel(card)

  // ==================================================
  // ABERTURA E FECHAMENTO
  // ==================================================

  useLayoutEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) {
      return
    }

    const previousOverflow =
      document.body.style.overflow

    if (!dialog.open) {
      dialog.showModal()
    }

    // Bloqueia a rolagem da pagina original.

    document.body.style.overflow = 'hidden'

    return () => {
      if (dialog.open) {
        dialog.close()
      }

      document.body.style.overflow =
        previousOverflow
    }
  }, [])

  // ==================================================
  // INTERFACE
  // ==================================================

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh w-full
        max-h-none max-w-none overflow-y-auto
        border-0 bg-[#0b0d14] p-0
        text-white backdrop:bg-black/90"
    >
      {/* CABECALHO FIXO */}

      <header
        className="sticky top-0 z-20 flex
          items-center justify-between gap-4
          border-b border-white/10
          bg-[#10131c] px-5 py-4"
      >
        <div className="min-w-0">
          <p className="text-xs text-slate-500">
            Biblioteca de cartas
          </p>

          <h1
            id={titleId}
            className="truncate text-lg
              font-semibold text-white"
          >
            {card.name}
          </h1>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização da carta"
          title="Fechar (Esc)"
          className="flex h-11 w-11 shrink-0
            items-center justify-center
            rounded-xl border border-white/10
            bg-white/5 text-slate-300
            transition hover:bg-white/10
            hover:text-white"
        >
          <X size={23} />
        </button>
      </header>

      {/* CONTEUDO PRINCIPAL */}

      <div
        className="mx-auto grid max-w-7xl
          items-start gap-8 p-5 sm:p-8
          lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
      >
        {/* CARTA AMPLIADA */}

        <section
          aria-label="Carta ampliada"
          className="flex flex-col items-center
            justify-start lg:sticky lg:top-28"
        >
          <div
            className="sc-card-detail-preview
              w-full max-w-[434px]"
          >
            <CardRenderer
              card={card}
              eager
            />
          </div>

          <p
            className="mt-4 text-sm
              font-medium tracking-wider
              text-slate-500"
          >
            #{String(card.id).padStart(4, '0')}
          </p>
        </section>

        {/* INFORMACOES DA CARTA */}

        <section className="min-w-0 space-y-6">
          <div>
            <h2
              className="text-3xl font-bold
                text-white sm:text-4xl"
            >
              {card.name}
            </h2>

            <p
              className="mt-2 text-sm font-medium
                uppercase tracking-wider
                text-violet-400"
            >
              {typeLabel}

              {subtypeLabel &&
                ` — ${subtypeLabel}`}
            </p>

            {card.collection && (
              <p className="mt-2 text-xs text-slate-500">
                Coleção: {card.collection}
              </p>
            )}
          </div>

          {/* DESCRICAO COMPLETA */}

          {card.description && (
            <div
              className="space-y-3 rounded-xl
                border border-white/10
                bg-[#151925] p-5"
            >
              <h3
                className="font-semibold
                  text-white"
              >
                Efeito da carta
              </h3>

              <div
                className="whitespace-pre-wrap
                  rounded-lg bg-[#ead2b1]
                  p-4 text-base leading-relaxed
                  text-[#38271e]"
              >
                <CardEffectText
                  description={card.description}
                />
              </div>
            </div>
          )}

          {/* CABECALHO DO GLOSSARIO */}

          <div
            className="flex items-center
              justify-between gap-3"
          >
            <h3
              className="flex items-center gap-2
                text-lg font-semibold text-white"
            >
              <BookOpen
                size={22}
                className="text-violet-400"
              />

              Palavras-chave e mecânicas
            </h3>

            <span
              className="rounded-lg
                bg-violet-500/10 px-3 py-1
                text-xs text-violet-300"
            >
              {glossary.length}
            </span>
          </div>

          {/* SEM MECANICAS */}

          {glossary.length === 0 && (
            <div
              className="rounded-xl border
                border-dashed border-white/10
                bg-[#151925] p-6 text-center"
            >
              <BookOpen
                size={36}
                className="mx-auto mb-3
                  text-slate-600"
              />

              <p className="text-sm text-slate-400">
                Nenhuma palavra-chave especial
                identificada nesta carta.
              </p>
            </div>
          )}

          {/* LISTA DE MECANICAS */}

          <div className="space-y-3">
            {glossary.map((entry) => {
              const Icon =
                CATEGORY_ICONS[entry.category]

              return (
                <article
                  key={entry.id}
                  className={[
                    'space-y-3 rounded-xl',
                    'border p-4 sm:p-5',
                    CATEGORY_STYLES[entry.category],
                  ].join(' ')}
                >
                  <div
                    className="flex items-center gap-3"
                  >
                    <div
                      className={[
                        'flex h-10 w-10 shrink-0',
                        'items-center justify-center',
                        'rounded-lg bg-white/5',
                        CATEGORY_TEXT[entry.category],
                      ].join(' ')}
                    >
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4
                        className={[
                          'text-base font-bold',
                          CATEGORY_TEXT[entry.category],
                        ].join(' ')}
                      >
                        {entry.name}
                      </h4>

                      <p
                        className="text-xs
                          text-slate-500"
                      >
                        {
                          GLOSSARY_CATEGORY_LABELS[
                            entry.category
                          ]
                        }
                      </p>
                    </div>
                  </div>

                  <div
                    className="whitespace-pre-wrap
                      text-sm leading-relaxed
                      text-slate-300"
                  >
                    <CardEffectText description={entry.description} />
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </dialog>
  )
}
