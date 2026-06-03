'use client'

import { useMemo } from 'react'
import { AppBar } from '@/components/shared/AppBar'
import type { ScreenProps } from '@/lib/types'

const PHRASES = [
  { emoji: '💜', text: 'Você é incrível!' },
  { emoji: '🌟', text: 'Hoje vai ser um ótimo dia!' },
  { emoji: '💪', text: 'Você consegue!' },
  { emoji: '🧘', text: 'Respira fundo, tudo vai ficar bem' },
  { emoji: '⭐', text: 'Cada dia você fica mais forte!' },
]

export function HomeScreen({ nav, state, settings, tweaks }: ScreenProps) {
  const phrase = useMemo(
    () => PHRASES[Math.floor((Date.now() / 1000 + state.phraseSeed) % PHRASES.length)],
    [state.phraseSeed],
  )

  const watchStatus = settings.watchConnected ? 'connected' : 'disconnected'

  return (
    <div
      className={`screen bg-gradient${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <AppBar
        watch={watchStatus}
        onContrast={() => state.toggleHiContrast()}
      />

      <div className="greeting">
        Olá, {settings.childName}!{' '}
        <span style={{ display: 'inline-block', animation: 'bounceIn 1s' }}>
          👋
        </span>
      </div>

      <div className="moti-card">
        <div className="moti-emoji">{phrase.emoji}</div>
        <div className="moti-phrase">{phrase.text}</div>
      </div>

      <div style={{ flex: 1 }} />

      <div
        style={{
          padding: '0 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() =>
            nav.go(settings.seenDemo ? 'breathing' : 'breathDemo')
          }
        >
          <span style={{ fontSize: 22 }}>🌬️</span>
          <span>Respirar agora</span>
        </button>

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}
        >
          <button
            className="btn btn-secondary"
            onClick={() =>
              settings.watchConnected ? nav.go('alert') : nav.go('err')
            }
            style={{ fontSize: 15, padding: '0 14px' }}
          >
            <span style={{ fontSize: 18 }}>⌚</span>
            <span>Meu Relógio</span>
          </button>
          <button
            className="btn btn-secondary blue"
            onClick={() => nav.go('pinLock', { next: 'history' })}
            style={{ fontSize: 15, padding: '0 14px' }}
          >
            <span style={{ fontSize: 18 }}>📊</span>
            <span>Histórico</span>
          </button>
        </div>

        <button
          className="btn btn-tertiary"
          onClick={() => nav.go('childSettings')}
        >
          <span style={{ fontSize: 18 }}>⚙️</span>
          <span>Configurações</span>
        </button>
      </div>

      <div
        style={{
          padding: '18px 22px 14px',
          textAlign: 'center',
          fontSize: 13,
          color: 'var(--text-soft)',
          fontWeight: 700,
        }}
      >
        ✨ Você é incrível! ✨
      </div>
    </div>
  )
}
