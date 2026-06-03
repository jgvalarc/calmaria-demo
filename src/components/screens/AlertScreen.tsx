'use client'

import { useState, useEffect } from 'react'
import type { ScreenProps } from '@/lib/types'

function CooldownRing({
  seconds,
  remaining,
}: {
  seconds: number
  remaining: number
}) {
  const r = 7
  const c = 2 * Math.PI * r
  const pct = (seconds - remaining) / seconds
  return (
    <svg
      viewBox="0 0 18 18"
      style={{ width: 18, height: 18 }}
    >
      <circle
        cx="9"
        cy="9"
        r={r}
        stroke="#E5E7EB"
        strokeWidth="2.5"
        fill="none"
      />
      <circle
        cx="9"
        cy="9"
        r={r}
        stroke="var(--primary)"
        strokeWidth="2.5"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        transform="rotate(-90 9 9)"
        style={{ transition: 'stroke-dashoffset .9s linear' }}
      />
    </svg>
  )
}

export function AlertScreen({ nav, settings, tweaks }: ScreenProps) {
  const [cooldown, setCooldown] = useState(4)

  useEffect(() => {
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      className={`screen${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
      style={{
        background: 'linear-gradient(180deg, #F0EEFF 0%, #FCE7F3 100%)',
      }}
    >
      <div className="appbar">
        <button className="appbar-btn-sound">🔊</button>
        <div
          style={{
            fontSize: 12,
            color: 'var(--text-soft)',
            fontWeight: 700,
            fontFamily: 'monospace',
          }}
        >
          ALERTA AUTOMÁTICO
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 22px',
        }}
      >
        <div className="alert-emoji">💜</div>
        <div className="alert-title">Ei, {settings.childName}!</div>
        <div className="alert-body">
          Seu coração está bem agitado agora.
          <br />
          Tudo bem! Vamos nos acalmar juntos. 💙
        </div>
      </div>

      <div
        style={{
          padding: '0 22px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => nav.go('breathing')}
        >
          <span style={{ fontSize: 22 }}>🌬️</span>
          <span>Vamos lá!</span>
        </button>
      </div>

      <div className="dismiss-btn-wrap" style={{ marginBottom: 18 }}>
        <button
          className="dismiss-btn"
          disabled={cooldown > 0}
          onClick={() => cooldown === 0 && nav.go('home')}
        >
          {cooldown > 0 ? (
            <>
              <CooldownRing seconds={4} remaining={cooldown} />
              <span>Aguarde {cooldown}s…</span>
            </>
          ) : (
            <span>Estou bem, obrigado</span>
          )}
        </button>
      </div>
    </div>
  )
}
