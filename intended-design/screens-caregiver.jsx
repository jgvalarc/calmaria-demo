// screens-caregiver.jsx — PIN, History, Child Settings, Caregiver Settings

function PinLockScreen({ nav, state, settings, tweaks }) {
  const [entered, setEntered] = React.useState('');
  const [attempts, setAttempts] = React.useState(0);
  const [showHint, setShowHint] = React.useState(false);

  const handleKey = (n) => {
    if (entered.length >= 4) return;
    const next = entered + n;
    setEntered(next);
    if (next.length === 4) {
      setTimeout(() => {
        if (next === settings.pin) {
          const dest = state.pinNext || 'history';
          nav.go(dest);
        } else {
          const a = attempts + 1;
          setAttempts(a);
          setEntered('');
          if (a >= 3) setShowHint(true);
        }
      }, 250);
    }
  };
  const handleDel = () => setEntered((e) => e.slice(0, -1));

  return (
    <div className={"screen bg-soft-lilac" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      <CaregiverAppBar title="Área dos Responsáveis" onBack={() => nav.back()} />

      <div style={{ textAlign: 'center', padding: '20px 22px 0' }}>
        <div style={{ fontSize: 56 }}>🔒</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--primary)', marginTop: 8 }}>
          Digite o código
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-soft)', marginTop: 4, fontWeight: 600 }}>
          para continuar
        </div>
      </div>

      <div className="pin-dots">
        {[0, 1, 2, 3].map((i) =>
        <div key={i} className={"pin-dot " + (entered.length > i ? 'filled' : '')}
        style={{ transform: attempts > 0 && entered.length === 0 ? 'translateX(0)' : '' }} />
        )}
      </div>
      {attempts > 0 &&
      <div style={{ textAlign: 'center', color: 'var(--accent)', fontWeight: 700, fontSize: 14, marginTop: -16, marginBottom: 8 }}>
          Código incorreto, tente de novo
        </div>
      }

      <div className="pin-grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) =>
        <button key={n} className="pin-key" onClick={() => handleKey(String(n))}>{n}</button>
        )}
        <div className="pin-key transparent" />
        <button className="pin-key" onClick={() => handleKey('0')}>0</button>
        <button className="pin-key" onClick={handleDel} style={{ fontSize: 20 }}>⌫</button>
      </div>

      <div style={{ textAlign: 'center', padding: '20px 22px', fontSize: 13, color: 'var(--text-soft)', fontWeight: 700 }}>
        {showHint ?
        <div>O código padrão é: <strong style={{ color: 'var(--primary)', fontSize: 16 }}>1234</strong></div> :

        <button style={{ background: 'transparent', border: 0, color: 'var(--text-soft)', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline', fontSize: 13 }}
        onClick={() => setShowHint(true)}>
            Esqueceu o código?
          </button>
        }
      </div>
    </div>);

}

function HistoryScreen({ nav, tweaks }) {
  const [tab, setTab] = React.useState('semana');
  return (
    <div className={"screen" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')} style={{ background: '#FAFAFF' }}>
      <CaregiverAppBar title="Relatório de Theo" onBack={() => nav.go('home')} />

      <div className="toggle-row">
        <button className={tab === 'semana' ? 'active' : ''} onClick={() => setTab('semana')}>Semana</button>
        <button className={tab === 'mes' ? 'active' : ''} onClick={() => setTab('mes')}>Mês</button>
      </div>

      <div className="summary-card">
        <div style={{ fontSize: 38 }}>📊</div>
        <div style={{ flex: 1 }}>
          <div className="lbl">{tab === 'semana' ? 'Esta semana' : 'Este mês'}</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span className="big">{tab === 'semana' ? 5 : 19}</span>
            <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.92 }}>episódios</span>
          </div>
          <div className="lbl">{tab === 'semana' ? '80% concluídos ✓' : '74% concluídos ✓'}</div>
        </div>
      </div>

      <div className="chart-card">
        <div className="chart-title">BPM máximo por dia</div>
        <BpmChart tab={tab} />
      </div>

      <div className="section-title">Episódios recentes</div>

      <div className="episode-card">
        <div className="icon">✅</div>
        <div className="ep-body">
          <div className="ep-when">Hoje, 14h32</div>
          <div className="ep-meta">BPM máx: 118 · Duração: 3min 20s</div>
        </div>
        <div className="status-pill">Concluído</div>
      </div>

      <div className="episode-card partial">
        <div className="icon">⚠️</div>
        <div className="ep-body">
          <div className="ep-when">Ontem, 09h15</div>
          <div className="ep-meta">BPM máx: 125 · 1min 48s</div>
        </div>
        <div className="status-pill">Parcial</div>
      </div>

      <div className="episode-card">
        <div className="icon">✅</div>
        <div className="ep-body">
          <div className="ep-when">Seg., 18h04</div>
          <div className="ep-meta">BPM máx: 112 · Duração: 4min 02s</div>
        </div>
        <div className="status-pill">Concluído</div>
      </div>

      <div className="episode-card">
        <div className="icon">✅</div>
        <div className="ep-body">
          <div className="ep-when">Dom., 11h20</div>
          <div className="ep-meta">BPM máx: 109 · Duração: 3min 50s</div>
        </div>
        <div className="status-pill">Concluído</div>
      </div>

      <div style={{ height: 18 }} />

      <div className="history-footer">
        <button className="btn btn-primary">
          <span style={{ fontSize: 22 }}>📄</span>
          <span>Exportar Relatório</span>
        </button>
      </div>
    </div>);

}

