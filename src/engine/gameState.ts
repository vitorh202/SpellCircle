import type {
  GameState,
  PlayerId,
} from '../shared/types'

export type {
  GameState,
  PlayerState,
} from '../shared/types'

/**
 * Cria o estado inicial de uma partida.
 */
export function createGameState(
  playerIds: readonly [PlayerId, PlayerId],
): GameState {
  const [playerOne, playerTwo] = playerIds

  if (
    !playerOne.trim() ||
    !playerTwo.trim() ||
    playerOne === playerTwo
  ) {
    throw new Error(
      'Os jogadores devem possuir IDs válidos e distintos.',
    )
  }

  return {
    revision: 0,
    status: 'created',

    players: [
      {
        id: playerOne,
      },
      {
        id: playerTwo,
      },
    ],
  }
}
