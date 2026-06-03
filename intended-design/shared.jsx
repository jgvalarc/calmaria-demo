// shared.jsx — design tokens helpers + appbar/common bits

const motivationalPhrases = [
  { emoji: '💜', text: 'Você é incrível!' },
  { emoji: '🌟', text: 'Hoje vai ser um ótimo dia!' },
  { emoji: '💪', text: 'Você consegue!' },
  { emoji: '🧘', text: 'Respira fundo, tudo vai ficar bem' },
  { emoji: '⭐', text: 'Cada dia você fica mais forte!' },
];

function AppBar({ watch = 'connected', soundOn = false, onSound, onContrast, hideWatch = false }) {
  const labelMap = {
    connected: 'Conectado',
    disconnected: 'Sem relógio',
    trying: 'Reconectando…',
  };
  return (
    <div className="appbar">
      <button
        className={"appbar-btn-sound" + (soundOn ? ' on' : '')}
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
        >👁</button>
        {!hideWatch && (
          <div className={"watch-pill " + (watch === 'connected' ? '' : watch === 'trying' ? 'try' : 'off')}>
            <span style={{ fontSize: 18 }}>⌚</span>
            <span className="dot"></span>
            <span>{labelMap[watch]}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function CaregiverAppBar({ title, onBack, onCancel }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 18px 8px', justifyContent: 'space-between'
    }}>
      <button className="btn-icon-circle" onClick={onBack} aria-label="Voltar"
        style={{ width: 44, height: 44, fontSize: 18 }}>←</button>
      <div style={{ flex: 1, fontWeight: 900, color: 'var(--text-main)', fontSize: 18 }}>{title}</div>
      {onCancel && (
        <button onClick={onCancel} style={{
          background: 'transparent', border: 0, color: 'var(--text-soft)',
          fontWeight: 800, fontSize: 14, cursor: 'pointer'
        }}>Cancelar</button>
      )}
    </div>
  );
}

// Hook: rotating phrase index (stable for screen lifetime)
function useMotiPhrase(seed = 0) {
  const idx = React.useMemo(() => Math.floor((Date.now()/1000 + seed) % motivationalPhrases.length), [seed]);
  return motivationalPhrases[idx];
}

// Speak using web speech if available
function speak(text, enabled = true) {
  if (!enabled) return;
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function stopSpeaking() {
  try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
}

Object.assign(window, {
  motivationalPhrases, AppBar, CaregiverAppBar, useMotiPhrase, speak, stopSpeaking,
});
