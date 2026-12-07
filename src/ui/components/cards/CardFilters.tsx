import {
  Search,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react'

import { CARD_TYPES, ELEMENTS } from '../../../shared/types'

import type {
  CardDefinition,
  CardType,
  Element,
} from '../../../shared/types'

import {
  CARD_SORT_OPTIONS,
  DEFAULT_CARD_FILTERS,
  DEFAULT_CARD_SORT,
  getAvailableSubtypes,
} from '../../../shared/utils/cardQuery'

import type {
  CardFilters,
  CardSort,
  NumericRange,
} from '../../../shared/utils/cardQuery'

import {
  getElementIconPath,
} from '../../../shared/utils/assetPaths'

import {
  getCardSubtypeLabel,
} from './cardPresentation'

// ==================================================
// LABELS
// ==================================================

const TYPE_LABELS: Record<CardType, string> = {
  spell: 'Magias',
  reaction: 'Reações',
  equipment: 'Equipamentos',
  item: 'Itens',
  aura: 'Auras',
}

const ELEMENT_LABELS: Record<Element, string> = {
  crono: 'Crono',
  darkness: 'Trevas',
  earth: 'Terra',
  fire: 'Fogo',
  light: 'Luz',
  mind: 'Mente',
  nature: 'Natureza',
  soul: 'Alma',
  water: 'Água',
}

const inputClassName =
  'w-full min-w-0 rounded-lg border border-white/10 ' +
  'bg-[#0e111a] px-3 py-2.5 text-sm text-slate-200 ' +
  'outline-none transition focus:border-violet-500'

// ==================================================
// FILTRO DE INTERVALO NUMERICO
// ==================================================

interface RangeFilterProps {
  readonly label: string
  readonly value: NumericRange
  readonly onChange: (value: NumericRange) => void
}

function parseNumber(value: string): number | undefined {
  if (value.trim() === '') {
    return undefined
  }

  const number = Number(value)

  return Number.isFinite(number) && number >= 0
    ? number
    : undefined
}

function RangeFilter({
  label,
  value,
  onChange,
}: RangeFilterProps) {
  const invalid =
    value.min !== undefined &&
    value.max !== undefined &&
    value.min > value.max

  return (
    <fieldset className="min-w-0 space-y-2">
      <legend className="text-sm font-medium text-slate-300">
        {label}
      </legend>

      <div className="grid grid-cols-2 gap-2">
        <input
          type="number"
          min={0}
          step={1}
          aria-label={`${label} mínimo`}
          placeholder="Mín."
          value={value.min ?? ''}
          className={inputClassName}
          onChange={(event) =>
            onChange({
              ...value,
              min: parseNumber(event.target.value),
            })
          }
        />

        <input
          type="number"
          min={0}
          step={1}
          aria-label={`${label} máximo`}
          placeholder="Máx."
          value={value.max ?? ''}
          className={inputClassName}
          onChange={(event) =>
            onChange({
              ...value,
              max: parseNumber(event.target.value),
            })
          }
        />
      </div>

      {invalid && (
        <p className="text-xs text-red-400">
          O mínimo não pode superar o máximo.
        </p>
      )}
    </fieldset>
  )
}

// ==================================================
// COMPONENTE PRINCIPAL
// ==================================================

interface CardFiltersProps {
  readonly cards: readonly CardDefinition[]

  readonly filters: CardFilters
  readonly sort: CardSort

  readonly onChange: (filters: CardFilters) => void
  readonly onSortChange: (sort: CardSort) => void
}

export default function CardFiltersPanel({
  cards,
  filters,
  sort,
  onChange,
  onSortChange,
}: CardFiltersProps) {
  const collectionCards = cards.filter((card) => {
    if (filters.collection === undefined) {
      return true
    }

    if (filters.collection === null) {
      return card.collection === undefined
    }

    return card.collection === filters.collection
  })

  const subtypes = getAvailableSubtypes(
    collectionCards,
    filters.type,
  )

  function update<K extends keyof CardFilters>(
    key: K,
    value: CardFilters[K],
  ) {
    onChange({
      ...filters,
      [key]: value,
    })
  }

  function selectType(type: CardFilters['type']) {
    onChange({
      ...filters,
      type,

      // Evita manter um subtipo incompatível.
      subtype: '',
    })
  }

  function reset() {
    onChange(DEFAULT_CARD_FILTERS)
    onSortChange(DEFAULT_CARD_SORT)
  }

  return (
    <section
      className="space-y-5 rounded-xl
        border border-white/10 bg-[#151925] p-4 sm:p-5"
    >
      {/* CABECALHO */}

      <div className="flex items-center justify-between gap-3">
        <h2
          className="flex items-center gap-2
            font-semibold text-white"
        >
          <SlidersHorizontal
            size={18}
            className="text-violet-400"
          />

          Pesquisa e filtros
        </h2>

        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-2
            text-xs text-slate-400
            transition hover:text-violet-300"
        >
          <RotateCcw size={15} />

          Limpar filtros
        </button>
      </div>

      {/* PESQUISA POR NOME */}

      <div className="relative">
        <Search
          size={19}
          className="pointer-events-none absolute
            top-1/2 left-3 -translate-y-1/2
            text-slate-500"
        />

        <input
          type="search"
          aria-label="Pesquisar cartas pelo nome"
          placeholder="Pesquisar pelo nome da carta..."
          value={filters.query}
          onChange={(event) =>
            update('query', event.target.value)
          }
          className={`${inputClassName} pl-10`}
        />
      </div>

      {/* TIPOS DE CARTAS */}

      <div className="flex flex-wrap gap-2">
        {(['all', ...CARD_TYPES] as const).map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={filters.type === type}
            onClick={() => selectType(type)}
            className={[
              'rounded-lg border px-3 py-2 text-xs',
              'font-medium transition-colors',

              filters.type === type
                ? 'border-violet-500 bg-violet-600 text-white'
                : 'border-white/10 bg-white/5 text-slate-400 hover:text-white',
            ].join(' ')}
          >
            {type === 'all'
              ? 'Todas'
              : TYPE_LABELS[type]}
          </button>
        ))}
      </div>

      {/* ELEMENTOS */}

      <div className="space-y-2">
        <p className="text-sm font-medium text-slate-300">
          Elemento
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={filters.element === 'all'}
            onClick={() => update('element', 'all')}
            className={[
              'h-11 rounded-lg border px-3 text-xs',

              filters.element === 'all'
                ? 'border-violet-500 bg-violet-500/20 text-violet-200'
                : 'border-white/10 bg-white/5 text-slate-400',
            ].join(' ')}
          >
            Todos
          </button>

          {ELEMENTS.map((element) => (
            <button
              key={element}
              type="button"
              title={ELEMENT_LABELS[element]}
              aria-label={ELEMENT_LABELS[element]}
              aria-pressed={filters.element === element}
              onClick={() =>
                update(
                  'element',
                  filters.element === element
                    ? 'all'
                    : element,
                )
              }
              className={[
                'flex h-11 w-11 items-center',
                'justify-center rounded-lg border',
                'transition-colors',

                filters.element === element
                  ? 'border-violet-400 bg-violet-500/25'
                  : 'border-white/10 bg-white/5 hover:bg-white/10',
              ].join(' ')}
            >
              <img
                src={getElementIconPath(`${element}.png`)}
                alt={ELEMENT_LABELS[element]}
                width={30}
                height={30}
                draggable={false}
                className="h-[30px] w-[30px] object-contain"
              />
            </button>
          ))}

          <button
            type="button"
            aria-pressed={filters.element === 'none'}
            onClick={() => update('element', 'none')}
            className={[
              'h-11 rounded-lg border px-3 text-xs',

              filters.element === 'none'
                ? 'border-violet-500 bg-violet-500/20 text-violet-200'
                : 'border-white/10 bg-white/5 text-slate-400',
            ].join(' ')}
          >
            Sem elemento
          </button>
        </div>
      </div>

      {/* SUBTIPO E ORDENACAO */}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">
            Subtipo
          </span>

          <select
            value={filters.subtype}
            onChange={(event) =>
              update('subtype', event.target.value)
            }
            className={inputClassName}
          >
            <option value="">Todos os subtipos</option>

            {subtypes.map((subtype) => {
              const example = cards.find(
                (card) =>
                  card.subtype === subtype &&
                  (
                    filters.type === 'all' ||
                    card.type === filters.type
                  ),
              )

              const label = example
                ? getCardSubtypeLabel(example)
                : subtype

              return (
                <option key={subtype} value={subtype}>
                  {label}
                </option>
              )
            })}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-300">
            Ordenar por
          </span>

          <select
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value as CardSort)
            }
            className={inputClassName}
          >
            {CARD_SORT_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* ATRIBUTOS NUMERICOS */}

      <div
        className="grid gap-4 border-t
          border-white/5 pt-4
          sm:grid-cols-2 xl:grid-cols-3"
      >
        <RangeFilter
          label="Saturação (SAT)"
          value={filters.saturation}
          onChange={(value) =>
            update('saturation', value)
          }
        />

        <RangeFilter
          label="Poder (POD)"
          value={filters.power}
          onChange={(value) =>
            update('power', value)
          }
        />

        <RangeFilter
          label="Resistência (RES)"
          value={filters.resistance}
          onChange={(value) =>
            update('resistance', value)
          }
        />
      </div>
    </section>
  )
}
