'use client'

import type { ScreenProps } from '@/lib/types'

export function NoWatchScreen({ nav, settings, tweaks }: ScreenProps) {
  return (
    <div
      className={`screen bg-soft-lilac${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <div className="appbar">
        <button className="appbar-btn-sound">🔊</button>
        <button
          className="btn-icon-circle"
          onClick={() => nav.go('home')}
          style={{ width: 44, height: 44, fontSize: 18 }}
        >
          ✕
        </button>
      </div>

      <div className="err-emoji">
        ⌚
        <span
          style={{ fontSize: 50, position: 'relative', top: -16, left: -8 }}
        >
          ❓
        </span>
      </div>

      <div style={{ padding: '0 22px', textAlign: 'center' }}>
        <div
          style={{ fontSize: 26, fontWeight: 900, color: 'var(--primary)' }}
        >
          Não encontrei seu relógio 😕
        </div>
        <div
          style={{
            fontSize: 17,
            color: 'var(--text-main)',
            fontWeight: 600,
            marginTop: 14,
            lineHeight: 1.5,
          }}
        >
          Sem o relógio, eu não consigo ver seu coração. Mas você ainda pode
          fazer o exercício!
        </div>
      </div>

      <div style={{ flex: 1 }} />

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
          <span>Respirar sem relógio</span>
        </button>
        <button
          className="btn btn-secondary lilac"
          onClick={() => nav.go('home')}
        >
          <span style={{ fontSize: 22 }}>⌚</span>
          <span>Tentar conectar de novo</span>
        </button>
      </div>

      <div style={{ textAlign: 'center', padding: '8px 0 18px' }}>
        <button
          style={{
            background: 'transparent',
            border: 0,
            color: 'var(--text-soft)',
            fontSize: 15,
            fontWeight: 700,
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
          onClick={() => nav.go('home')}
        >
          Pedir ajuda para alguém
        </button>
      </div>
    </div>
  )
}
