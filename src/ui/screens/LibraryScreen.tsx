import { useMemo, useState } from 'react'

import {
  LibraryBig,
  Layers,
  PackageOpen,
  SearchX,
  AlertTriangle,
} from 'lucide-react'

import { CardRenderer } from '../components/cards'
import CardFiltersPanel from '../components/cards/CardFilters'
import CollectionSelector from '../components/cards/CollectionSelector'

import CardDetailModal from '../components/cards/CardDetailModal'

import type { CardDefinition } from '../../shared/types'

import {
  getAllCards,
  getCatalogVersion,
  getCatalogError,
} from '../../data/cardCatalog'

import {
  DEFAULT_CARD_FILTERS,
  DEFAULT_CARD_SORT,
  queryCards,
} from '../../shared/utils/cardQuery'

import type {
  CardFilters,
  CardSort,
} from '../../shared/utils/cardQuery'

const cards = getAllCards()

export default function LibraryScreen() {
  const [filters, setFilters] = useState<CardFilters>(
    DEFAULT_CARD_FILTERS,
  )

  const [sort, setSort] = useState<CardSort>(
    DEFAULT_CARD_SORT,
  )

  const [selectedCard, setSelectedCard] =
  useState<CardDefinition | null>(null)

  const catalogError = getCatalogError()

  const visibleCards = useMemo(
    () => queryCards(cards, filters, sort),
    [filters, sort],
  )

  const totalCards = cards.length
  const filteredCount = visibleCards.length

  function resetFilters() {
    setFilters(DEFAULT_CARD_FILTERS)
    setSort(DEFAULT_CARD_SORT)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* CABECALHO */}

      <header className="flex items-center gap-4">
        <div
          className="flex h-14 w-14 shrink-0
            items-center justify-center
            rounded-xl border border-violet-500/20
            bg-violet-500/10"
        >
          <LibraryBig
            size={28}
            className="text-violet-400"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Biblioteca de cartas
          </h1>

          <p className="mt-1 text-sm text-slate-400">
            Explore todas as cartas do SpellCircle.
          </p>
        </div>
      </header>

      {/* ERRO NO CATALOGO */}

      {catalogError !== null ? (
        <section
          role="alert"
          className="space-y-4 rounded-xl border
            border-red-500/30 bg-red-950/20 p-6"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle
              size={28}
              className="text-red-400"
            />

            <h2 className="text-lg font-semibold text-red-300">
              Erro ao carregar o catálogo
            </h2>
          </div>

          <p className="text-sm text-slate-300">
            Verifique os dados cadastrados no arquivo
            cards.json e a configuração do schema.
          </p>

          <pre
            className="max-h-96 overflow-auto
              whitespace-pre-wrap break-all rounded-lg
              border border-red-500/10 bg-black/30
              p-4 text-xs text-red-300"
          >
            {catalogError}
          </pre>
        </section>
      ) : (
        <>
          {/* PESQUISA E FILTROS */}

          <CollectionSelector
            cards={cards}
            value={filters.collection}
            onChange={(collection) =>
              setFilters((previous) => ({
                ...previous,
                collection,
                subtype: '',
              }))
            }
          />

          <CardFiltersPanel
            cards={cards}
            filters={filters}
            sort={sort}
            onChange={setFilters}
            onSortChange={setSort}
          />

          {/* CONTADOR */}

          <section
            className="flex flex-wrap items-center
              justify-between gap-3 rounded-xl
              border border-white/10 bg-[#151925] p-4"
          >
            <div className="flex items-center gap-3">
              <Layers
                size={20}
                className="text-violet-400"
              />

              <div>
                <h2 className="font-semibold text-white">
                  Cartas encontradas
                </h2>

                <p className="text-xs text-slate-500">
                  Catálogo oficial do SpellCircle
                </p>
              </div>
            </div>

            <div
              aria-live="polite"
              className="rounded-lg border
                border-violet-500/20 bg-violet-500/10
                px-3 py-2 text-sm font-medium
                text-violet-300"
            >
              {filteredCount} de {totalCards} cartas
            </div>
          </section>

          {/* CATALOGO VAZIO */}

          {totalCards === 0 && (
            <section
              className="flex min-h-80 flex-col
                items-center justify-center rounded-2xl
                border border-dashed border-white/10
                bg-[#12151f] p-8 text-center"
            >
              <PackageOpen
                size={56}
                className="mb-5 text-violet-400/60"
              />

              <h2 className="text-xl font-semibold text-white">
                Nenhuma carta cadastrada
              </h2>

              <p className="mt-3 max-w-md text-sm text-slate-400">
                As cartas aparecerão aqui quando forem
                adicionadas ao catálogo oficial.
              </p>
            </section>
          )}

          {/* NENHUM RESULTADO */}

          {totalCards > 0 && filteredCount === 0 && (
            <section
              className="flex min-h-80 flex-col
                items-center justify-center rounded-2xl
                border border-dashed border-white/10
                bg-[#12151f] p-8 text-center"
            >
              <SearchX
                size={52}
                className="mb-5 text-violet-400/60"
              />

              <h2 className="text-xl font-semibold text-white">
                Nenhuma carta encontrada
              </h2>

              <p className="mt-3 text-sm text-slate-400">
                Tente modificar sua pesquisa ou os filtros.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-violet-600
                  px-5 py-3 text-sm font-medium text-white
                  transition hover:bg-violet-500"
              >
                Limpar filtros
              </button>
            </section>
          )}

          {/* GRADE DE CARTAS */}

          {filteredCount > 0 && (
            <section
              aria-label="Cartas disponíveis"
              className="grid grid-cols-2 items-start
                gap-x-4 gap-y-6
                sm:grid-cols-3
                xl:grid-cols-4
                2xl:grid-cols-5"
            >
              {visibleCards.map((card) => (
                <div
                  key={card.id}
                  className="mx-auto w-full min-w-0
                    max-w-[240px] space-y-2"
                >
                  <div
                    className="group relative
                      transition-transform duration-200
                      motion-safe:hover:-translate-y-1"
                  >
                    <CardRenderer card={card} />

                    <button
                      type="button"
                      onClick={() => setSelectedCard(card)}
                      aria-label={`Ampliar carta ${card.name}`}
                      title="Clique para ampliar"
                      className="absolute inset-0 z-10
                        h-full w-full cursor-pointer
                        rounded-xl border-0 bg-transparent
                        focus-visible:outline-2
                        focus-visible:outline-violet-400"
                    />
                  </div>

                  <p
                    className="text-center text-xs
                      font-medium tracking-wider
                      text-slate-500"
                  >
                    #{String(card.id).padStart(4, '0')}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* VERSAO DO CATALOGO */}

          <footer
            className="border-t border-white/5
              pt-4 text-center text-xs text-slate-500"
          >
            Catálogo de cartas — v{getCatalogVersion()}
          </footer>
        </>
      )}

        {selectedCard && (
          <CardDetailModal
            key={selectedCard.id}
            card={selectedCard}
            onClose={() => setSelectedCard(null)}
          />
        )}


    </div>
  )
}
