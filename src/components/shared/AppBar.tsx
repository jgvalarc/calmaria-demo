'use client'

type WatchStatus = 'connected' | 'disconnected' | 'trying'

interface AppBarProps {
  watch?: WatchStatus
  soundOn?: boolean
  onSound?: () => void
  onContrast?: () => void
  hideWatch?: boolean
}

const labelMap: Record<WatchStatus, string> = {
  connected: 'Conectado',
  disconnected: 'Sem relógio',
  trying: 'Reconectando…',
}

export function AppBar({
  watch = 'connected',
  soundOn = false,
  onSound,
  onContrast,
  hideWatch = false,
}: AppBarProps) {
  return (
    <div className="appbar">
      <button
        className={`appbar-btn-sound${soundOn ? ' on' : ''}`}
        onClick={onSound}
        aria-label="Narrar conteúdo da tela"
      >
        {soundOn ? '🔉' : '🔊'}
      </button>
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          className="btn-icon-circle"
          onClick={onContrast}
          aria-label="Alternar alto contraste"
          style={{ width: 44, height: 44, fontSize: 18 }}
        >
          👁
        </button>
        {!hideWatch && (
          <div
            className={`watch-pill${watch === 'disconnected' ? ' off' : ''}${watch === 'trying' ? ' try' : ''}`}
          >
            <span style={{ fontSize: 18 }}>⌚</span>
            <span className="dot" />
            <span>{labelMap[watch]}</span>
          </div>
        )}
      </div>
    </div>
  )
}
