/// <reference types="vite/client" />

interface ElectronAPI {
  setAlwaysOnTop: (value: boolean) => Promise<void>
  toggleFullscreen: () => Promise<boolean>
  windowMinimize: () => Promise<void>
  windowClose: () => Promise<void>
}

interface Window {
  electronAPI?: ElectronAPI
}
