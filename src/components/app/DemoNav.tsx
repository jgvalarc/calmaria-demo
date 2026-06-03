'use client'

import { useState } from 'react'
import type { ScreenId } from '@/lib/types'

const SCREENS: { id: ScreenId; label: string; tag: string }[] = [
  { id: 'splash', label: 'Splash', tag: 'T1' },
  { id: 'home', label: 'Home', tag: 'T2' },
  { id: 'alert', label: 'Alerta BPM', tag: 'T3' },
  { id: 'breathDemo', label: 'Demo Respiração', tag: 'T4' },
  { id: 'breathing', label: 'Respiração', tag: 'T5' },
  { id: 'conclusion', label: 'Conclusão', tag: 'T6' },
  { id: 'err', label: 'Sem Relógio', tag: 'ERR' },
  { id: 'pinLock', label: 'PIN', tag: 'T7' },
  { id: 'history', label: 'Histórico', tag: 'T8' },
  { id: 'childSettings', label: 'Config. Criança', tag: 'T9' },
  { id: 'caregiverSettings', label: 'Config. Responsável', tag: 'T10' },
]

interface DemoNavProps {
  currentScreen: ScreenId
  onNavigate: (id: ScreenId) => void
}

export function DemoNav({ currentScreen, onNavigate }: DemoNavProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {open && (
        <div className="demo-nav-sheet">
          {SCREENS.map((s) => (
            <button
              key={s.id}
              className={s.id === currentScreen ? 'active' : ''}
              onClick={() => {
                onNavigate(s.id)
                setOpen(false)
              }}
            >
              <span>{s.label}</span>
              <span className="tag">{s.tag}</span>
            </button>
          ))}
        </div>
      )}
      <button
        className="demo-nav-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-label="Menu de telas"
        title="Navegar entre telas (demo)"
      >
        {open ? '✕' : '⋮'}
      </button>
    </>
  )
}
