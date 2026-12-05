/**
 * Identificador de uma carta no catálogo oficial.
 */
export type CardId = number

/**
 * Identificador de uma cópia específica de uma carta
 * dentro de uma partida.
 */
export type CardInstanceId = string

export type PlayerId = string

export type DeckId = string

export type GameId = string

export type RoomId = string

/**
 * Valor numérico utilizado na revisão de uma partida.
 */
export type GameRevision = number

/**
 * Elementos iniciais do SpellCircle.
 */
export const ELEMENTS = [
  'crono',
  'darkness',
  'earth',
  'fire',
  'light',
  'mind',
  'nature',
  'soul',
  'water',
] as const

export type Element = (typeof ELEMENTS)[number]

/**
 * Atributos fundamentais do jogo.
 */
export type CardStat = 'power' | 'resistance'

export type ResourceStat = 'saturation'
