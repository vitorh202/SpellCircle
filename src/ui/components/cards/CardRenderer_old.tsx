import { useState } from 'react'
import CardDescription from './CardDescription'

import type { CardDefinition } from '../../../shared/types'

import {
  getArtworkPath,
  getFramePath,
  getElementIconPath,
  getStatIconPath,
} from '../../../shared/utils/assetPaths'

import {
  ASSET_FALLBACKS,
} from '../../../shared/constants/assets'

import {
  getCardFrame,
  getCardTypeLabel,
  getCardSubtypeLabel,
  getCardDisplayStats,
} from './cardPresentation'

import type {
  CardDisplayValues,
  DisplayStat,
} from './cardPresentation'

import './CardRenderer.css'

// ==================================================
// PROPRIEDADES
// ==================================================

export interface CardRendererProps {
  readonly card: CardDefinition
  readonly currentValues?: CardDisplayValues
  readonly className?: string
  readonly eager?: boolean
}

// ==================================================
// CARREGAMENTO DE IMAGENS
// ==================================================

interface CardImageProps {
  src: string
  className: string
  alt?: string
  fallback?: string
  eager?: boolean
}

function CardImage({
  src,
  className,
  alt = '',
  fallback,
  eager = false,
}: CardImageProps) {
  const [attempt, setAttempt] = useState(0)

  const imageSrc =
    attempt === 0
      ? src
      : attempt === 1
        ? fallback
        : undefined

  if (!imageSrc) {
    return null
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      draggable={false}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setAttempt((value) => value + 1)}
    />
  )
}

// ==================================================
// ATRIBUTOS
// ==================================================

type StatKind =
  | 'power'
  | 'resistance'
  | 'saturation'

interface StatBadgeProps {
  kind: StatKind
  display: DisplayStat
}


const STAT_LABELS: Record<StatKind, string> = {
  power: 'POD',
  resistance: 'RES',
  saturation: 'SAT',
}

function StatBadge({
  kind,
  display,
}: StatBadgeProps) {
  const label = STAT_LABELS[kind]

  const tooltip =
    `${label}: ${display.value} ` +
    `(Original: ${display.original})`

  return (
    <div
      className={[
        'sc-card__stat',
        `sc-card__stat--${kind}`,
        `sc-card__stat--${display.change}`,
      ].join(' ')}
      title={tooltip}
    >
      <span className="sc-card__stat-number">
        {display.value}
      </span>

      <span className="sc-card__sr-only">
        {tooltip}
      </span>
    </div>
  )
}

interface NullStatBadgeProps {
  readonly kind: 'power' | 'resistance'
}

function NullStatBadge({
  kind,
}: NullStatBadgeProps) {
  return (
    <img
      src={getStatIconPath('null.png')}
      alt={kind === 'power' ? 'Sem POD' : 'Sem RES'}
      draggable={false}
      className={[
        'sc-card__null-stat',
        `sc-card__null-stat--${kind}`,
      ].join(' ')}
    />
  )
}

// ==================================================
// RENDERIZADOR PRINCIPAL
// ==================================================

export default function CardRenderer({
  card,
  currentValues,
  className = '',
  eager = false,
}: CardRendererProps) {
  const frame = getCardFrame(card)

  const typeLabel = getCardTypeLabel(card)
  const subtypeLabel = getCardSubtypeLabel(card)

  const fullTypeLabel = subtypeLabel
  ? `${typeLabel} — ${subtypeLabel}`
  : typeLabel

  const typeFontSize = Math.min(
    7.2,
    160 / fullTypeLabel.length,
  )

  const stats = getCardDisplayStats(
    card,
    currentValues,
  )

  const artworkPath = getArtworkPath(card.artwork)

  const framePath = getFramePath(frame)

  return (
    <article
      className={[
        'sc-card',
        `sc-card--${card.type}`,
        card.type === 'aura'
          ? `sc-card--${card.subtype}`
          : '',
        className,
      ].filter(Boolean).join(' ')}
      aria-label={card.name}
    >
      {/* CAMADA 1 - Arte da carta */}

      <div className="sc-card__artwork">
        <span className="sc-card__art-placeholder">
          Arte indisponível
        </span>

        <CardImage
          key={artworkPath}
          src={artworkPath}
          fallback={ASSET_FALLBACKS.ARTWORK}
          alt={`Arte de ${card.name}`}
          className="sc-card__artwork-image"
          eager={eager}
        />
      </div>

      {/* CAMADA 2 - Frame */}

      <CardImage
        key={framePath}
        src={framePath}
        className="sc-card__frame"
        eager={eager}
      />

      {/* CAMADA 3 - Nome */}

      <h3 className="sc-card__name">
        {card.name}
      </h3>

      {/* Custo de saturacao */}

      {stats.saturation !== undefined && (
        <StatBadge
          kind="saturation"
          display={stats.saturation}
        />
      )}

      {/* Tipo e subtipo */}

      <div className="sc-card__type">
        <span style={{ fontSize: `${typeFontSize}cqw` }}>
          {fullTypeLabel}
        </span>
      </div>

      {/* Elemento */}

      {card.element !== undefined && (
        <div
          className="sc-card__element"
          title={card.element}
        >
          <CardImage
            key={card.element}
            src={getElementIconPath(
              `${card.element}.png`,
            )}
            alt={card.element}
            className="sc-card__element-icon"
            eager={eager}
          />
        </div>
      )}

      {/* Descricao */}

      <CardDescription description={card.description} />

      {/* Poder e resistencia */}

      {(card.type === 'spell' ||
  card.type === 'equipment') && (
    <div className="sc-card__stats">

      {/* POD */}

      {stats.power !== undefined ? (
        <StatBadge
          kind="power"
          display={stats.power}
        />
      ) : (
        <NullStatBadge kind="power" />
      )}

      {/* RES */}

      {stats.resistance !== undefined ? (
        <StatBadge
          kind="resistance"
          display={stats.resistance}
        />
      ) : (
        <NullStatBadge kind="resistance" />
      )}

    </div>
)}

    </article>
  )
}
