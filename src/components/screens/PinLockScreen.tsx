'use client'

import { useState } from 'react'
import { CaregiverAppBar } from '@/components/shared/CaregiverAppBar'
import type { ScreenProps, ScreenId } from '@/lib/types'

export function PinLockScreen({ nav, state, settings, tweaks }: ScreenProps) {
  const [entered, setEntered] = useState('')
  const [attempts, setAttempts] = useState(0)
  const [showHint, setShowHint] = useState(false)

  const handleKey = (n: string) => {
    if (entered.length >= 4) return
    const next = entered + n
    setEntered(next)
    if (next.length === 4) {
      setTimeout(() => {
        if (next === settings.pin) {
          const dest = (state.pinNext ?? 'history') as ScreenId
          nav.go(dest)
        } else {
          const a = attempts + 1
          setAttempts(a)
          setEntered('')
          if (a >= 3) setShowHint(true)
        }
      }, 250)
    }
  }

  const handleDel = () => setEntered((e) => e.slice(0, -1))

  return (
    <div
      className={`screen bg-soft-lilac${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <CaregiverAppBar
        title="Área dos Responsáveis"
        onBack={() => nav.back()}
      />

      <div style={{ textAlign: 'center', padding: '20px 22px 0' }}>
        <div style={{ fontSize: 56 }}>🔒</div>
        <div
          style={{
            fontSize: 22,
            fontWeight: 900,
            color: 'var(--primary)',
            marginTop: 8,
          }}
        >
          Digite o código
        </div>
        <div
          style={{ fontSize: 14, color: 'var(--text-soft)', marginTop: 4, fontWeight: 600 }}
        >
          para continuar
        </div>
      </div>

      <div className="pin-dots">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`pin-dot${entered.length > i ? ' filled' : ''}`}
          />
        ))}
      </div>

      {attempts > 0 && (
        <div
          style={{
            textAlign: 'center',
            color: 'var(--accent-pink)',
            fontWeight: 700,
            fontSize: 14,
            marginTop: -16,
            marginBottom: 8,
          }}
        >
          Código incorreto, tente de novo
        </div>
      )}

      <div className="pin-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <button
            key={n}
            className="pin-key"
            onClick={() => handleKey(String(n))}
          >
            {n}
          </button>
        ))}
        <div className="pin-key transparent" />
        <button className="pin-key" onClick={() => handleKey('0')}>
          0
        </button>
        <button className="pin-key" onClick={handleDel} style={{ fontSize: 20 }}>
          ⌫
        </button>
      </div>

      <div
        style={{
          textAlign: 'center',
          padding: '20px 22px',
          fontSize: 13,
          color: 'var(--text-soft)',
          fontWeight: 700,
        }}
      >
        {showHint ? (
          <div>
            O código padrão é:{' '}
            <strong style={{ color: 'var(--primary)', fontSize: 16 }}>
              1234
            </strong>
          </div>
        ) : (
          <button
            style={{
              background: 'transparent',
              border: 0,
              color: 'var(--text-soft)',
              fontWeight: 700,
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: 13,
            }}
            onClick={() => setShowHint(true)}
          >
            Esqueceu o código?
          </button>
        )}
      </div>
    </div>
  )
}
