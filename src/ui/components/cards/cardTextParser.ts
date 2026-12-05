export type CardTextIcon =
  | 'power'
  | 'resistance'
  | 'saturation'

export type CardTextPart =
  | {
      readonly type: 'text'
      readonly value: string
    }
  | {
      readonly type: 'icon'
      readonly icon: CardTextIcon
      readonly label: string
    }

export function parseCardText(
  description: string,
): CardTextPart[] {
  const parts = description.split(
    /(\{POD\}|\{RES\}|\{SAT\})/g,
  )

  return parts
    .filter((part) => part.length > 0)
    .map((part): CardTextPart => {
      switch (part) {
        case '{POD}':
          return {
            type: 'icon',
            icon: 'power',
            label: 'POD',
          }

        case '{RES}':
          return {
            type: 'icon',
            icon: 'resistance',
            label: 'RES',
          }

        case '{SAT}':
          return {
            type: 'icon',
            icon: 'saturation',
            label: 'SAT',
          }

        default:
          return {
            type: 'text',
            value: part,
          }
      }
    })
}
