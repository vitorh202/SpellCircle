import {
    describe,
    expectTypeOf,
    it,
  } from 'vitest'
  
  import type {
    SpellCardDefinition,
    ReactionCardDefinition,
    EquipmentCardDefinition,
    ItemCardDefinition,
    AuraCardDefinition,
  } from './card.types'
  
  describe('SpellCircle - Card Types', () => {
    it('magias devem possuir custo de saturação', () => {
      expectTypeOf<
        SpellCardDefinition['saturation']
      >().toEqualTypeOf<number>()
    })
  
    it('reações não devem possuir POD ou RES', () => {
      expectTypeOf<
        ReactionCardDefinition['power']
      >().toEqualTypeOf<never>()
  
      expectTypeOf<
        ReactionCardDefinition['resistance']
      >().toEqualTypeOf<never>()
    })
  
    it('equipamentos não devem possuir custo para equipar', () => {
      expectTypeOf<
        EquipmentCardDefinition['saturation']
      >().toEqualTypeOf<never>()
    })
  
    it('itens não devem possuir custo de saturação', () => {
      expectTypeOf<
        ItemCardDefinition['saturation']
      >().toEqualTypeOf<never>()
    })
  
    it('auras devem ser bênçãos ou maldições', () => {
      expectTypeOf<
        AuraCardDefinition['subtype']
      >().toEqualTypeOf<'benção' | 'maldição'>()
    })
  })
  