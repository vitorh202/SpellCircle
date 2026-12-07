import { Fragment, useState } from 'react'

import {
  getStatIconPath,
} from '../../../shared/utils/assetPaths'

import { parseCardText } from './cardTextParser'

import type {
  CardTextIcon,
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

  if (failed) {
    return (
      <span className="sc-card__inline-icon-fallback">
        {label}
      </span>
    )
  }

  return (
    <img
      src={getStatIconPath(`${icon}.png`)}
      alt={label}
      title={label}
      className="sc-card__inline-icon"
      draggable={false}
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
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
        switch (part.type) {
          case 'text':
            return (
              <Fragment key={`text-${index}`}>
                {part.value}
              </Fragment>
            )

          case 'icon':
            return (
              <InlineIcon
                key={`${part.icon}-${index}`}
                icon={part.icon}
                label={part.label}
              />
            )

          case 'term':
            return (
              <strong
                key={`${part.entry.id}-${index}`}
                className={[
                  'sc-card__term',
                  `sc-card__term--${part.entry.category}`,
                ].join(' ')}
              >
                {part.value}
              </strong>
            )
        }
      })}
    </>
  )
}
