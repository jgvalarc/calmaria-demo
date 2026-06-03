'use client'

import { useState, useEffect } from 'react'
import { Balloon } from '@/components/shared/Balloon'
import type { ScreenProps } from '@/lib/types'

const RHYTHM_PRESETS = {
  '4-4-4': { inspira: 4, segura: 4, solta: 4, label: '4-4-4 Simples' },
  '4-7-8': { inspira: 4, segura: 7, solta: 8, label: '4-7-8 Clássica' },
}

const SPEED_FACTOR = { slow: 1.3, normal: 1.0, fast: 0.75 }

type PhaseKey = 'prep' | 'inspira' | 'segura' | 'solta'

const PHASES: { name: PhaseKey; label: string; dur: number }[] = [
  { name: 'prep', label: 'PREPARE-SE', dur: 3 },
  { name: 'inspira', label: 'INSPIRA', dur: 4 },
  { name: 'segura', label: 'SEGURA', dur: 4 },
  { name: 'solta', label: 'SOLTA', dur: 4 },
]

export function BreathingScreen({ nav, state, settings, tweaks }: ScreenProps) {
  const rhythm = RHYTHM_PRESETS[settings.rhythm]
  const speed = SPEED_FACTOR[settings.speed]
  const totalCycles = settings.cycles

  const phases = [
    { name: 'prep' as PhaseKey, label: 'PREPARE-SE', dur: 3 },
    { name: 'inspira' as PhaseKey, label: 'INSPIRA', dur: rhythm.inspira },
    { name: 'segura' as PhaseKey, label: 'SEGURA', dur: rhythm.segura },
    { name: 'solta' as PhaseKey, label: 'SOLTA', dur: rhythm.solta },
  ]

  const [cycle, setCycle] = useState(0)
  const [phaseIdx, setPhaseIdx] = useState(0)
  const [remaining, setRemaining] = useState(phases[0].dur)
  const [showExitModal, setShowExitModal] = useState(false)

  useEffect(() => {
    if (showExitModal) return
    if (remaining <= 0) {
      let nextPhaseIdx = phaseIdx + 1
      let nextCycle = cycle
      if (nextPhaseIdx > 3) {
        nextCycle = cycle + 1
        nextPhaseIdx = 1
      }
      if (nextCycle >= totalCycles) {
        nav.go('conclusion', { completed: true })
        return
      }
      setCycle(nextCycle)
      setPhaseIdx(nextPhaseIdx)
      setRemaining(phases[nextPhaseIdx].dur)
      return
    }
    const t = setTimeout(
      () => setRemaining((r) => r - 1),
      1000 * speed,
    )
    return () => clearTimeout(t)
  }, [remaining, showExitModal]) // eslint-disable-line react-hooks/exhaustive-deps

  const phase = phases[phaseIdx]
  const progress = ((phase.dur - remaining) / phase.dur) * 100

  const balloonStyle: Record<PhaseKey, React.CSSProperties> = {
    prep: { transform: 'translateY(0) scale(1)' },
    inspira: { transform: 'translateY(-30px) scale(1.25)' },
    segura: { transform: 'translateY(-30px) scale(1.25)' },
    solta: { transform: 'translateY(25px) scale(0.85)' },
  }

  const transitionMs =
    phase.name === 'inspira' || phase.name === 'solta'
      ? phase.dur * 1000 * speed
      : 600

  return (
    <div
      className={`screen bg-gradient${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <div className="breath-header">
        <button
          className="btn-icon-circle"
          onClick={() => setShowExitModal(true)}
          style={{ width: 44, height: 44, fontSize: 18 }}
        >
          ←
        </button>
        <div className="cycles-card">
          <span className="lbl">Voltas feitas</span>
          <span className="val">
            {cycle} / {totalCycles}
          </span>
        </div>
      </div>

      <div className="breath-tech">
        <div className="h">Respiração {settings.rhythm}</div>
        <div className="s">
          Inspire por {rhythm.inspira}s · Segure {rhythm.segura}s · Solte{' '}
          {rhythm.solta}s
        </div>
      </div>

      <div className="balloon-stage">
        <Balloon
          kind={settings.balloon}
          phase={phase.name}
          extraStyle={{
            ...balloonStyle[phase.name],
            transition: `transform ${transitionMs}ms ease-in-out, background 600ms`,
          }}
          number={remaining}
        />
      </div>

      <div className={`phase-label ${phase.name}`}>{phase.label}</div>
      <div className={`phase-progress ${phase.name}`}>
        <span style={{ width: progress + '%' }} />
      </div>

      <div className="bottom-tip">💜 Concentre-se na respiração</div>

      {showExitModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div
              style={{ fontSize: 22, fontWeight: 900, color: 'var(--primary)' }}
            >
              Quer parar agora?
            </div>
            <div
              style={{
                fontSize: 15,
                color: 'var(--text-soft)',
                fontWeight: 600,
                marginTop: 8,
              }}
            >
              Você foi muito bem até agora! ⭐
            </div>
            <div
              style={{
                marginTop: 18,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <button
                className="btn btn-primary"
                onClick={() => setShowExitModal(false)}
              >
                <span style={{ fontSize: 20 }}>🌬️</span>
                <span>Continuar</span>
              </button>
              <button
                className="btn btn-discreet"
                onClick={() =>
                  nav.go('conclusion', {
                    completed: false,
                    completedCycles: cycle,
                  })
                }
              >
                Parar por hoje
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
