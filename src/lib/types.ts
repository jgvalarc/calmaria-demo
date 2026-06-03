export type ScreenId =
  | 'splash'
  | 'home'
  | 'alert'
  | 'breathDemo'
  | 'breathing'
  | 'conclusion'
  | 'err'
  | 'pinLock'
  | 'history'
  | 'childSettings'
  | 'caregiverSettings'

export type BalloonKind = 'balloon' | 'bubble' | 'cloud'
export type ThemeId = 'lilac' | 'teal' | 'pink' | 'sky'
export type BreathRhythm = '4-4-4' | '4-7-8'
export type BreathSpeed = 'slow' | 'normal' | 'fast'

export type Settings = {
  childName: string
  setChildName: (v: string) => void
  childEmoji: string
  setChildEmoji: (v: string) => void
  balloon: BalloonKind
  setBalloon: (v: BalloonKind) => void
  theme: ThemeId
  setTheme: (v: ThemeId) => void
  rhythm: BreathRhythm
  setRhythm: (v: BreathRhythm) => void
  cycles: number
  setCycles: (v: number) => void
  speed: BreathSpeed
  setSpeed: (v: BreathSpeed) => void
  bpmThreshold: number
  setBpmThreshold: (v: number) => void
  confirmDelay: string
  setConfirmDelay: (v: string) => void
  narration: boolean
  setNarration: (v: boolean) => void
  music: boolean
  setMusic: (v: boolean) => void
  volume: number
  setVolume: (v: number) => void
  hiContrast: boolean
  setHiContrast: (v: boolean) => void
  reduceMotion: boolean
  setReduceMotion: (v: boolean) => void
  confetti: boolean
  setConfetti: (v: boolean) => void
  seenDemo: boolean
  setSeenDemo: (v: boolean) => void
  watchConnected: boolean
  setWatchConnected: (v: boolean) => void
  pin: string
}

export type NavAPI = {
  go: (id: ScreenId, payload?: Record<string, unknown>) => void
  back: () => void
  reset: (id: ScreenId) => void
}

export type AppState = {
  pinNext: ScreenId | null
  lastConclusion: { completed: boolean; completedCycles?: number } | null
  phraseSeed: number
  bumpPhraseSeed: () => void
  toggleHiContrast: () => void
}

export type ScreenProps = {
  nav: NavAPI
  state: AppState
  settings: Settings
  tweaks: { minimalist: boolean; hiContrast: boolean }
}
