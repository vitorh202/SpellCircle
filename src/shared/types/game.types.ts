import type { GameRevision } from './common.types'
import type { PlayerState } from './player.types'

/**
 * Estado atual da implementação da partida.
 *
 * Outros estados serão adicionados quando
 * implementarmos o ciclo completo do duelo.
 */
export type GameStatus = 'created'

/**
 * Modos de jogo disponíveis.
 */
export type GameMode = 'singleplayer' | 'multiplayer'

/**
 * Estado central de uma partida.
 */
export interface GameState {
  revision: GameRevision
  status: GameStatus
  players: [PlayerState, PlayerState]
}
