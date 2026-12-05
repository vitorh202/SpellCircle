import type { CardStat } from './common.types'

// ==================================================
// JSON
// ==================================================

export type JsonPrimitive =
  | string
  | number
  | boolean
  | null

export type JsonValue =
  | JsonPrimitive
  | JsonObject
  | readonly JsonValue[]

export interface JsonObject {
  readonly [key: string]: JsonValue
}

// ==================================================
// GATILHOS
// ==================================================

export type EffectTrigger =
  | 'on_activate'
  | 'on_hit'
  | 'on_protect'
  | 'activated'
  | 'on_equip'
  | 'on_destroyed'
  | 'on_turn_start'
  | 'on_turn_end'
  | 'after_damage_calculation'
  | 'continuous'

// ==================================================
// ALVOS
// ==================================================

export type PlayerTarget =
  | 'controller'
  | 'opponent'

export type CardTarget =
  | 'source'
  | 'attack_card'
  | 'defense_card'

// ==================================================
// ATRIBUTOS
// ==================================================

export type PlayerStat =
  | 'life'
  | 'saturation'
  | 'saturation_capacity'

// ==================================================
// VALORES DE EVENTOS
// ==================================================

export type EventValueKey =
  | 'damage_dealt'
  | 'damage_prevented'
  | 'excess_defense'

// ==================================================
// OPERACOES MATEMATICAS
// ==================================================

export type CalculationOperator =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'min'
  | 'max'

// ==================================================
// VALORES FIXOS E DINAMICOS
// ==================================================

export type NumericValue =
  | number
  | {
      readonly type: 'player_stat'
      readonly target: PlayerTarget
      readonly stat: PlayerStat
    }
  | {
      readonly type: 'card_stat'
      readonly target: CardTarget
      readonly stat: CardStat
    }
  | {
      readonly type: 'event_value'
      readonly key: EventValueKey
    }
  | {
      readonly type: 'calculation'
      readonly operator: CalculationOperator
      readonly left: NumericValue
      readonly right: NumericValue
    }

// ==================================================
// COMPARACOES
// ==================================================

export type ComparisonOperator =
  | 'eq'
  | 'neq'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'

// ==================================================
// CONDICOES
// ==================================================

export type EffectCondition =
  | {
      readonly type: 'compare'
      readonly left: NumericValue
      readonly operator: ComparisonOperator
      readonly right: NumericValue
    }
  | {
      readonly type: 'has_status'
      readonly target: PlayerTarget
      readonly statusId: string
    }
  | {
      readonly type: 'all' | 'any'
      readonly conditions: readonly [
        EffectCondition,
        ...EffectCondition[],
      ]
    }
  | {
      readonly type: 'not'
      readonly condition: EffectCondition
    }

// ==================================================
// DURACAO
// ==================================================

export type EffectDuration =
  | 'end_of_turn'
  | 'start_of_controller_next_turn'
  | 'while_source_active'
  | 'permanent'

// ==================================================
// CUSTOS ADICIONAIS
// ==================================================

export interface EffectCost {
  readonly saturation?: number
  readonly exhaust?: boolean
}

// ==================================================
// ACOES
// ==================================================

export interface ModifyStatAction {
  readonly type: 'modify_stat'
  readonly target: CardTarget
  readonly stat: CardStat
  readonly amount: NumericValue
  readonly duration: EffectDuration
}

export type EffectAction =
  | {
      readonly type:
        | 'damage'
        | 'heal'
        | 'draw'
        | 'modify_saturation'
      readonly target: PlayerTarget
      readonly amount: NumericValue
    }
  | ModifyStatAction
  | {
      readonly type: 'apply_status'
      readonly target: PlayerTarget
      readonly statusId: string
      readonly amount: NumericValue
      readonly duration?: EffectDuration
    }
  | {
      readonly type: 'remove_status'
      readonly target: PlayerTarget
      readonly statusId: string
    }
  | {
      readonly type: 'destroy_card'
      readonly target: CardTarget
    }

// ==================================================
// EFEITOS CONTINUOS
// ==================================================

export type ContinuousModifier =
  ModifyStatAction & {
    readonly duration: 'while_source_active'
  }

// ==================================================
// DEFINICAO FINAL DO EFEITO
// ==================================================

interface BaseEffectDefinition {
  readonly condition?: EffectCondition

  readonly actions: readonly [
    EffectAction,
    ...EffectAction[],
  ]
}

export type EffectDefinition =
  | (BaseEffectDefinition & {
      readonly trigger: 'activated'
      readonly cost?: EffectCost
    })
  | (BaseEffectDefinition & {
      readonly trigger: 'continuous'
      readonly cost?: never
      readonly actions: readonly [
        ContinuousModifier,
        ...ContinuousModifier[],
      ]
    })
  | (BaseEffectDefinition & {
      readonly trigger: Exclude<
        EffectTrigger,
        'activated' | 'continuous'
      >
      readonly cost?: never
    })
