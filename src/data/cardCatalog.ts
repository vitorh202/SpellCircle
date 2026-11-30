import rawCatalog from './cards.json'

interface CardCatalog {
  readonly version: string
  readonly cards: readonly unknown[]
}

export const cardCatalog: CardCatalog = rawCatalog

export function getCatalogVersion(): string {
  return cardCatalog.version
}

export function getCardCount(): number {
  return cardCatalog.cards.length
}