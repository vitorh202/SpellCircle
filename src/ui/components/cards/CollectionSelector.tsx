import {
  Layers,
  LibraryBig,
  BookOpen,
  Check,
} from 'lucide-react'

import type { CardDefinition } from '../../../shared/types'

import {
  getCollectionSummaries,
  getUnassignedCardCount,
} from '../../../data/cardCollections'

import {
  getCollectionImagePath,
} from '../../../shared/utils/assetPaths'

import type {
  CardFilters,
} from '../../../shared/utils/cardQuery'

type CollectionValue = CardFilters['collection']

// ==================================================
// QUADRO INDIVIDUAL
// ==================================================

interface CollectionTileProps {
  readonly name: string
  readonly count: number
  readonly image?: string | undefined
  readonly description?: string | undefined
  readonly selected: boolean
  readonly all?: boolean
  readonly onClick: () => void
}

function CollectionTile({
  name,
  count,
  image,
  description,
  selected,
  all = false,
  onClick,
}: CollectionTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      title={description ?? name}
      className={[
        'group relative w-full overflow-hidden',
        'rounded-xl border-2 text-left',
        'transition-all duration-200',
        'focus-visible:outline-2',
        'focus-visible:outline-violet-400',

        selected
          ? 'border-violet-400 bg-violet-500/10'
          : 'border-white/10 bg-[#151925] hover:border-violet-500/50',
      ].join(' ')}
    >
      {/* IMAGEM DA COLECAO */}

      <div
        className="relative flex aspect-video
          items-center justify-center overflow-hidden
          bg-linear-to-br from-violet-950
          via-[#29213e] to-[#10131e]"
      >
        {/* Fundo provisório */}

        {all ? (
          <Layers
            size={48}
            className="text-violet-300/60"
          />
        ) : (
          <BookOpen
            size={48}
            className="text-violet-300/40"
          />
        )}

        {/* Imagem personalizada */}

        {image && (
          <img
            key={image}
            src={getCollectionImagePath(image)}
            alt=""
            loading="lazy"
            draggable={false}
            onError={(event) => {
              event.currentTarget.style.visibility =
                'hidden'
            }}
            className="absolute inset-0 h-full w-full
              object-cover transition-transform
              duration-300
              motion-safe:group-hover:scale-105"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0
            bg-linear-to-t from-black/40 to-transparent"
        />

        {/* INDICADOR DE SELECAO */}

        {selected && (
          <div
            className="absolute top-2 right-2 flex
              h-7 w-7 items-center justify-center
              rounded-full bg-violet-500
              text-white shadow-lg"
          >
            <Check size={17} strokeWidth={3} />
          </div>
        )}
      </div>

      {/* INFORMACOES */}

      <div className="space-y-1 p-3">
        <p
          className="truncate text-sm
            font-semibold text-white"
        >
          {name}
        </p>

        <p className="text-xs text-slate-400">
          {count}{' '}
          {count === 1 ? 'carta' : 'cartas'}
        </p>
      </div>
    </button>
  )
}

// ==================================================
// SELETOR DE COLECOES
// ==================================================

interface CollectionSelectorProps {
  readonly cards: readonly CardDefinition[]
  readonly value: CollectionValue
  readonly onChange: (
    value: CollectionValue,
  ) => void
}

export default function CollectionSelector({
  cards,
  value,
  onChange,
}: CollectionSelectorProps) {
  const collections = getCollectionSummaries(cards)

  const unassignedCount =
    getUnassignedCardCount(cards)

  return (
    <section className="space-y-3">
      {/* CABECALHO */}

      <div className="flex items-center gap-2">
        <LibraryBig
          size={19}
          className="text-violet-400"
        />

        <h2 className="font-semibold text-white">
          Coleções
        </h2>
      </div>

      {/* GRADE DE COLECOES */}

      <div
        className="grid grid-cols-2 gap-3
          md:grid-cols-3
          xl:grid-cols-4
          2xl:grid-cols-5"
      >
        <CollectionTile
          name="Todas as cartas"
          count={cards.length}
          selected={value === undefined}
          all
          onClick={() => onChange(undefined)}
        />

        {collections.map((collection) => (
          <CollectionTile
            key={collection.id}
            name={collection.name}
            description={collection.description}
            image={collection.image}
            count={collection.count}
            selected={value === collection.id}
            onClick={() => onChange(collection.id)}
          />
        ))}

        {unassignedCount > 0 && (
          <CollectionTile
            name="Sem coleção"
            count={unassignedCount}
            selected={value === null}
            onClick={() => onChange(null)}
          />
        )}
      </div>
    </section>
  )
}
