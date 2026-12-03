import rawCatalog from './cards.json'

import type {
  CardCatalog,
  CardDefinition,
  CardId,
  CardType,
} from '../shared/types'

export const cardCatalog: CardCatalog = rawCatalog

/**
 * Retorna a versão atual do catálogo.
 */
export function getCatalogVersion(): string {
  return cardCatalog.version
}

/**
 * Retorna a quantidade de cartas cadastradas.
 */
export function getCardCount(): number {
  return cardCatalog.cards.length
}

/**
 * Retorna todas as cartas.
 */
export function getAllCards(): readonly CardDefinition[] {
  return cardCatalog.cards
}

/**
 * Busca uma carta pelo ID.
 */
export function getCardById(
  id: CardId,
): CardDefinition | undefined {
  return cardCatalog.cards.find((card) => card.id === id)
}

/**
 * Retorna todas as cartas de determinado tipo.
 */
export function getCardsByType(
  type: CardType,
): readonly CardDefinition[] {
  return cardCatalog.cards.filter(
    (card) => card.type === type,
  )
}
