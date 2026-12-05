import Ajv from 'ajv'

import rawCatalog from './cards.json'
import catalogSchema from './cards.schema.json'

import type {
  CardCatalog,
  CardDefinition,
  CardId,
  CardType,
} from '../shared/types'

// ==================================================
// VALIDACAO
// ==================================================

export function loadCatalog(data: unknown): CardCatalog {
  const ajv = new Ajv({
    allErrors: true,
  })

  const validate = ajv.compile<CardCatalog>(catalogSchema)

  if (!validate(data)) {
    const details = (validate.errors ?? [])
      .map((error) => {
        const path = error.instancePath || '/'

        return `${path}: ${error.message}`
      })
      .join('\n')

    throw new Error(
      `Catálogo de cartas inválido:\n${details}`,
    )
  }

  const ids = new Set<CardId>()

  for (const card of data.cards) {
    if (ids.has(card.id)) {
      throw new Error(
        `ID de carta duplicado: ${card.id} (${card.name})`,
      )
    }

    ids.add(card.id)
  }

  return data
}

// ==================================================
// CARREGAMENTO SEGURO
// ==================================================

type CatalogLoadResult =
  | {
      ok: true
      catalog: CardCatalog
    }
  | {
      ok: false
      error: string
    }

function initializeCatalog(): CatalogLoadResult {
  try {
    return {
      ok: true,
      catalog: loadCatalog(rawCatalog),
    }
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : String(error)

    console.error(
      '[SpellCircle] Falha no catálogo:',
      error,
    )

    return {
      ok: false,
      error: message,
    }
  }
}

const catalogResult = initializeCatalog()

export const cardCatalog: CardCatalog =
  catalogResult.ok
    ? catalogResult.catalog
    : {
        version: 'indisponível',
        cards: [],
      }

// ==================================================
// CONSULTAS
// ==================================================

export function getCatalogError(): string | null {
  return catalogResult.ok === false
    ? catalogResult.error
    : null
}

export function getCatalogVersion(): string {
  return cardCatalog.version
}

export function getCardCount(): number {
  return cardCatalog.cards.length
}

export function getAllCards(): readonly CardDefinition[] {
  return cardCatalog.cards
}

export function getCardById(
  id: CardId,
): CardDefinition | undefined {
  return cardCatalog.cards.find(
    (card) => card.id === id,
  )
}

export function getCardsByType(
  type: CardType,
): readonly CardDefinition[] {
  return cardCatalog.cards.filter(
    (card) => card.type === type,
  )
}
