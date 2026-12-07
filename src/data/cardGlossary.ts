import rawGlossary from './keywords.json'

// ==================================================
// TIPAGENS
// ==================================================

export type GlossaryCategory =
  | 'keyword'
  | 'curse'
  | 'blessing'

export interface GlossaryEffectRef {
  readonly field: string
  readonly value: string | number | boolean
}

interface GlossaryEntryInput {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly aliases?: readonly string[]
  readonly effectRefs?: readonly GlossaryEffectRef[]
}

export interface GlossaryEntry extends GlossaryEntryInput {
  readonly category: GlossaryCategory
}

// ==================================================
// CARREGAMENTO DO JSON
// ==================================================

function createEntries(
  entries: readonly GlossaryEntryInput[],
  category: GlossaryCategory,
): GlossaryEntry[] {
  return entries.map((entry) => ({
    ...entry,
    category,
  }))
}

export const CARD_GLOSSARY: readonly GlossaryEntry[] = [
  ...createEntries(rawGlossary.keywords, 'keyword'),
  ...createEntries(rawGlossary.curses, 'curse'),
  ...createEntries(rawGlossary.blessings, 'blessing'),
]

// ==================================================
// NOMES DAS CATEGORIAS
// ==================================================

export const GLOSSARY_CATEGORY_LABELS: Record<
  GlossaryCategory,
  string
> = {
  keyword: 'Palavra-chave',
  curse: 'Maldição',
  blessing: 'Bênção',
}

// ==================================================
// CONSULTAS
// ==================================================

export function getGlossaryEntry(
  id: string,
): GlossaryEntry | undefined {
  return CARD_GLOSSARY.find(
    (entry) => entry.id === id,
  )
}

export function normalizeGlossaryName(
  value: string,
): string {
  return value.toLocaleLowerCase('pt-BR').trim()
}

// ==================================================
// IDENTIFICACAO NOS EFEITOS ESTRUTURADOS
// ==================================================

function matchesEffectReference(
  data: unknown,
  reference: GlossaryEffectRef,
): boolean {
  if (Array.isArray(data)) {
    return data.some((item) =>
      matchesEffectReference(item, reference),
    )
  }

  if (typeof data !== 'object' || data === null) {
    return false
  }

  const object = data as Record<string, unknown>

  if (object[reference.field] === reference.value) {
    return true
  }

  return Object.keys(object).some((key) =>
    matchesEffectReference(
      object[key],
      reference,
    ),
  )
}

export function getGlossaryFromEffects(
  effects: readonly unknown[],
): GlossaryEntry[] {
  return CARD_GLOSSARY.filter((entry) =>
    entry.effectRefs?.some((reference) =>
      matchesEffectReference(effects, reference),
    ),
  )
}