function BpmChart({ tab }) {
  const dataWeek = [105, 98, 118, 112, 125, 109, 96];
  const labelsWeek = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const data = dataWeek;
  const labels = labelsWeek;
  const w = 320,h = 110,pad = 22;
  const max = 140,min = 70;
  const stepX = (w - pad * 2) / (data.length - 1);
  const y = (v) => h - pad - (v - min) / (max - min) * (h - pad * 2);
  const pts = data.map((v, i) => [pad + i * stepX, y(v)]);
  const path = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ',' + p[1]).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
      <line x1={pad} y1={y(120)} x2={w - pad} y2={y(120)} stroke="#FEE2E2" strokeDasharray="4 4" />
      <text x={w - pad} y={y(120) - 3} fontSize="9" fill="#9CA3AF" textAnchor="end" fontWeight="700">limiar 120</text>
      <path d={path} stroke="var(--primary)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
      {pts.map(([x, yy], i) =>
      <g key={i}>
          <circle cx={x} cy={yy} r="4" fill={data[i] > 120 ? 'var(--warning)' : 'var(--secondary)'} />
          <text x={x} y={h - 4} fontSize="10" textAnchor="middle" fill="var(--text-soft)" fontWeight="700">{labels[i]}</text>
        </g>
      )}
    </svg>);

}

