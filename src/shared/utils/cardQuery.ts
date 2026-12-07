import type {
  CardDefinition,
  CardType,
  Element,
} from '../types'

// ==================================================
// TIPAGENS DOS FILTROS
// ==================================================

export interface NumericRange {
  readonly min: number | undefined
  readonly max: number | undefined
}

export interface CardFilters {
  readonly query: string

  readonly collection: string | null | undefined

  readonly type: CardType | 'all'
  readonly subtype: string

  readonly element: Element | 'all' | 'none'

  readonly saturation: NumericRange
  readonly power: NumericRange
  readonly resistance: NumericRange
}

type SortField =
  | 'id'
  | 'name'
  | 'saturation'
  | 'power'
  | 'resistance'

type SortDirection = 'asc' | 'desc'

export type CardSort = `${SortField}-${SortDirection}`

// ==================================================
// VALORES PADRAO
// ==================================================

export const DEFAULT_CARD_FILTERS: CardFilters = {
  query: '',

  type: 'all',
  subtype: '',

  element: 'all',

  collection: undefined,

  saturation: {
    min: undefined,
    max: undefined,
  },

  power: {
    min: undefined,
    max: undefined,
  },

  resistance: {
    min: undefined,
    max: undefined,
  },
}

export const DEFAULT_CARD_SORT: CardSort = 'id-asc'


export const CARD_SORT_OPTIONS: readonly {
  value: CardSort
  label: string
}[] = [
  { value: 'id-asc', label: 'ID — Crescente' },
  { value: 'id-desc', label: 'ID — Decrescente' },

  { value: 'name-asc', label: 'Nome — A a Z' },
  { value: 'name-desc', label: 'Nome — Z a A' },

  { value: 'saturation-asc', label: 'Menor SAT' },
  { value: 'saturation-desc', label: 'Maior SAT' },

  { value: 'power-asc', label: 'Menor POD' },
  { value: 'power-desc', label: 'Maior POD' },

  { value: 'resistance-asc', label: 'Menor RES' },
  { value: 'resistance-desc', label: 'Maior RES' },
]

// ==================================================
// NORMALIZACAO DE TEXTO
// ==================================================

export function normalizeCardText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// ==================================================
// FILTRO NUMERICO
// ==================================================

function matchesRange(
  value: number | undefined,
  range: NumericRange,
): boolean {
  const hasMin = range.min !== undefined
  const hasMax = range.max !== undefined

  if (!hasMin && !hasMax) {
    return true
  }

  // Atributo inexistente não equivale a zero.

  if (value === undefined) {
    return false
  }

  if (hasMin && value < range.min!) {
    return false
  }

  if (hasMax && value > range.max!) {
    return false
  }

  return true
}

// ==================================================
// FILTRAGEM
// ==================================================

export function filterCards(
  cards: readonly CardDefinition[],
  filters: CardFilters,
): CardDefinition[] {
  const query = normalizeCardText(filters.query)

  return cards.filter((card) => {

    // Filtro por colecao

    if (filters.collection === null) {
      if (card.collection !== undefined) {
        return false
      }
    } else if (
      filters.collection !== undefined &&
      card.collection !== filters.collection
    ) {
      return false
    }


    // Pesquisa por nome

    if (
      query &&
      !normalizeCardText(card.name).includes(query)
    ) {
      return false
    }

    // Tipo

    if (
      filters.type !== 'all' &&
      card.type !== filters.type
    ) {
      return false
    }

    // Subtipo

    if (
      filters.subtype &&
      card.subtype !== filters.subtype
    ) {
      return false
    }

    // Elemento

    if (filters.element === 'none') {
      if (card.element !== undefined) {
        return false
      }
    } else if (
      filters.element !== 'all' &&
      card.element !== filters.element
    ) {
      return false
    }

    // Atributos

    if (!matchesRange(card.saturation, filters.saturation)) {
      return false
    }

    if (!matchesRange(card.power, filters.power)) {
      return false
    }

    if (!matchesRange(card.resistance, filters.resistance)) {
      return false
    }

    return true
  })
}

// ==================================================
// ORDENACAO
// ==================================================

const nameCollator = new Intl.Collator('pt-BR', {
  sensitivity: 'base',
  numeric: true,
})

export function sortCards(
  cards: readonly CardDefinition[],
  sort: CardSort,
): CardDefinition[] {
  const [field, direction] =
    sort.split('-') as [SortField, SortDirection]

  const multiplier = direction === 'asc' ? 1 : -1

  return [...cards].sort((a, b) => {
    if (field === 'name') {
      const comparison = nameCollator.compare(
        a.name,
        b.name,
      )

      return comparison * multiplier || a.id - b.id
    }

    const valueA = a[field]
    const valueB = b[field]

    // Atributos inexistentes sempre ficam no final.

    if (valueA === undefined && valueB === undefined) {
      return a.id - b.id
    }

    if (valueA === undefined) {
      return 1
    }

    if (valueB === undefined) {
      return -1
    }

    const comparison = valueA - valueB

    return comparison * multiplier || a.id - b.id
  })
}

// ==================================================
// SUBTIPOS DISPONIVEIS
// ==================================================

export function getAvailableSubtypes(
  cards: readonly CardDefinition[],
  type: CardFilters['type'],
): string[] {
  const subtypes = new Set<string>()

  for (const card of cards) {
    if (type !== 'all' && card.type !== type) {
      continue
    }

    if (card.subtype) {
      subtypes.add(card.subtype)
    }
  }

  return Array.from(subtypes).sort(
    (a, b) => nameCollator.compare(a, b),
  )
}

// ==================================================
// CONSULTA COMPLETA
// ==================================================

export function queryCards(
  cards: readonly CardDefinition[],
  filters: CardFilters = DEFAULT_CARD_FILTERS,
  sort: CardSort = DEFAULT_CARD_SORT,
): CardDefinition[] {
  const filtered = filterCards(cards, filters)

  return sortCards(filtered, sort)
}
