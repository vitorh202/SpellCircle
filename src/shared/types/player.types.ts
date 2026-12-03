import type { PlayerId } from './common.types'

/**
 * Estado de um jogador dentro da partida.
 */
export interface PlayerState {
  readonly id: PlayerId
}

/**
 * Tipo de controlador de um jogador.
 */
export type PlayerControllerType = 'human' | 'bot'