function ChildSettingsScreen({ nav, settings, tweaks }) {
  const [name, setName] = React.useState(settings.childName);
  const [emoji, setEmoji] = React.useState(settings.childEmoji || '💜');
  const [balloon, setBalloon] = React.useState(settings.balloon);
  const [theme, setTheme] = React.useState(settings.theme || 'lilac');

  const balloons = [
  { id: 'balloon', emoji: '🎈', name: 'Balão' },
  { id: 'bubble', emoji: '🫧', name: 'Bolha' },
  { id: 'cloud', emoji: '☁️', name: 'Nuvem' }];

  const emojis = ['💜', '🌟', '🐱', '🐶', '🦊', '🐼', '🦄', '🐢', '🌈', '⭐', '🌸', '🌙'];

  return (
    <div className={"screen bg-soft-lilac" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')} style={{ overflowY: 'auto' }}>
      <CaregiverAppBar title="Minhas Configurações" onBack={() => nav.go('home')} onCancel={() => nav.go('home')} />

      <div style={{ padding: '0 22px' }}>
        <button className="appbar-btn-sound" style={{ width: 44, height: 44 }}
        onClick={() => speak('Configurações. Aqui você pode mudar seu nome, seu emoji e as cores do app.', settings.narration)}>🔊</button>
      </div>

      <div className="section-title">Como você quer aparecer?</div>
      <div className="setting-group">
        <div className="setting-row">
          <div className="lbl">Meu nome</div>
          <input value={name} onChange={(e) => setName(e.target.value)}
          style={{
            background: '#F5F2FF', border: '1px solid var(--line)',
            borderRadius: 12, padding: '8px 12px', fontWeight: 800,
            color: 'var(--primary)', fontSize: 16, width: 120,
            textAlign: 'right',
            fontFamily: 'Nunito'
          }} />
        </div>
        <div className="setting-row">
          <div className="lbl">Meu emoji</div>
          <div style={{ fontSize: 28 }}>{emoji}</div>
        </div>
      </div>

      <div className="setting-group">
        <div className="avatar-grid">
          {emojis.map((e) =>
          <button key={e}
          onClick={() => setEmoji(e)}
          className={"avatar-pick" + (emoji === e ? ' selected' : '')}>{e}</button>
          )}
        </div>
      </div>

      <div className="section-title">Meu elemento mágico</div>
      <div className="setting-group">
        <div className="emoji-grid">
          {balloons.map((b) =>
          <button key={b.id}
          onClick={() => setBalloon(b.id)}
          className={"emoji-pick" + (balloon === b.id ? ' selected' : '')}
          style={{ flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 36, lineHeight: 1 }}>{b.emoji}</span>
              <span className="name">{b.name}</span>
            </button>
          )}
        </div>
      </div>

      <div className="section-title">Cores do app</div>
      <div className="setting-group">
        <div className="theme-swatches">
          <button className={"theme-swatch" + (theme === 'lilac' ? ' selected' : '')}
          style={{ background: 'linear-gradient(135deg, #8B5CF6, #C4B5FD)' }} onClick={() => setTheme('lilac')} />
          <button className={"theme-swatch" + (theme === 'teal' ? ' selected' : '')}
          style={{ background: 'linear-gradient(135deg, #14B8A6, #5EEAD4)' }} onClick={() => setTheme('teal')} />
          <button className={"theme-swatch" + (theme === 'pink' ? ' selected' : '')}
          style={{ background: 'linear-gradient(135deg, #EC4899, #F9A8D4)' }} onClick={() => setTheme('pink')} />
          <button className={"theme-swatch" + (theme === 'sky' ? ' selected' : '')}
          style={{ background: 'linear-gradient(135deg, #3B82F6, #93C5FD)' }} onClick={() => setTheme('sky')} />
        </div>
      </div>

      <div className="section-title">Área dos Responsáveis</div>
      <div className="setting-group">
        <button className="setting-row" style={{ border: 0, background: 'transparent', width: '100%' }}
        onClick={() => nav.go('pinLock', { next: 'caregiverSettings' })}>
          <div className="lbl">🔒 Abrir configurações do responsável</div>
          <div className="chev">›</div>
        </button>
      </div>

      <div style={{ padding: '4px 22px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className="btn btn-primary" onClick={() => {
          settings.setChildName(name);
          settings.setChildEmoji(emoji);
          settings.setBalloon(balloon);
          settings.setTheme(theme);
          nav.go('home');
        }}>
          <span style={{ fontSize: 22 }}>✅</span>
          <span>Salvar minhas escolhas</span>
        </button>
        <button className="btn btn-discreet" onClick={() => nav.go('home')}>
          ✕ Cancelar
        </button>
      </div>
    </div>);

}

function CaregiverSettingsScreen({ nav, settings, tweaks }) {
  const [draft, setDraft] = React.useState({
    bpmThreshold: settings.bpmThreshold,
    confirmDelay: settings.confirmDelay,
    rhythm: settings.rhythm,
    cycles: settings.cycles,
    speed: settings.speed,
    narration: settings.narration,
    music: settings.music,
    volume: settings.volume,
    hiContrast: settings.hiContrast,
    reduceMotion: settings.reduceMotion,
    confetti: settings.confetti
  });
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));

  return (
    <div className={"screen bg-soft-lilac" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')} style={{ overflowY: 'auto' }}>
      <CaregiverAppBar title="Config. do Responsável" onBack={() => nav.go('childSettings')} onCancel={() => nav.go('home')} />

      <div className="section-title">🔔 Alertas</div>
      <div className="setting-group">
        <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="lbl">Limiar de BPM</div>
            <div className="val">+{draft.bpmThreshold}%</div>
          </div>
          <input type="range" min="20" max="50" step="5" value={draft.bpmThreshold}
          onChange={(e) => set('bpmThreshold', +e.target.value)}
          style={{ accentColor: 'var(--primary)', marginTop: 8 }} />
          <div className="sub">Acima do batimento de descanso da criança</div>
        </div>
        <SelectRow label="Tempo de confirmação" value={draft.confirmDelay}
        options={['5s', '10s', '15s', '30s']} onChange={(v) => set('confirmDelay', v)} />
      </div>

      <div className="section-title">🌬️ Exercício</div>
      <div className="setting-group">
        <SelectRow label="Ritmo de respiração" value={draft.rhythm}
        options={['4-4-4', '4-7-8']} onChange={(v) => set('rhythm', v)} valueLabel={draft.rhythm + ' segundos'} />
        <SelectRow label="Número de voltas" value={draft.cycles}
        options={[2, 3, 4, 5, 6]} onChange={(v) => set('cycles', v)} valueLabel={draft.cycles + ' voltas'} />
        <SelectRow label="Velocidade da animação" value={draft.speed}
        options={['slow', 'normal', 'fast']} onChange={(v) => set('speed', v)}
        valueLabel={{ slow: 'Lenta', normal: 'Normal', fast: 'Rápida' }[draft.speed]} />
      </div>

      <div className="section-title">🔊 Áudio</div>
      <div className="setting-group">
        <ToggleRow label="Narração de voz" value={draft.narration} onChange={(v) => set('narration', v)} />
        <ToggleRow label="Música de fundo" value={draft.music} onChange={(v) => set('music', v)} />
        <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="lbl">Volume</div>
            <div className="val">{draft.volume}%</div>
          </div>
          <input type="range" min="0" max="100" value={draft.volume}
          onChange={(e) => set('volume', +e.target.value)}
          style={{ accentColor: 'var(--secondary)', marginTop: 8 }} />
        </div>
      </div>

      <div className="section-title">🎨 Acessibilidade</div>
      <div className="setting-group">
        <ToggleRow label="Alto contraste" value={draft.hiContrast} onChange={(v) => set('hiContrast', v)} />
        <ToggleRow label="Reduzir animações" value={draft.reduceMotion} onChange={(v) => set('reduceMotion', v)} />
        <ToggleRow label="Confetes na conclusão" value={draft.confetti} onChange={(v) => set('confetti', v)} />
      </div>

      <div className="section-title">🔒 Segurança</div>
      <div className="setting-group">
        <div className="setting-row">
          <div className="lbl">Alterar PIN de acesso</div>
          <div className="chev">›</div>
        </div>
      </div>

      <div style={{ padding: '4px 22px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className="btn btn-primary" onClick={() => {
          Object.entries(draft).forEach(([k, v]) => settings['set' + k.charAt(0).toUpperCase() + k.slice(1)]?.(v));
          nav.go('home');
        }}>
          <span style={{ fontSize: 22 }}>✅</span>
          <span>Salvar configurações</span>
        </button>
        <button className="btn btn-discreet" onClick={() => nav.go('home')}>✕ Cancelar</button>
      </div>
    </div>);

}

