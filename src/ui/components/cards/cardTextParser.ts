import {
  CARD_GLOSSARY,
  normalizeGlossaryName,
  getGlossaryFromEffects,
} from '../../../data/cardGlossary'

import type {
  GlossaryEntry,
} from '../../../data/cardGlossary'

// ==================================================
// TIPAGENS
// ==================================================

export type CardTextIcon =
  | 'power'
  | 'resistance'
  | 'saturation'

export type CardTextPart =
  | {
      readonly type: 'text'
      readonly value: string
    }
  | {
      readonly type: 'icon'
      readonly icon: CardTextIcon
      readonly label: string
    }
  | {
      readonly type: 'term'
      readonly value: string
      readonly entry: GlossaryEntry
    }

// ==================================================
// ICONES DE ATRIBUTOS
// ==================================================

const STAT_TOKENS: Record<
  string,
  {
    icon: CardTextIcon
    label: string
  }
> = {
  '{POD}': {
    icon: 'power',
    label: 'POD',
  },

  '{RES}': {
    icon: 'resistance',
    label: 'RES',
  },

  '{SAT}': {
    icon: 'saturation',
    label: 'SAT',
  },
}

// ==================================================
// INDEXACAO DO GLOSSARIO
// ==================================================

const glossaryNames = new Map<
  string,
  GlossaryEntry
>()

for (const entry of CARD_GLOSSARY) {
  const names = [
    entry.name,
    ...(entry.aliases ?? []),
  ]

  for (const name of names) {
    const normalized = normalizeGlossaryName(name)

    if (normalized) {
      glossaryNames.set(normalized, entry)
    }
  }
}

// ==================================================
// EXPRESSAO DE BUSCA
// ==================================================

function escapeRegex(value: string): string {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    '\\$&',
  )
}

// Prioriza palavras-chave compostas e mais longas.

const glossaryPattern = Array.from(
  glossaryNames.keys(),
)
  .sort((a, b) => b.length - a.length)
  .map(escapeRegex)
  .join('|')

const markerPattern = String.raw`\{[^{}\r\n]*\}`

const termPattern = glossaryPattern
  ? String.raw`|(?<![\p{L}\p{M}\p{N}_])(?:${glossaryPattern})(?![\p{L}\p{M}\p{N}_])`
  : ''

const tokenPattern =
  markerPattern + termPattern

// ==================================================
// PARSER
// ==================================================

export function parseCardText(
  description: string,
): CardTextPart[] {
  const parts: CardTextPart[] = []

  const matcher = new RegExp(
    tokenPattern,
    'giu',
  )

  let cursor = 0

  function appendText(value: string) {
    if (!value) {
      return
    }

    const previous = parts[parts.length - 1]

    if (previous?.type === 'text') {
      parts[parts.length - 1] = {
        type: 'text',
        value: previous.value + value,
      }

      return
    }

    parts.push({
      type: 'text',
      value,
    })
  }

  let match: RegExpExecArray | null

  while ((match = matcher.exec(description)) !== null) {
    const value = match[0]

    // Texto anterior ao marcador encontrado.

    appendText(
      description.slice(cursor, match.index),
    )

    // Icones de atributos.

    if (value.startsWith('{')) {
      const icon = STAT_TOKENS[value.toUpperCase()]

      if (icon) {
        parts.push({
          type: 'icon',
          ...icon,
        })
      } else {
        appendText(value)
      }
    } else {
      // Palavras-chave, maldicoes e bencaos.

      const entry = glossaryNames.get(
        normalizeGlossaryName(value),
      )

      if (entry) {
        parts.push({
          type: 'term',
          value,
          entry,
        })
      } else {
        appendText(value)
      }
    }

    cursor = match.index + value.length
  }

  appendText(description.slice(cursor))

  return parts
}

// ==================================================
// GLOSSARIO DE UMA CARTA
// ==================================================

export function getCardGlossary(
  description: string,
  effects: readonly unknown[] = [],
): GlossaryEntry[] {
  const found = new Map<string, GlossaryEntry>()

  // Identifica os termos escritos na descricao.

  for (const part of parseCardText(description)) {
    if (part.type === 'term') {
      found.set(part.entry.id, part.entry)
    }
  }

  // Identifica os termos pelos efeitos estruturados.

  for (const entry of getGlossaryFromEffects(effects)) {
    found.set(entry.id, entry)
  }

  // Retorna cada mecanica apenas uma vez.

  return Array.from(found.values())
}
