import { ASSET_PATHS } from '../constants/assets'

export function getArtworkPath(filename: string): string {
  return `${ASSET_PATHS.ARTWORKS}/${filename}`
}

export function getFramePath(filename: string): string {
  return `${ASSET_PATHS.FRAMES}/${filename}`
}

export function getElementIconPath(filename: string): string {
  return `${ASSET_PATHS.ICONS.ELEMENTS}/${filename}`
}

export function getStatIconPath(filename: string): string {
  return `${ASSET_PATHS.ICONS.STATS}/${filename}`
}

export function getStatusIconPath(filename: string): string {
  return `${ASSET_PATHS.ICONS.STATUSES}/${filename}`
}

export function getKeywordIconPath(filename: string): string {
  return `${ASSET_PATHS.ICONS.KEYWORDS}/${filename}`
}

export function getMusicPath(filename: string): string {
  return `${ASSET_PATHS.AUDIO.MUSIC}/${filename}`
}

export function getSoundEffectPath(filename: string): string {
  return `${ASSET_PATHS.AUDIO.EFFECTS}/${filename}`
}

export function getCollectionImagePath(
  filename: string,
): string {
  return `${ASSET_PATHS.COLLECTIONS}/${filename}`
}