function SelectRow({ label, value, options, onChange, valueLabel }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="setting-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
      <button onClick={() => setOpen(!open)}
      style={{ display: 'flex', alignItems: 'center', background: 'transparent', border: 0, padding: 0, cursor: 'pointer', width: '100%' }}>
        <div className="lbl" style={{ textAlign: 'left' }}>{label}</div>
        <div className="val">{valueLabel || value}</div>
        <div className="chev" style={{ marginLeft: 8 }}>{open ? '▴' : '▾'}</div>
      </button>
      {open &&
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {options.map((o) =>
        <button key={o}
        onClick={() => {onChange(o);setOpen(false);}}
        style={{
          border: 0, padding: '8px 14px', borderRadius: 999,
          background: o === value ? 'var(--primary)' : '#F5F2FF',
          color: o === value ? '#fff' : 'var(--primary)',
          fontWeight: 800, fontSize: 13, cursor: 'pointer'
        }}>{String(o)}</button>
        )}
        </div>
      }
    </div>);

}

function ToggleRow({ label, value, onChange }) {
  return (
    <div className="setting-row">
      <div className="lbl">{label}</div>
      <button className={"toggle-pill " + (value ? 'on' : '')}
      onClick={() => onChange(!value)} aria-label={label} />
    </div>);

}

Object.assign(window, {
  PinLockScreen, HistoryScreen, ChildSettingsScreen, CaregiverSettingsScreen,
  SelectRow, ToggleRow, BpmChart
});