'use client'

import { useState, useCallback } from 'react'
import type {
  ScreenId,
  Settings,
  NavAPI,
  AppState,
  BalloonKind,
  ThemeId,
  BreathRhythm,
  BreathSpeed,
} from '@/lib/types'

import { SplashScreen } from '@/components/screens/SplashScreen'
import { HomeScreen } from '@/components/screens/HomeScreen'
import { AlertScreen } from '@/components/screens/AlertScreen'
import { BreathDemoScreen } from '@/components/screens/BreathDemoScreen'
import { BreathingScreen } from '@/components/screens/BreathingScreen'
import { ConclusionScreen } from '@/components/screens/ConclusionScreen'
import { NoWatchScreen } from '@/components/screens/NoWatchScreen'
import { PinLockScreen } from '@/components/screens/PinLockScreen'
import { HistoryScreen } from '@/components/screens/HistoryScreen'
import { ChildSettingsScreen } from '@/components/screens/ChildSettingsScreen'
import { CaregiverSettingsScreen } from '@/components/screens/CaregiverSettingsScreen'
import { DemoNav } from './DemoNav'

// LocalStorage persistence helper
function useStored<T>(key: string, init: T): [T, (v: T) => void] {
  const fullKey = 'calmaria.' + key
  const [v, setV] = useState<T>(() => {
    if (typeof window === 'undefined') return init
    try {
      const raw = localStorage.getItem(fullKey)
      return raw == null ? init : (JSON.parse(raw) as T)
    } catch {
      return init
    }
  })
  const setter = useCallback(
    (next: T) => {
      setV(next)
      try {
        localStorage.setItem(fullKey, JSON.stringify(next))
      } catch {}
    },
    [fullKey],
  )
  return [v, setter]
}

const SCREEN_COMPONENTS: Record<
  ScreenId,
  React.ComponentType<{
    nav: NavAPI
    state: AppState
    settings: Settings
    tweaks: { minimalist: boolean; hiContrast: boolean }
  }>
> = {
  splash: SplashScreen,
  home: HomeScreen,
  alert: AlertScreen,
  breathDemo: BreathDemoScreen,
  breathing: BreathingScreen,
  conclusion: ConclusionScreen,
  err: NoWatchScreen,
  pinLock: PinLockScreen,
  history: HistoryScreen,
  childSettings: ChildSettingsScreen,
  caregiverSettings: CaregiverSettingsScreen,
}

export function AppShell() {
  // Settings
  const [childName, setChildName] = useStored('cn', 'Theo')
  const [childEmoji, setChildEmoji] = useStored('ce', '💜')
  const [balloon, setBalloon] = useStored<BalloonKind>('bl', 'balloon')
  const [theme, setTheme] = useStored<ThemeId>('th', 'lilac')
  const [rhythm, setRhythm] = useStored<BreathRhythm>('rh', '4-4-4')
  const [cycles, setCycles] = useStored('cy', 4)
  const [speed, setSpeed] = useStored<BreathSpeed>('sp', 'normal')
  const [bpmThreshold, setBpmThreshold] = useStored('bt', 30)
  const [confirmDelay, setConfirmDelay] = useStored('cd', '10s')
  const [narration, setNarration] = useStored('na', false)
  const [music, setMusic] = useStored('mu', false)
  const [volume, setVolume] = useStored('vo', 80)
  const [hiContrast, setHiContrast] = useStored('hc', false)
  const [reduceMotion, setReduceMotion] = useStored('rm', false)
  const [confetti, setConfetti] = useStored('co', true)
  const [seenDemo, setSeenDemo] = useStored('sd', false)
  const [watchConnected, setWatchConnected] = useStored('wc', true)

  // Navigation
  const [screenId, setScreenId] = useState<ScreenId>('splash')
  const [history, setHistory] = useState<ScreenId[]>(['splash'])
  const [pinNext, setPinNext] = useState<ScreenId | null>(null)
  const [lastConclusion, setLastConclusion] = useState<{
    completed: boolean
    completedCycles?: number
  } | null>(null)
  const [phraseSeed, setPhraseSeed] = useState(0)

  const nav: NavAPI = {
    go: (id, payload) => {
      if (id === 'pinLock' && payload?.next) setPinNext(payload.next as ScreenId)
      if (id === 'conclusion') {
        setLastConclusion(
          payload
            ? {
                completed: Boolean(payload.completed),
                completedCycles:
                  typeof payload.completedCycles === 'number'
                    ? payload.completedCycles
                    : undefined,
              }
            : { completed: true },
        )
      }
      setScreenId(id)
      setHistory((h) => [...h, id])
    },
    back: () => {
      setHistory((h) => {
        if (h.length <= 1) return h
        const next = h.slice(0, -1)
        setScreenId(next[next.length - 1])
        return next
      })
    },
    reset: (id) => {
      setScreenId(id)
      setHistory([id])
    },
  }

  const settings: Settings = {
    childName, setChildName,
    childEmoji, setChildEmoji,
    balloon, setBalloon,
    theme, setTheme,
    rhythm, setRhythm,
    cycles, setCycles,
    speed, setSpeed,
    bpmThreshold, setBpmThreshold,
    confirmDelay, setConfirmDelay,
    narration, setNarration,
    music, setMusic,
    volume, setVolume,
    hiContrast, setHiContrast,
    reduceMotion, setReduceMotion,
    confetti, setConfetti,
    seenDemo, setSeenDemo,
    watchConnected, setWatchConnected,
    pin: '1234',
  }

  const appState: AppState = {
    pinNext,
    lastConclusion,
    phraseSeed,
    bumpPhraseSeed: () => setPhraseSeed((s) => s + 1),
    toggleHiContrast: () => setHiContrast(!hiContrast),
  }

  const tweaks = {
    minimalist: reduceMotion,
    hiContrast,
  }

  const CurrentScreen = SCREEN_COMPONENTS[screenId]

  return (
    <div className="app-root" data-theme={theme}>
      <CurrentScreen
        nav={nav}
        state={appState}
        settings={settings}
        tweaks={tweaks}
      />
      <DemoNav
        currentScreen={screenId}
        onNavigate={(id) => nav.reset(id)}
      />
    </div>
  )
}
