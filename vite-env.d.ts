/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_APP_NAME: string
  
    readonly VITE_MULTIPLAYER_ENABLED: string
  
    readonly VITE_MULTIPLAYER_URL: string
  }
  
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
  