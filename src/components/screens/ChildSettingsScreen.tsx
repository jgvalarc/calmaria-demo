'use client'

import { useState } from 'react'
import { CaregiverAppBar } from '@/components/shared/CaregiverAppBar'
import type { ScreenProps, BalloonKind, ThemeId } from '@/lib/types'

const BALLOONS: { id: BalloonKind; emoji: string; name: string }[] = [
  { id: 'balloon', emoji: '🎈', name: 'Balão' },
  { id: 'bubble', emoji: '🫧', name: 'Bolha' },
  { id: 'cloud', emoji: '☁️', name: 'Nuvem' },
]

const EMOJIS = [
  '💜', '🌟', '🐱', '🐶', '🦊', '🐼', '🦄', '🐢', '🌈', '⭐', '🌸', '🌙',
]

const THEMES: { id: ThemeId; style: string }[] = [
  { id: 'lilac', style: 'linear-gradient(135deg, #8B5CF6, #C4B5FD)' },
  { id: 'teal', style: 'linear-gradient(135deg, #14B8A6, #5EEAD4)' },
  { id: 'pink', style: 'linear-gradient(135deg, #EC4899, #F9A8D4)' },
  { id: 'sky', style: 'linear-gradient(135deg, #3B82F6, #93C5FD)' },
]

export function ChildSettingsScreen({
  nav,
  settings,
  tweaks,
}: ScreenProps) {
  const [name, setName] = useState(settings.childName)
  const [emoji, setEmoji] = useState(settings.childEmoji)
  const [balloon, setBalloon] = useState<BalloonKind>(settings.balloon)
  const [theme, setTheme] = useState<ThemeId>(settings.theme)

  return (
    <div
      className={`screen bg-soft-lilac scrollable${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <CaregiverAppBar
        title="Minhas Configurações"
        onBack={() => nav.go('home')}
        onCancel={() => nav.go('home')}
      />

      <div className="section-title">Como você quer aparecer?</div>

      <div className="setting-group">
        <div className="setting-row">
          <div className="lbl">Meu nome</div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              background: '#F5F2FF',
              border: '1px solid var(--line)',
              borderRadius: 12,
              padding: '8px 12px',
              fontWeight: 800,
              color: 'var(--primary)',
              fontSize: 16,
              width: 120,
              textAlign: 'right',
              fontFamily: 'inherit',
            }}
          />
        </div>
        <div className="setting-row">
          <div className="lbl">Meu emoji</div>
          <div style={{ fontSize: 28 }}>{emoji}</div>
        </div>
      </div>

      <div className="setting-group">
        <div className="avatar-grid">
          {EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              className={`avatar-pick${emoji === e ? ' selected' : ''}`}
            >
              {e}
            </button>
          ))}
        </div>
      </div>

      <div className="section-title">Meu elemento mágico</div>
      <div className="setting-group">
        <div className="emoji-grid">
          {BALLOONS.map((b) => (
            <button
              key={b.id}
              onClick={() => setBalloon(b.id)}
              className={`emoji-pick${balloon === b.id ? ' selected' : ''}`}
            >
              <span style={{ fontSize: 36, lineHeight: 1 }}>{b.emoji}</span>
              <span className="name">{b.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="section-title">Cores do app</div>
      <div className="setting-group">
        <div className="theme-swatches">
          {THEMES.map((t) => (
            <button
              key={t.id}
              className={`theme-swatch${theme === t.id ? ' selected' : ''}`}
              style={{ background: t.style }}
              onClick={() => setTheme(t.id)}
              aria-label={t.id}
            />
          ))}
        </div>
      </div>

      <div className="section-title">Área dos Responsáveis</div>
      <div className="setting-group">
        <button
          className="setting-row"
          style={{ border: 0, background: 'transparent', width: '100%' }}
          onClick={() => nav.go('pinLock', { next: 'caregiverSettings' })}
        >
          <div className="lbl">🔒 Abrir configurações do responsável</div>
          <div className="chev">›</div>
        </button>
      </div>

      <div
        style={{
          padding: '4px 22px 18px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        <button
          className="btn btn-primary"
          onClick={() => {
            settings.setChildName(name)
            settings.setChildEmoji(emoji)
            settings.setBalloon(balloon)
            settings.setTheme(theme)
            nav.go('home')
          }}
        >
          <span style={{ fontSize: 22 }}>✅</span>
          <span>Salvar minhas escolhas</span>
        </button>
        <button className="btn btn-discreet" onClick={() => nav.go('home')}>
          ✕ Cancelar
        </button>
      </div>
    </div>
  )
}
