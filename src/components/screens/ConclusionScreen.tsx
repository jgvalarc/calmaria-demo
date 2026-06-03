'use client'

import { useState, useMemo } from 'react'
import type { ScreenProps } from '@/lib/types'

const TITLES_COMPLETE = [
  'Você arrasou! 🌟',
  'Que incrível! 💪',
  'Mandou muito bem! ⭐',
]
const TITLES_PARTIAL = [
  'Você foi muito bem! 💜',
  'Cada vez fica mais fácil! 🌟',
]

const CONFETTI_EMOJIS = ['✨', '⭐', '💫', '🌟', '💜', '🎉']

export function ConclusionScreen({
  nav,
  state,
  settings,
  tweaks,
}: ScreenProps) {
  const completed = state.lastConclusion?.completed ?? true
  const titles = completed ? TITLES_COMPLETE : TITLES_PARTIAL
  const [titleIdx] = useState(() =>
    Math.floor(Math.random() * titles.length),
  )
  const [showConfetti, setShowConfetti] = useState(
    !tweaks.minimalist && settings.confetti,
  )

  const confetti = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        e: CONFETTI_EMOJIS[i % CONFETTI_EMOJIS.length],
        left: Math.random() * 95 + '%',
        dur: 2.5 + Math.random() * 2.5,
        delay: Math.random() * 1.5,
      })),
    [],
  )

  return (
    <div
      className={`screen bg-gradient${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      {showConfetti && (
        <div className="confetti">
          {confetti.map((c, i) => (
            <span
              key={i}
              style={{
                left: c.left,
                animationDuration: c.dur + 's',
                animationDelay: c.delay + 's',
              }}
            >
              {c.e}
            </span>
          ))}
        </div>
      )}

      <div style={{ position: 'absolute', top: 14, right: 14, zIndex: 20 }}>
        <button
          className="btn-icon-circle"
          onClick={() => setShowConfetti((v) => !v)}
          style={{ width: 44, height: 44, fontSize: 16 }}
          aria-label="Alternar animação"
        >
          {showConfetti ? '✕' : '✨'}
        </button>
      </div>

      <div className="trophy">🏆</div>

      <div style={{ textAlign: 'center', padding: '0 22px' }}>
        <div
          style={{ fontSize: 28, fontWeight: 900, color: 'var(--primary)' }}
        >
          {titles[titleIdx]}
        </div>
        <div
          style={{
            fontSize: 17,
            color: 'var(--text-main)',
            fontWeight: 600,
            marginTop: 10,
          }}
        >
          {completed ? (
            <>Seu coração está mais calmo agora. Parabéns!</>
          ) : (
            <>Você tentou, e isso é o que importa. Volte quando quiser! 💜</>
          )}
        </div>
      </div>

      {settings.watchConnected && (
        <div className="bpm-compare">
          <div className="bpm-card">
            <div className="icon">⬆️</div>
            <div className="val">118</div>
            <div className="lbl">Antes</div>
          </div>
          <div className="bpm-card good">
            <div className="icon">⬇️</div>
            <div className="val">76</div>
            <div className="lbl">Agora</div>
          </div>
        </div>
      )}

      <div style={{ flex: 1 }} />

      <div
        style={{
          padding: '0 22px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => {
            state.bumpPhraseSeed()
            nav.go('home')
          }}
        >
          <span style={{ fontSize: 22 }}>🏠</span>
          <span>Voltar ao início</span>
        </button>
        <button
          onClick={() => nav.go('pinLock', { next: 'history' })}
          style={{
            background: 'transparent',
            border: 0,
            color: 'var(--primary)',
            fontWeight: 800,
            fontSize: 16,
            textDecoration: 'underline',
            cursor: 'pointer',
            padding: 8,
          }}
        >
          Ver minhas conquistas 🏆
        </button>
      </div>
    </div>
  )
}
