interface AppConfig {
    readonly name: string
    readonly environment: string
  
    readonly isDevelopment: boolean
    readonly isProduction: boolean
  
    readonly multiplayer: {
      readonly enabled: boolean
      readonly url: string
    }
  }
  
  const multiplayerEnabled =
    import.meta.env.VITE_MULTIPLAYER_ENABLED === 'true'
  
  const multiplayerUrl =
    import.meta.env.VITE_MULTIPLAYER_URL?.trim() || ''
  
  if (multiplayerEnabled && !multiplayerUrl) {
    throw new Error(
      'O multiplayer está habilitado, mas sua URL não foi configurada.',
    )
  }
  
  export const appConfig: AppConfig = {
    name: import.meta.env.VITE_APP_NAME || 'SpellCircle',
  
    environment: import.meta.env.MODE,
  
    isDevelopment: import.meta.env.DEV,
  
    isProduction: import.meta.env.PROD,
  
    multiplayer: {
      enabled: multiplayerEnabled,
      url: multiplayerUrl,
    },
  }
  