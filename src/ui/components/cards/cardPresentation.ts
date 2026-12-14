import type {
  CardDefinition,
  CardType,
} from '../../../shared/types'

/**
 * Valores atualizados durante uma partida.
 *
 * Se um valor não for informado, utilizamos
 * o atributo original da carta.
 */
export interface CardDisplayValues {
  readonly power?: number
  readonly resistance?: number
  readonly saturation?: number
}

export type StatChange = 'base' | 'buff' | 'debuff'

export interface DisplayStat {
  readonly original: number
  readonly value: number
  readonly change: StatChange
}

// ==================================================
// FRAMES
// ==================================================

const CARD_FRAMES: Record<
  Exclude<CardType, 'aura'>,
  string
> = {
  spell: 'spell.webp',
  reaction: 'reaction.webp',
  equipment: 'equipment.webp',
  item: 'item.webp',
}

export function getCardFrame(
  card: CardDefinition,
): string {
  if (card.type === 'aura') {
    return card.subtype === 'blessing'
      ? 'blessing.webp'
      : 'curse.webp'
  }

  return CARD_FRAMES[card.type]
}

// ==================================================
// NOMES DOS TIPOS
// ==================================================

const CARD_TYPE_LABELS: Record<CardType, string> = {
  spell: 'Magia',
  reaction: 'Reação',
  equipment: 'Equipamento',
  item: 'Item',
  aura: 'Aura',
}

const SUBTYPE_LABELS: Record<string, string> = {
  offensive: 'Ofensiva',
  defensive: 'Defensiva',
  auxiliary: 'Auxiliar',
  blessing: 'Bênção',
  curse: 'Maldição',
  focus: 'Foco',
  helmet: 'Elmo',
  boots: 'Botas',
  accessory: 'Acessório',
}

export function getCardTypeLabel(
  card: CardDefinition,
): string {
  return CARD_TYPE_LABELS[card.type]
}

export function getCardSubtypeLabel(
  card: CardDefinition,
): string {
  if (!card.subtype) {
    return ''
  }

  return SUBTYPE_LABELS[card.subtype] ?? card.subtype
}

// ==================================================
// ATRIBUTOS DINAMICOS
// ==================================================

export function getDisplayStat(
  original: number | undefined,
  current?: number,
  lowerIsBetter = false,
): DisplayStat | undefined {
  if (original === undefined) {
    return undefined
  }

  const value = current ?? original

  let change: StatChange = 'base'

  if (value !== original) {
    const increased = value > original

    const isBuff = lowerIsBetter
      ? !increased
      : increased

    change = isBuff ? 'buff' : 'debuff'
  }

  return {
    original,
    value,
    change,
  }
}

export function getCardDisplayStats(
  card: CardDefinition,
  current?: CardDisplayValues,
) {
  return {
    power: getDisplayStat(
      card.power,
      current?.power,
    ),

    resistance: getDisplayStat(
      card.resistance,
      current?.resistance,
    ),

    saturation: getDisplayStat(
      card.saturation,
      current?.saturation,
      true,
    ),
  }
}
