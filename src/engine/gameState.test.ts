import { describe, expect, it } from 'vitest'
import { createGameState } from './gameState'

describe('SpellCircle - Game State', () => {
  it('deve criar uma partida com dois jogadores', () => {
    const game = createGameState([
      'player_1',
      'player_2',
    ])

    expect(game.players).toHaveLength(2)
    expect(game.players[0].id).toBe('player_1')
    expect(game.players[1].id).toBe('player_2')
  })

  it('deve iniciar com a revisão zero', () => {
    const game = createGameState([
      'player_1',
      'player_2',
    ])

    expect(game.revision).toBe(0)
    expect(game.status).toBe('created')
  })

  it('deve rejeitar jogadores com IDs iguais', () => {
    expect(() =>
      createGameState(['player_1', 'player_1']),
    ).toThrow()
  })

  it('deve rejeitar IDs vazios', () => {
    expect(() =>
      createGameState(['', 'player_2']),
    ).toThrow()
  })

  it('deve criar partidas independentes', () => {
    const gameOne = createGameState(['a', 'b'])
    const gameTwo = createGameState(['c', 'd'])

    gameOne.revision = 5

    expect(gameTwo.revision).toBe(0)
  })
})