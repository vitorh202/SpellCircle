import { useState } from 'react'

import { Link } from 'react-router-dom'

import {
  ArrowLeft,
  RotateCcw,
} from 'lucide-react'

import { CardRenderer } from '../components/cards'
import { ELEMENTS } from '../../shared/types'

import type {
  CardDefinition,
} from '../../shared/types'

// ==================================================
// CARTAS EXCLUSIVAS PARA TESTE VISUAL
// ==================================================

const baseCard = {
  artwork: '0001.webp',
  effects: [],
}

const previewCards: readonly CardDefinition[] = [
  {
    ...baseCard,
    id: 1,
    name: 'Chama Arcana',
    type: 'magia',
    subtype: 'offensive',
    element: 'fire',
    saturation: 2,
    power: 4,
    description:
      'Acertar: aplica 1 Queimando ao adversário.',
  },
  {
    ...baseCard,
    id: 2,
    name: 'Barreira Aquática',
    type: 'magia',
    subtype: 'defensive',
    element: 'water',
    saturation: 2,
    resistance: 4,
    description:
      'Proteger: recupera 1 ponto de vida.',
  },
  {
    ...baseCard,
    id: 3,
    name: 'Reflexo Arcano',
    type: 'reação',
    element: 'light',
    saturation: 1,
    description:
      'A magia recebe +2 {POD}.',
  },
  {
    ...baseCard,
    id: 4,
    name: 'Cajado das Chamas',
    type: 'equipamento',
    subtype: 'focus',
    power: 3,
    resistance: 2,
    description:
      'Exaurir: causa 2 de dano ao adversário.',
  },
  {
    ...baseCard,
    id: 5,
    name: 'Cristal Arcano',
    type: 'item',
    description:
      'Reduz sua saturação em 1.',
  },
  {
    ...baseCard,
    id: 6,
    name: 'Poção de Cura',
    type: 'item',
    description:
      'Recupera 3 pontos de vida.',
  },
  {
    ...baseCard,
    id: 7,
    name: 'Bênção da Luz',
    type: 'aura',
    subtype: 'benção',
    description:
      'Suas magias recebem +1 {RES}.',
  },
  {
    ...baseCard,
    id: 8,
    name: 'Maldição Abissal',
    type: 'aura',
    subtype: 'maldição',
    description:
      'As magias do adversário perdem 1 {POD}.',
  },
]

const elementPreviewCards: readonly CardDefinition[] =
  ELEMENTS.map((element, index) => ({
    ...baseCard,

    id: 100 + index,

    name: `Magia de ${element}`,

    type: 'magia',
    subtype: 'offensive',

    element,

    saturation: 2,
    power: 4,

    description:
      'Recebe +2 {POD}, +1 {RES} e reduz 1 {SAT}.',
  }))

// ==================================================
// TELA DE TESTES
// ==================================================

export default function CardPreviewScreen() {
  const [cardWidth, setCardWidth] = useState(220)

  const [powerModifier, setPowerModifier] =
    useState(0)

  const [resistanceModifier, setResistanceModifier] =
    useState(0)

  const [saturationModifier, setSaturationModifier] =
    useState(0)

  function resetModifiers() {
    setPowerModifier(0)
    setResistanceModifier(0)
    setSaturationModifier(0)
  }

  return (
    <main className="min-h-screen bg-[#0b0d14] p-6">

      <div className="mx-auto max-w-7xl space-y-8">

        <Link
          to="/"
          className="inline-flex items-center gap-2
            text-sm text-violet-400
            hover:text-violet-300"
        >
          <ArrowLeft size={18} />
          Voltar ao menu
        </Link>

        <header>
          <h1 className="text-3xl font-bold text-white">
            CardRenderer
          </h1>

          <p className="mt-2 text-slate-400">
            Laboratório de renderização de cartas.
          </p>
        </header>

        {/* PAINEL DE CONTROLE */}

        <section
          className="grid gap-5 rounded-xl
            border border-white/10 bg-[#151925]
            p-5 md:grid-cols-2 xl:grid-cols-4"
        >
          <label className="space-y-2">
            <span className="text-sm text-slate-300">
              Largura: {cardWidth}px
            </span>

            <input
              type="range"
              min={100}
              max={434}
              value={cardWidth}
              onChange={(event) =>
                setCardWidth(Number(event.target.value))
              }
              className="block w-full accent-violet-500"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-slate-300">
              Modificador de POD: {powerModifier}
            </span>

            <input
              type="range"
              min={-5}
              max={5}
              value={powerModifier}
              onChange={(event) =>
                setPowerModifier(Number(event.target.value))
              }
              className="block w-full accent-red-500"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-slate-300">
              Modificador de RES: {resistanceModifier}
            </span>

            <input
              type="range"
              min={-5}
              max={5}
              value={resistanceModifier}
              onChange={(event) =>
                setResistanceModifier(
                  Number(event.target.value),
                )
              }
              className="block w-full accent-blue-500"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm text-slate-300">
              Modificador de SAT: {saturationModifier}
            </span>

            <input
              type="range"
              min={-3}
              max={3}
              value={saturationModifier}
              onChange={(event) =>
                setSaturationModifier(
                  Number(event.target.value),
                )
              }
              className="block w-full accent-violet-500"
            />
          </label>

          <button
            type="button"
            onClick={resetModifiers}
            className="inline-flex items-center
              justify-center gap-2 rounded-lg
              bg-slate-800 px-4 py-3 text-sm
              text-white hover:bg-slate-700"
          >
            <RotateCcw size={16} />
            Restaurar atributos
          </button>
        </section>

        {/* VISUALIZACAO DAS CARTAS */}

        <section
          className="flex flex-wrap
            items-start justify-center gap-6"
        >
         {[...previewCards, ...elementPreviewCards].map((card) => (
            <div
              key={card.id}
              style={{ width: cardWidth }}
              className="max-w-full space-y-3"
            >
              <CardRenderer
                card={card}
                currentValues={{
                  ...(card.power !== undefined && {
                    power: Math.max(
                      0,
                      card.power + powerModifier,
                    ),
                  }),

                  ...(card.resistance !== undefined && {
                    resistance: Math.max(
                      0,
                      card.resistance + resistanceModifier,
                    ),
                  }),

                  ...(card.saturation !== undefined && {
                    saturation: Math.max(
                      0,
                      card.saturation + saturationModifier,
                    ),
                  }),
                }}
              />

              <div className="text-center">
                <p className="text-sm text-slate-300">
                  {card.name}
                </p>

                <p className="text-xs text-slate-500">
                  ID: {card.id} | {card.type}
                </p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}
