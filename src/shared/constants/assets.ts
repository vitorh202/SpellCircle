export const ASSET_PATHS = {
  ARTWORKS: '/artworks',
  FRAMES: '/frames',

  ICONS: {
    ELEMENTS: '/icons/elements',
    STATS: '/icons/stats',
    STATUSES: '/icons/statuses',
    KEYWORDS: '/icons/keywords',
    UI: '/icons/ui',
  },

  BOARD: '/board',

  AUDIO: {
    MUSIC: '/audio/music',
    EFFECTS: '/audio/effects',
  },

  FONTS: '/fonts',
  BRANDING: '/branding',
  BACKGROUNDS: '/backgrounds',
} as const

export const ASSET_FALLBACKS = {
  ARTWORK: `${ASSET_PATHS.ARTWORKS}/placeholder.webp`,
} as const
