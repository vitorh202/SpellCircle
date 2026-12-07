import type { CardDefinition } from '../shared/types'

export interface CardCollection {
  readonly id: string
  readonly name: string
  readonly description?: string
  readonly image?: string
}

export interface CardCollectionSummary extends CardCollection {
  readonly count: number
}

// ==================================================
// COLECOES OFICIAIS
// ==================================================

export const CARD_COLLECTIONS: readonly CardCollection[] = [
  {
    id: 'alvorecer',
    name: 'Alvorecer arcano',
    description: 'A primeira coleção do SpellCircle.',
    image: 'base.webp',
  },
]

// ==================================================
// CONSULTAS
// ==================================================

export function getCollectionById(
  id: string,
): CardCollection | undefined {
  return CARD_COLLECTIONS.find(
    (collection) => collection.id === id,
  )
}

export function getCollectionSummaries(
  cards: readonly CardDefinition[],
): CardCollectionSummary[] {
  const counts = new Map<string, number>()

  for (const card of cards) {
    if (card.collection === undefined) {
      continue
    }

    const count = counts.get(card.collection) ?? 0

    counts.set(card.collection, count + 1)
  }

  const collections: CardCollectionSummary[] =
    CARD_COLLECTIONS.map((collection) => ({
      ...collection,
      count: counts.get(collection.id) ?? 0,
    }))

  // Colecoes presentes no JSON, mas ainda nao cadastradas.

  Array.from(counts.entries()).forEach(([id, count]) => {
    if (!getCollectionById(id)) {
      collections.push({
        id,
        name: id,
        count,
      })
    }
  })

  return collections
}

export function getUnassignedCardCount(
  cards: readonly CardDefinition[],
): number {
  return cards.filter(
    (card) => card.collection === undefined,
  ).length
}
