import { Fragment, useState } from 'react'
import type { ReactNode } from 'react'

import {
  getStatIconPath,
  getElementIconPath,
} from '../../../shared/utils/assetPaths'

import { parseCardText } from './cardTextParser'

import type {
  CardTextIcon,
  CardTextFormat,
} from './cardTextParser'

// ==================================================
// ICONE INDIVIDUAL
// ==================================================

interface InlineIconProps {
  readonly icon: CardTextIcon
  readonly label: string
}

function InlineIcon({
  icon,
  label,
}: InlineIconProps) {
  const [failed, setFailed] = useState(false)

  const isStat =
    icon === 'power' ||
    icon === 'resistance' ||
    icon === 'saturation'

  const src = isStat
    ? getStatIconPath(`${icon}.png`)
    : getElementIconPath(`${icon}.png`)

  if (failed) {
    return (
      <span className="sc-card__inline-icon-fallback">
        {label}
      </span>
    )
  }

  return (
    <img
      src={src}
      alt={label}
      title={label}
      className={[
        'sc-card__inline-icon',
        isStat
          ? 'sc-card__inline-icon--stat'
          : 'sc-card__inline-icon--element',
      ].join(' ')}
      draggable={false}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

// ==================================================
// FORMATACAO MANUAL
// ==================================================

function applyTextFormat(
  content: ReactNode,
  format?: CardTextFormat,
): ReactNode {
  switch (format) {
    case 'bold':
      return <strong>{content}</strong>

    case 'italic':
      return <em>{content}</em>

    case 'underline':
      return <u>{content}</u>

    case 'strikethrough':
      return <s>{content}</s>

    default:
      return content
  }
}

// ==================================================
// TEXTO DO EFEITO
// ==================================================

interface CardEffectTextProps {
  readonly description: string
}

export default function CardEffectText({
  description,
}: CardEffectTextProps) {
  const parts = parseCardText(description)

  return (
    <>
      {parts.map((part, index) => {
        let content: ReactNode

        switch (part.type) {
          case 'text':
            content = part.value
            break

          case 'icon':
            content = (
              <InlineIcon
                key={part.icon}
                icon={part.icon}
                label={part.label}
              />
            )
            break

          case 'term':
            content = (
              <strong
                className={[
                  'sc-card__term',
                  `sc-card__term--${part.entry.category}`,
                ].join(' ')}
              >
                {part.value}
              </strong>
            )
            break

          default:
            return null
        }

        return (
          <Fragment key={`${part.type}-${index}`}>
            {applyTextFormat(
              content,
              part.format,
            )}
          </Fragment>
        )
      })}
    </>
  )
}
