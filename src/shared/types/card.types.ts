import type {
    CardId,
    CardInstanceId,
    Element,
  } from './common.types'
  
  import type { EffectDefinition } from './effect.types'
  
  /**
   * Tipos de cartas.
   */
  export const CARD_TYPES = [
    'magia',
    'reação',
    'equipamento',
    'item',
    'aura',
  ] as const
  
  export type CardType = (typeof CARD_TYPES)[number]
  
  export type AuraSubtype = 'benção' | 'maldição'
  
  /**
   * Atributos originais de uma carta.
   */
  export interface CardAttributes {
    readonly power?: number
    readonly resistance?: number
  }
  
  /**
   * Proíbe atributos de combate em determinados tipos.
   */
  interface WithoutCombatStats {
    readonly power?: never
    readonly resistance?: never
  }
  
  /**
   * Informações comuns a todas as cartas.
   */
  export interface BaseCardDefinition {
    readonly id: CardId
    readonly name: string
    readonly type: CardType
    readonly description: string
    readonly artwork: string
    readonly subtype?: string
    readonly effects: readonly EffectDefinition[]
  }
  
  /**
   * Magia.
   */
  export interface SpellCardDefinition
    extends BaseCardDefinition, CardAttributes {
    readonly type: 'magia'
    readonly element: Element
    readonly saturation: number
  }
  
  /**
   * Reação.
   */
  export interface ReactionCardDefinition
    extends BaseCardDefinition, WithoutCombatStats {
    readonly type: 'reação'
    readonly element: Element
    readonly saturation: number
  }
  
  /**
   * Equipamento.
   *
   * Não possui custo de saturação para equipar.
   */
  export interface EquipmentCardDefinition
    extends BaseCardDefinition, CardAttributes {
    readonly type: 'equipamento'
    readonly subtype: string
    readonly element?: Element
    readonly saturation?: never
  }
  
  /**
   * Item comum.
   */
  export interface ItemCardDefinition
    extends BaseCardDefinition, WithoutCombatStats {
    readonly type: 'item'
    readonly element?: never
    readonly saturation?: never
  }
  
  
  /**
   * Aura: bênção ou maldição.
   */
  export interface AuraCardDefinition
    extends BaseCardDefinition, WithoutCombatStats {
    readonly type: 'aura'
    readonly subtype: AuraSubtype
    readonly element?: never
    readonly saturation?: never
  }
  
  /**
   * Representa qualquer carta oficial do jogo.
   */
  export type CardDefinition =
    | SpellCardDefinition
    | ReactionCardDefinition
    | EquipmentCardDefinition
    | ItemCardDefinition
    | AuraCardDefinition
  
  /**
   * Catálogo oficial de cartas.
   */
  export interface CardCatalog {
    readonly version: string
    readonly cards: readonly CardDefinition[]
  }
  
  /**
   * Cópia individual de uma carta durante o duelo.
   *
   * Será expandida na implementação do motor.
   */
  export interface CardInstance {
    readonly instanceId: CardInstanceId
    readonly cardId: CardId
  }
  