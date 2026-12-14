import {
  CARD_GLOSSARY,
  normalizeGlossaryName,
  getGlossaryFromEffects,
} from '../../../data/cardGlossary'

import type {
  GlossaryEntry,
} from '../../../data/cardGlossary'

import type { Element } from '../../../shared/types'

// ==================================================
// TIPAGENS
// ==================================================

export type CardTextIcon =
  | 'power'
  | 'resistance'
  | 'saturation'
  | Element

  export type CardTextFormat =
  | 'bold'
  | 'italic'
  | 'underline'
  | 'strikethrough'

  export type CardTextPart = (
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
  ) & {
    readonly format?: CardTextFormat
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
// ICONES DE ELEMENTOS
// ==================================================

const ELEMENT_TOKENS: Record<
  string,
  {
    icon: Element
    label: string
  }
> = {
  '{CRONO}': {
    icon: 'crono',
    label: 'Crono',
  },

  '{TREVAS}': {
    icon: 'darkness',
    label: 'Trevas',
  },

  '{ESCURIDAO}': {
    icon: 'darkness',
    label: 'Trevas',
  },

  '{TERRA}': {
    icon: 'earth',
    label: 'Terra',
  },

  '{FOGO}': {
    icon: 'fire',
    label: 'Fogo',
  },

  '{LUZ}': {
    icon: 'light',
    label: 'Luz',
  },

  '{MENTE}': {
    icon: 'mind',
    label: 'Mente',
  },

  '{NATUREZA}': {
    icon: 'nature',
    label: 'Natureza',
  },

  '{ALMA}': {
    icon: 'soul',
    label: 'Alma',
  },

  '{AGUA}': {
    icon: 'water',
    label: 'Água',
  },

  // Identificadores em ingles

  '{DARKNESS}': {
    icon: 'darkness',
    label: 'Trevas',
  },

  '{EARTH}': {
    icon: 'earth',
    label: 'Terra',
  },

  '{FIRE}': {
    icon: 'fire',
    label: 'Fogo',
  },

  '{LIGHT}': {
    icon: 'light',
    label: 'Luz',
  },

  '{MIND}': {
    icon: 'mind',
    label: 'Mente',
  },

  '{NATURE}': {
    icon: 'nature',
    label: 'Natureza',
  },

  '{SOUL}': {
    icon: 'soul',
    label: 'Alma',
  },

  '{WATER}': {
    icon: 'water',
    label: 'Água',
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

function parseCardTextContent(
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
      const token = value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()

      const icon =
        STAT_TOKENS[token] ??
        ELEMENT_TOKENS[token]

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
// FORMATACAO MANUAL
// ==================================================

export function parseCardText(
  description: string,
): CardTextPart[] {
  const parts: CardTextPart[] = []

  const pattern =
    /\{[^{}\r\n]*\}|(?<!\*)\*\*(?!\*)([\s\S]+?)(?<!\*)\*\*(?!\*)|__([\s\S]+?)__|~~([\s\S]+?)~~|(?<!\*)\*(?!\*)([\s\S]+?)(?<!\*)\*(?!\*)/g

  let cursor = 0

  let match: RegExpExecArray | null

  function appendContent(
    content: string,
    format?: CardTextFormat,
  ) {
    const parsed = parseCardTextContent(content)

    for (const part of parsed) {
      parts.push(
        format
          ? { ...part, format }
          : part,
      )
    }
  }

  while (
    (match = pattern.exec(description)) !== null
  ) {
    let format: CardTextFormat
    let content: string

    if (match[1] !== undefined) {
      format = 'bold'
      content = match[1]
    } else if (match[2] !== undefined) {
      format = 'underline'
      content = match[2]
    } else if (match[3] !== undefined) {
      format = 'strikethrough'
      content = match[3]
    } else if (match[4] !== undefined) {
      format = 'italic'
      content = match[4]
    } else {
      // Preserva marcadores de icones para o parser original.
      continue
    }

    // Texto anterior ao trecho formatado.

    appendContent(
      description.slice(cursor, match.index),
    )

    // Texto com formatacao manual.

    appendContent(content, format)

    cursor = match.index + match[0].length
  }

  // Preserva o restante da descricao.

  appendContent(description.slice(cursor))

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

  for (const part of parseCardTextContent(description)) {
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
