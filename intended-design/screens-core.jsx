// screens-core.jsx — Splash, Home, Alert, Error
// Screens receive: { nav, state, settings, tweaks }
// nav.go(screen) navigates. nav.back goes back.

function SplashScreen({ nav, tweaks }) {
  React.useEffect(() => {
    const t = setTimeout(() => nav.go('home'), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className={"screen splash" + (tweaks.minimalist ? ' minimalist' : '')}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
        <div style={{ fontSize: 96, lineHeight: 1, animation: 'bounceIn 0.8s' }}>💜</div>
        <div style={{ marginTop: 16, fontSize: 32, fontWeight: 900, color: '#fff', letterSpacing: '-0.01em', textShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
          Calmaria
        </div>
        <div style={{ marginTop: 8, fontSize: 16, color: 'rgba(255,255,255,0.92)', fontWeight: 600 }}>
          Seu companheiro de calma
        </div>
      </div>
      <div className="splash-progress"><span></span></div>
    </div>
  );
}

function HomeScreen({ nav, state, tweaks, settings }) {
  const phrase = useMotiPhrase(state.phraseSeed);
  const watchStatus = settings.watchConnected ? 'connected' : 'disconnected';
  return (
    <div className={"screen bg-gradient" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      <AppBar watch={watchStatus} onContrast={() => state.toggleHiContrast()}
        onSound={() => speak(`Tela inicial. Olá, ${settings.childName}! Você pode respirar, ver seu relógio, seu histórico, ou as configurações.`, settings.narration)} />

      <div className="greeting" style={{ padding: '6px 22px 12px' }}>
        Olá, {settings.childName}! <span style={{ display: 'inline-block', animation: 'bounceIn 1s' }}>👋</span>
      </div>

      <div className="moti-card">
        <div className="moti-emoji">{phrase.emoji}</div>
        <div className="moti-phrase">{phrase.text}</div>
      </div>

      <div style={{ flex: 1 }}></div>

      <div style={{ padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button className="btn btn-primary" onClick={() => nav.go(settings.seenDemo ? 'breathing' : 'breathDemo')}>
          <span style={{ fontSize: 22 }}>🌬️</span>
          <span>Respirar agora</span>
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <button className="btn btn-secondary" onClick={() => settings.watchConnected ? nav.go('alert') : nav.go('err')}
            style={{ fontSize: 15, padding: '0 14px' }}>
            <span style={{ fontSize: 18 }}>⌚</span>
            <span>Meu Relógio</span>
          </button>
          <button className="btn btn-secondary blue" onClick={() => nav.go('pinLock', { next: 'history' })}
            style={{ fontSize: 15, padding: '0 14px' }}>
            <span style={{ fontSize: 18 }}>📊</span>
            <span>Histórico</span>
          </button>
        </div>

        <button className="btn btn-tertiary" onClick={() => nav.go('childSettings')}>
          <span style={{ fontSize: 18 }}>⚙️</span>
          <span>Configurações</span>
        </button>
      </div>

      <div style={{ padding: '18px 22px 14px', textAlign: 'center', fontSize: 13, color: 'var(--text-soft)', fontWeight: 700 }}>
        ✨ Você é incrível! ✨
      </div>
    </div>
  );
}

function AlertScreen({ nav, settings, tweaks }) {
  const [cooldown, setCooldown] = React.useState(4);
  React.useEffect(() => {
    speak(`Ei, ${settings.childName}! Seu coração está bem agitado agora. Tudo bem, vamos nos acalmar juntos.`, settings.narration);
    const t = setInterval(() => setCooldown(c => Math.max(0, c - 1)), 1000);
    return () => { clearInterval(t); stopSpeaking(); };
  }, []);

  return (
    <div className={"screen" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}
      style={{ background: 'linear-gradient(180deg, #F0EEFF 0%, #FCE7F3 100%)' }}>
      <div className="appbar">
        <button className="appbar-btn-sound"
          onClick={() => speak(`Ei, ${settings.childName}! Seu coração está bem agitado agora. Tudo bem, vamos nos acalmar juntos.`, settings.narration)}>🔊</button>
        <div style={{ fontSize: 12, color: 'var(--text-soft)', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>
          ALERTA AUTOMÁTICO
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 22px' }}>
        <div className="alert-emoji">💜</div>
        <div className="alert-title">Ei, {settings.childName}!</div>
        <div className="alert-body">
          Seu coração está bem agitado agora.<br/>
          Tudo bem! Vamos nos acalmar juntos. 💙
        </div>
      </div>

      <div style={{ padding: '0 22px 14px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button className="btn btn-primary" onClick={() => nav.go('breathing')}>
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
  );
}

function CooldownRing({ seconds, remaining }) {
  const r = 7;
  const c = 2 * Math.PI * r;
  const pct = (seconds - remaining) / seconds;
  return (
    <svg className="dismiss-cooldown-ring" viewBox="0 0 18 18">
      <circle cx="9" cy="9" r={r} stroke="#E5E7EB" strokeWidth="2.5" fill="none" />
      <circle cx="9" cy="9" r={r} stroke="var(--primary)" strokeWidth="2.5" fill="none"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        transform="rotate(-90 9 9)"
        style={{ transition: 'stroke-dashoffset .9s linear' }}
      />
    </svg>
  );
}

function ErrorScreen({ nav, settings, tweaks }) {
  React.useEffect(() => {
    speak(`Não encontrei seu relógio. Mas você ainda pode fazer o exercício de respiração!`, settings.narration);
    return () => stopSpeaking();
  }, []);
  return (
    <div className={"screen bg-soft-lilac" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      <div className="appbar">
        <button className="appbar-btn-sound"
          onClick={() => speak('Não encontrei seu relógio. Mas você ainda pode fazer o exercício de respiração!', settings.narration)}>🔊</button>
        <button className="btn-icon-circle" onClick={() => nav.go('home')}
          style={{ width: 44, height: 44, fontSize: 18 }}>✕</button>
      </div>
      <div className="err-emoji">⌚<span style={{ fontSize: 50, position: 'relative', top: -16, left: -8 }}>❓</span></div>
      <div style={{ padding: '0 22px', textAlign: 'center' }}>
        <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--primary)' }}>
          Não encontrei seu relógio 😕
        </div>
        <div style={{ fontSize: 17, color: 'var(--text-main)', fontWeight: 600, marginTop: 14, lineHeight: 1.5 }}>
          Sem o relógio, eu não consigo ver seu coração. Mas você ainda pode fazer o exercício!
        </div>
      </div>
      <div style={{ flex: 1 }}></div>
      <div style={{ padding: '0 22px 14px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button className="btn btn-primary" onClick={() => nav.go('breathing')}>
          <span style={{ fontSize: 22 }}>🌬️</span>
          <span>Respirar sem relógio</span>
        </button>
        <button className="btn btn-secondary lilac" onClick={() => nav.go('home')}>
          <span style={{ fontSize: 22 }}>⌚</span>
          <span>Tentar conectar de novo</span>
        </button>
      </div>
      <div style={{ textAlign: 'center', padding: '8px 0 18px' }}>
        <button style={{
          background: 'transparent', border: 0, color: 'var(--text-soft)',
          fontSize: 15, fontWeight: 700, textDecoration: 'underline', cursor: 'pointer'
        }} onClick={() => nav.go('home')}>
          Pedir ajuda para alguém
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { SplashScreen, HomeScreen, AlertScreen, ErrorScreen });
