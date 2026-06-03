'use client'

import { useState, useEffect } from 'react'
import { Balloon } from '@/components/shared/Balloon'
import type { ScreenProps } from '@/lib/types'

const RHYTHM_PRESETS = {
  '4-4-4': { inspira: 4, segura: 4, solta: 4 },
  '4-7-8': { inspira: 4, segura: 7, solta: 8 },
}

const SPEED_FACTOR = { slow: 1.3, normal: 1.0, fast: 0.75 }

type DemoPhase = 'inspira' | 'segura' | 'solta' | 'done'

export function BreathDemoScreen({ nav, settings, tweaks }: ScreenProps) {
  const [phase, setPhase] = useState<DemoPhase>('inspira')
  const rhythm = RHYTHM_PRESETS[settings.rhythm]
  const speed = SPEED_FACTOR[settings.speed]

  useEffect(() => {
    const t1 = setTimeout(
      () => setPhase('segura'),
      rhythm.inspira * 1000 * speed,
    )
    const t2 = setTimeout(
      () => setPhase('solta'),
      (rhythm.inspira + rhythm.segura) * 1000 * speed,
    )
    const t3 = setTimeout(
      () => setPhase('done'),
      (rhythm.inspira + rhythm.segura + rhythm.solta) * 1000 * speed,
    )
    return () => [t1, t2, t3].forEach(clearTimeout)
  }, [rhythm, speed])

  const phaseText: Record<DemoPhase, string> = {
    inspira: 'INSPIRA',
    segura: 'SEGURA',
    solta: 'SOLTA',
    done: 'DEMONSTRAÇÃO',
  }

  const balloonStyle: Record<DemoPhase, React.CSSProperties> = {
    inspira: { transform: 'translateY(-30px) scale(1.2)' },
    segura: { transform: 'translateY(-30px) scale(1.2)' },
    solta: { transform: 'translateY(20px) scale(0.85)' },
    done: { transform: 'translateY(-10px) scale(1)' },
  }

  return (
    <div
      className={`screen bg-gradient${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <div className="breath-header">
        <button
          className="btn-icon-circle"
          onClick={() => nav.go('breathing')}
          style={{ width: 44, height: 44, fontSize: 18 }}
        >
          ←
        </button>
        <div
          style={{
            fontSize: 11,
            fontFamily: 'monospace',
            color: 'var(--text-soft)',
            fontWeight: 700,
            letterSpacing: 0.05,
          }}
        >
          PRIMEIRA VEZ • DEMO
        </div>
      </div>

      <div style={{ padding: '4px 22px 0' }}>
        <div
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: 'var(--primary)',
            textAlign: 'center',
          }}
        >
          Veja o que vamos fazer!
        </div>
        <div
          style={{
            fontSize: 15,
            color: 'var(--text-soft)',
            fontWeight: 600,
            textAlign: 'center',
            marginTop: 6,
          }}
        >
          O balão vai subir e descer. Respira com ele!
        </div>
      </div>

      <div className="balloon-stage">
        <Balloon
          kind={settings.balloon}
          phase={phase}
          extraStyle={balloonStyle[phase]}
          number={null}
        />
      </div>

      <div className={`phase-label ${phase}`}>{phaseText[phase]}</div>

      <div
        style={{
          padding: '14px 22px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {phase === 'done' ? (
          <button
            className="btn btn-primary"
            onClick={() => {
              settings.setSeenDemo(true)
              nav.go('breathing')
            }}
          >
            <span style={{ fontSize: 22 }}>🌬️</span>
            <span>Estou pronto!</span>
          </button>
        ) : (
          <button className="btn btn-tertiary" disabled>
            <span style={{ fontSize: 14, opacity: 0.6 }}>
              aguarde a demonstração…
            </span>
          </button>
        )}
        <button
          onClick={() => {
            settings.setSeenDemo(true)
            nav.go('breathing')
          }}
          style={{
            background: 'transparent',
            border: 0,
            color: 'var(--text-soft)',
            fontWeight: 700,
            fontSize: 14,
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: 8,
          }}
        >
          Pular demonstração
        </button>
      </div>
    </div>
  )
}
