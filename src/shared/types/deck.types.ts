import type { CardId, DeckId } from './common.types'

/**
 * Carta e quantidade de cópias no deck.
 */
export interface DeckEntry {
  readonly id: CardId
  readonly quantity: number
}

/**
 * Estrutura utilizada na importação e exportação.
 */
export interface DeckDefinition {
  readonly version: number
  readonly name: string
  readonly cards: readonly DeckEntry[]
}

/**
 * Deck armazenado localmente pelo jogador.
 */
export interface SavedDeck extends DeckDefinition {
  readonly id: DeckId
}

/**
 * Problema encontrado durante a validação.
 */
export interface DeckValidationIssue {
  readonly code: string
  readonly message: string
  readonly cardId?: CardId
}

/**
 * Resultado da validação de um deck.
 */
export interface DeckValidationResult {
  readonly valid: boolean
  readonly issues: readonly DeckValidationIssue[]
}
