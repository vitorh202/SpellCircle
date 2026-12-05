import {
    House,
    Swords,
    Bot,
    Layers,
    LibraryBig,
    Settings,
  } from 'lucide-react'

  import type { LucideIcon } from 'lucide-react'

  export const ROUTES = {
    HOME: '/',
    MULTIPLAYER: '/multiplayer',
    SINGLEPLAYER: '/singleplayer',
    DECKS: '/decks',
    LIBRARY: '/library',
    SETTINGS: '/settings',
    DEVELOPMENT: '/dev',
    CARD_PREVIEW: '/dev/cards',
  } as const

  export interface NavigationItem {
    readonly path: string
    readonly label: string
    readonly description: string
    readonly icon: LucideIcon
  }

  export const sectionItems: readonly NavigationItem[] = [
    {
      path: ROUTES.MULTIPLAYER,
      label: 'Multiplayer',
      description: 'Crie salas ou desafie outros jogadores.',
      icon: Swords,
    },
    {
      path: ROUTES.SINGLEPLAYER,
      label: 'Singleplayer',
      description: 'Enfrente magos controlados pela IA.',
      icon: Bot,
    },
    {
      path: ROUTES.DECKS,
      label: 'Editor de decks',
      description: 'Construa e gerencie suas estratégias.',
      icon: Layers,
    },
    {
      path: ROUTES.LIBRARY,
      label: 'Biblioteca',
      description: 'Explore todas as cartas do SpellCircle.',
      icon: LibraryBig,
    },
    {
      path: ROUTES.SETTINGS,
      label: 'Configurações',
      description: 'Personalize sua experiência de jogo.',
      icon: Settings,
    },
  ]

  export const navigationItems: readonly NavigationItem[] = [
    {
      path: ROUTES.HOME,
      label: 'Início',
      description: 'Menu principal do SpellCircle.',
      icon: House,
    },
    ...sectionItems,
  ]
