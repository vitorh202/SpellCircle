export interface PlayerState {
    id: string
  }
  
  export interface GameState {
    revision: number
    status: 'created'
    players: [PlayerState, PlayerState]
  }
  
  export function createGameState(
    playerIds: readonly [string, string],
  ): GameState {
    const [playerOne, playerTwo] = playerIds
  
    if (
      !playerOne.trim() ||
      !playerTwo.trim() ||
      playerOne === playerTwo
    ) {
      throw new Error('Os jogadores devem possuir IDs válidos e distintos.')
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