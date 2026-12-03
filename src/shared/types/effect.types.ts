/**
 * Valores que podem ser armazenados em JSON.
 */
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

/**
 * Definição provisória de um efeito.
 *
 * Será expandida quando implementarmos
 * o motor de efeitos.
 */
export type EffectDefinition = JsonObject
