import { describe, expect, it } from 'vitest'

import {
  cardCatalog,
  getCatalogVersion,
  getCardCount,
  getAllCards,
  getCardById,
  getCardsByType,
} from './cardCatalog'

describe('SpellCircle - Card Catalog', () => {
  it('deve retornar a versão do catálogo', () => {
    expect(getCatalogVersion()).toBe(cardCatalog.version)
  })

  it('deve retornar a quantidade de cartas', () => {
    expect(getCardCount()).toBe(cardCatalog.cards.length)
  })

  it('deve disponibilizar todas as cartas', () => {
    expect(getAllCards()).toEqual(cardCatalog.cards)
  })

  it('deve retornar undefined para um ID inexistente', () => {
    expect(getCardById(-1)).toBeUndefined()
  })

  it('deve retornar somente cartas do tipo solicitado', () => {
    const spells = getCardsByType('spell')

    expect(
      spells.every((card) => card.type === 'spell'),
    ).toBe(true)
  })

  it('não deve possuir cartas com IDs duplicados', () => {
    const ids = getAllCards().map((card) => card.id)

    expect(new Set(ids).size).toBe(ids.length)
  })
})
