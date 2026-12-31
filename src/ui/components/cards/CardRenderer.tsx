import { useLayoutEffect, useRef, useState } from 'react'

import CardDescription from './CardDescription'

import type { CardDefinition } from '../../../shared/types'

import {
  getArtworkPath,
  getElementIconPath,
  getStatIconPath,
} from '../../../shared/utils/assetPaths'

import { ASSET_FALLBACKS } from '../../../shared/constants/assets'

import {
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
// ASSETS DA NOVA FRAME
// ==================================================

type FrameColor = 'blue' | 'purple' | 'brown' | 'gray' | 'green' | 'red'

interface CardVisuals {
  frame: string
  color: FrameColor
}

// Os novos assets ficam na pasta public. Os caminhos
// respeitam o BASE_URL configurado no Vite.
function publicAsset(path: string): string {
  return `${import.meta.env.BASE_URL}${path}`
}

function getCardVisuals(card: CardDefinition): CardVisuals {
  switch (card.type) {
    case 'spell':
      return { frame: 'spell', color: 'blue' }

    case 'reaction':
      return { frame: 'reaction', color: 'purple' }

    case 'equipment':
      return { frame: 'equipment', color: 'brown' }

    case 'aura':
      return card.subtype === 'blessing'
        ? { frame: 'blessing', color: 'green' }
        : { frame: 'curse', color: 'red' }

    default:
      // Itens e consumiveis compartilham a frame cinza.
      return { frame: 'item', color: 'gray' }
  }
}

function getCirclePath(color: FrameColor): string {
  return publicAsset(`icons/circles/${color}.webp`)
}

function getWatermarkPath(element: string): string {
  return publicAsset(`icons/watermarks/${element}.webp`)
}

const SATURATION_CRYSTAL_PATH = publicAsset('icons/stats/crystal-blue.webp')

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
// AUTOAJUSTE DO NOME E DO TIPO
// ==================================================

// Mantem a fonte definida no CSS quando o texto cabe.
// Reduz somente quando necessario. O CardDescription
// continua sendo responsavel pelo ajuste dos efeitos.
function fitLabel(box: HTMLElement | null): void {
  const label = box?.firstElementChild as HTMLElement | null | undefined

  if (!box || !label || !box.clientWidth || !box.clientHeight) {
    return
  }

  label.style.fontSize = ''

  const maxSize = Number.parseFloat(
    window.getComputedStyle(label).fontSize,
  )

  if (!Number.isFinite(maxSize) || maxSize <= 0) {
    return
  }

  const fits = () =>
    label.scrollWidth <= box.clientWidth &&
    label.scrollHeight <= box.clientHeight

  if (fits()) {
    return
  }

  let low = maxSize * 0.35
  let high = maxSize
  let best = low

  for (let attempt = 0; attempt < 9; attempt++) {
    const size = (low + high) / 2
    label.style.fontSize = `${size}px`

    if (fits()) {
      best = size
      low = size
    } else {
      high = size
    }
  }

  label.style.fontSize = `${best}px`
}

// ==================================================
// ATRIBUTOS
// ==================================================

type StatKind = 'power' | 'resistance' | 'saturation'

interface StatBadgeProps {
  kind: StatKind
  display: DisplayStat
  circlePath: string
  eager?: boolean
}

const STAT_LABELS: Record<StatKind, string> = {
  power: 'POD',
  resistance: 'RES',
  saturation: 'SAT',
}

function StatBadge({
  kind,
  display,
  circlePath,
  eager = false,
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
      {kind === 'saturation' ? (
        <CardImage
          key={SATURATION_CRYSTAL_PATH}
          src={SATURATION_CRYSTAL_PATH}
          className="sc-card__stat-crystal"
          eager={eager}
        />
      ) : (
        <>
          <CardImage
            key={circlePath}
            src={circlePath}
            className="sc-card__circle"
            eager={eager}
          />

          <CardImage
            key={kind}
            src={getStatIconPath(`${kind}.png`)}
            className="sc-card__stat-icon"
            eager={eager}
          />
        </>
      )}

      <span
        className="sc-card__stat-number"
        data-compact={String(display.value).length > 2}
        aria-hidden="true"
      >
        {display.value}
      </span>

      <span className="sc-card__sr-only">
        {tooltip}
      </span>
    </div>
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
  const cardRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const typeRef = useRef<HTMLDivElement>(null)

  const visuals = getCardVisuals(card)

  const typeLabel = getCardTypeLabel(card)
  const subtypeLabel = getCardSubtypeLabel(card)

  const fullTypeLabel = subtypeLabel
    ? `${typeLabel} — ${subtypeLabel}`
    : typeLabel

  const stats = getCardDisplayStats(card, currentValues)

  const showCombatStats =
    card.type === 'spell' || card.type === 'equipment'

  const power = showCombatStats ? stats.power : undefined
  const resistance = showCombatStats ? stats.resistance : undefined

  const hasBottomStats =
    power !== undefined || resistance !== undefined

  const artworkPath = getArtworkPath(card.artwork)
  const framePath = publicAsset(`frames/${visuals.frame}.webp`)
  const circlePath = getCirclePath(visuals.color)
  const element = card.element

  useLayoutEffect(() => {
    const container = cardRef.current

    if (!container) {
      return
    }

    let pendingFrame = 0
    let active = true

    function adjustLabels() {
      if (!active) {
        return
      }

      fitLabel(nameRef.current)
      fitLabel(typeRef.current)
    }

    function scheduleAdjustment() {
      if (!active) {
        return
      }

      window.cancelAnimationFrame(pendingFrame)
      pendingFrame = window.requestAnimationFrame(adjustLabels)
    }

    adjustLabels()

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleAdjustment)
        : undefined

    observer?.observe(container)
    window.addEventListener('resize', scheduleAdjustment)
    void document.fonts?.ready.then(scheduleAdjustment)

    return () => {
      active = false
      observer?.disconnect()
      window.cancelAnimationFrame(pendingFrame)
      window.removeEventListener('resize', scheduleAdjustment)
    }
  }, [card.name, fullTypeLabel])

  return (
    <article
      ref={cardRef}
      className={[
        'sc-card',
        `sc-card--${card.type}`,
        card.type === 'aura' ? `sc-card--${card.subtype}` : '',
        hasBottomStats ? 'sc-card--has-bottom-stats' : '',
        className,
      ].filter(Boolean).join(' ')}
      aria-label={card.name}
    >
      {/* 1 - Arte */}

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

      {/* 2 - Frame */}

      <CardImage
        key={framePath}
        src={framePath}
        className="sc-card__frame"
        eager={eager}
      />

      {/* 3 - Marca-d'agua do elemento */}

      {element && (
        <CardImage
          key={`watermark-${element}`}
          src={getWatermarkPath(element)}
          className="sc-card__watermark"
          eager={eager}
        />
      )}

      {/* 4 - Nome */}

      <h3 ref={nameRef} className="sc-card__name">
        <span>{card.name}</span>
      </h3>

      {/* 5 - Elemento */}

      {element && (
        <div className="sc-card__element" title={element}>
          <CardImage
            key={circlePath}
            src={circlePath}
            className="sc-card__circle"
            eager={eager}
          />

          <CardImage
            key={element}
            src={getElementIconPath(`${element}.png`)}
            alt={element}
            className="sc-card__element-icon"
            eager={eager}
          />
        </div>
      )}

      {/* 6 - Descricao (preserva o parser e o autoajuste) */}

      <CardDescription description={card.description} />

      {/* 7 - Tipo e subtipo */}

      <div ref={typeRef} className="sc-card__type">
        <span>{fullTypeLabel}</span>
      </div>

      {/* 8 - Atributos. Ausente: nao renderiza nada. Zero: renderiza. */}

      <div className="sc-card__stats">
        {stats.saturation !== undefined && (
          <StatBadge
            kind="saturation"
            display={stats.saturation}
            circlePath={circlePath}
            eager={eager}
          />
        )}

        {power !== undefined && (
          <StatBadge
            kind="power"
            display={power}
            circlePath={circlePath}
            eager={eager}
          />
        )}

        {resistance !== undefined && (
          <StatBadge
            kind="resistance"
            display={resistance}
            circlePath={circlePath}
            eager={eager}
          />
        )}
      </div>
    </article>
  )
}
