// screens-breath.jsx — BreathDemo, Breathing, Conclusion

const RHYTHM_PRESETS = {
  '4-4-4': { inspira: 4, segura: 4, solta: 4, label: '4-4-4 Simples' },
  '4-7-8': { inspira: 4, segura: 7, solta: 8, label: '4-7-8 Clássica' },
};

const SPEED_FACTOR = { slow: 1.3, normal: 1.0, fast: 0.75 };

function BreathDemoScreen({ nav, settings, tweaks }) {
  const [phase, setPhase] = React.useState('inspira');
  const rhythm = RHYTHM_PRESETS[settings.rhythm] || RHYTHM_PRESETS['4-4-4'];
  const speed = SPEED_FACTOR[settings.speed] || 1;

  React.useEffect(() => {
    speak('Veja o que vamos fazer! O balão vai subir quando você inspira e descer quando você solta o ar.', settings.narration);
    const t1 = setTimeout(() => setPhase('segura'), rhythm.inspira * 1000 * speed);
    const t2 = setTimeout(() => setPhase('solta'), (rhythm.inspira + rhythm.segura) * 1000 * speed);
    const t3 = setTimeout(() => setPhase('done'), (rhythm.inspira + rhythm.segura + rhythm.solta) * 1000 * speed);
    return () => { [t1,t2,t3].forEach(clearTimeout); stopSpeaking(); };
  }, []);

  const phaseText = { inspira: 'INSPIRA', segura: 'SEGURA', solta: 'SOLTA', done: 'DEMONSTRAÇÃO' };
  const balloonStyle = {
    inspira: { transform: 'translateY(-30px) scale(1.2)' },
    segura: { transform: 'translateY(-30px) scale(1.2)' },
    solta: { transform: 'translateY(20px) scale(0.85)' },
    done: { transform: 'translateY(-10px) scale(1)' },
  };

  return (
    <div className={"screen bg-gradient" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      <div className="breath-header">
        <button className="btn-icon-circle" onClick={() => nav.go('breathing')}
          style={{ width: 44, height: 44, fontSize: 18 }}>←</button>
        <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: 'var(--text-soft)', fontWeight: 700, letterSpacing: 0.05 }}>
          PRIMEIRA VEZ • DEMO
        </div>
      </div>

      <div style={{ padding: '4px 22px 0' }}>
        <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--primary)', textAlign: 'center' }}>
          Veja o que vamos fazer!
        </div>
        <div style={{ fontSize: 15, color: 'var(--text-soft)', fontWeight: 600, textAlign: 'center', marginTop: 6 }}>
          O balão vai subir e descer. Respira com ele!
        </div>
      </div>

      <div className="balloon-stage">
        <Balloon kind={settings.balloon} phase={phase} extraStyle={balloonStyle[phase]} number={null}/>
      </div>

      <div className={"phase-label " + phase}>{phaseText[phase]}</div>

      <div style={{ padding: '14px 22px 18px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {phase === 'done' ? (
          <button className="btn btn-primary" onClick={() => { settings.setSeenDemo(true); nav.go('breathing'); }}>
            <span style={{ fontSize: 22 }}>🌬️</span>
            <span>Estou pronto!</span>
          </button>
        ) : (
          <button className="btn btn-tertiary" disabled>
            <span style={{ fontSize: 14, opacity: 0.6 }}>aguarde a demonstração…</span>
          </button>
        )}
        <button onClick={() => { settings.setSeenDemo(true); nav.go('breathing'); }}
          style={{ background: 'transparent', border: 0, color: 'var(--text-soft)', fontWeight: 700, fontSize: 14, textDecoration: 'underline', cursor: 'pointer' }}>
          Pular demonstração
        </button>
      </div>
    </div>
  );
}

function Balloon({ kind, phase, extraStyle = {}, number }) {
  return (
    <div className={"balloon " + (kind || 'balloon') + ' phase-' + phase} style={extraStyle}>
      {number != null && <span className="countdown">{number}</span>}
    </div>
  );
}

function BreathingScreen({ nav, settings, tweaks }) {
  const rhythm = RHYTHM_PRESETS[settings.rhythm] || RHYTHM_PRESETS['4-4-4'];
  const speed = SPEED_FACTOR[settings.speed] || 1;
  const totalCycles = settings.cycles;

  const phases = [
    { name: 'prep', label: 'PREPARE-SE', dur: 3 },
    { name: 'inspira', label: 'INSPIRA', dur: rhythm.inspira },
    { name: 'segura', label: 'SEGURA', dur: rhythm.segura },
    { name: 'solta', label: 'SOLTA', dur: rhythm.solta },
  ];

  const [cycle, setCycle] = React.useState(0);
  const [phaseIdx, setPhaseIdx] = React.useState(0); // 0=prep, then loop 1..3
  const [remaining, setRemaining] = React.useState(phases[0].dur);
  const [showExitModal, setShowExitModal] = React.useState(false);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused || showExitModal) return;
    if (remaining <= 0) {
      // advance
      let nextPhaseIdx = phaseIdx + 1;
      let nextCycle = cycle;
      if (nextPhaseIdx > 3) {
        nextCycle = cycle + 1;
        nextPhaseIdx = 1; // skip prep on subsequent cycles
      }
      if (nextCycle >= totalCycles) {
        nav.go('conclusion', { completed: true });
        return;
      }
      setCycle(nextCycle);
      setPhaseIdx(nextPhaseIdx);
      setRemaining(phases[nextPhaseIdx].dur);
      // announce
      const phName = phases[nextPhaseIdx].name;
      if (phName === 'inspira') speak('Inspira devagar', settings.narration);
      else if (phName === 'segura') speak('Segura', settings.narration);
      else if (phName === 'solta') speak('Solta o ar', settings.narration);
      return;
    }
    const t = setTimeout(() => setRemaining(r => r - 1), 1000 * speed);
    return () => clearTimeout(t);
  }, [remaining, paused, showExitModal]);

  React.useEffect(() => {
    speak('Vamos respirar juntos. Prepare-se.', settings.narration);
    return () => stopSpeaking();
  }, []);

  const phase = phases[phaseIdx];
  const progress = ((phase.dur - remaining) / phase.dur) * 100;

  const balloonStyle = {
    prep:    { transform: 'translateY(0) scale(1)' },
    inspira: { transform: 'translateY(-30px) scale(1.25)' },
    segura:  { transform: 'translateY(-30px) scale(1.25)' },
    solta:   { transform: 'translateY(25px) scale(0.85)' },
  }[phase.name];

  const transitionMs = phase.name === 'inspira' || phase.name === 'solta' ? phase.dur * 1000 * speed : 600;

  return (
    <div className={"screen bg-gradient" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      <div className="breath-header">
        <button className="btn-icon-circle" onClick={() => setShowExitModal(true)}
          style={{ width: 44, height: 44, fontSize: 18 }}>←</button>
        <div className="cycles-card">
          <span className="lbl">Voltas feitas</span>
          <span className="val">{cycle} / {totalCycles}</span>
        </div>
      </div>

      <div className="breath-tech">
        <div className="h">Respiração {settings.rhythm}</div>
        <div className="s">
          Inspire por {rhythm.inspira}s · Segure {rhythm.segura}s · Solte {rhythm.solta}s
        </div>
      </div>

      <div className="balloon-stage">
        <Balloon
          kind={settings.balloon}
          phase={phase.name}
          extraStyle={{ ...balloonStyle, transition: `transform ${transitionMs}ms ease-in-out, background 600ms` }}
          number={remaining}
        />
      </div>

      <div className={"phase-label " + phase.name}>{phase.label}</div>
      <div className={"phase-progress " + phase.name}>
        <span style={{ width: progress + '%' }}></span>
      </div>

      <div className="bottom-tip">
        💜 Concentre-se na respiração
      </div>

      {showExitModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--primary)' }}>
              Quer parar agora?
            </div>
            <div style={{ fontSize: 15, color: 'var(--text-soft)', fontWeight: 600, marginTop: 8 }}>
              Você foi muito bem até agora! ⭐
            </div>
            <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button className="btn btn-primary" onClick={() => setShowExitModal(false)}>
                <span style={{ fontSize: 20 }}>🌬️</span>
                <span>Continuar</span>
              </button>
              <button className="btn btn-discreet" onClick={() => nav.go('conclusion', { completed: false, completedCycles: cycle })}>
                Parar por hoje
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ConclusionScreen({ nav, state, settings, tweaks }) {
  const completed = state.lastConclusion?.completed ?? true;
  const titles = completed
    ? ['Você arrasou! 🌟', 'Que incrível! 💪', 'Mandou muito bem! ⭐']
    : ['Você foi muito bem! 💜', 'Cada vez fica mais fácil! 🌟'];
  const [titleIdx] = React.useState(() => Math.floor(Math.random() * titles.length));
  const [showConfetti, setShowConfetti] = React.useState(!tweaks.minimalist);

  React.useEffect(() => {
    speak(`Parabéns, ${settings.childName}! Seu coração está mais calmo agora. Você foi incrível!`, settings.narration);
    return () => stopSpeaking();
  }, []);

  const confettiEmojis = ['✨','⭐','💫','🌟','💜','🎉'];
  const confetti = Array.from({ length: 22 }, (_, i) => ({
    e: confettiEmojis[i % confettiEmojis.length],
    left: Math.random() * 95 + '%',
    dur: 2.5 + Math.random() * 2.5,
    delay: Math.random() * 1.5,
  }));

  return (
    <div className={"screen bg-gradient" + (tweaks.minimalist ? ' minimalist' : '') + (tweaks.hiContrast ? ' hi-contrast' : '')}>
      {showConfetti && (
        <div className="confetti">
          {confetti.map((c, i) => (
            <span key={i} style={{ left: c.left, animationDuration: c.dur + 's', animationDelay: c.delay + 's' }}>{c.e}</span>
          ))}
        </div>
      )}

      <div style={{ position: 'absolute', top: 14, right: 14 }}>
        <button className="btn-icon-circle"
          onClick={() => setShowConfetti(v => !v)}
          style={{ width: 44, height: 44, fontSize: 16 }}
          aria-label="Alternar animação"
          title="Alternar animação">
          {showConfetti ? '✕' : '✨'}
        </button>
      </div>

      <div className="trophy">🏆</div>
      <div style={{ textAlign: 'center', padding: '0 22px' }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--primary)' }}>{titles[titleIdx]}</div>
        <div style={{ fontSize: 17, color: 'var(--text-main)', fontWeight: 600, marginTop: 10 }}>
          {completed
            ? <>Seu coração está mais calmo agora. Parabéns!</>
            : <>Você tentou, e isso é o que importa. Volte quando quiser! 💜</>}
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

      <div style={{ flex: 1 }}></div>

      <div style={{ padding: '0 22px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button className="btn btn-primary" onClick={() => { state.bumpPhraseSeed(); nav.go('home'); }}>
          <span style={{ fontSize: 22 }}>🏠</span>
          <span>Voltar ao início</span>
        </button>
        <button onClick={() => nav.go('pinLock', { next: 'history' })}
          style={{ background: 'transparent', border: 0, color: 'var(--primary)', fontWeight: 800, fontSize: 16, textDecoration: 'underline', cursor: 'pointer', padding: 8 }}>
          Ver minhas conquistas 🏆
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { BreathDemoScreen, BreathingScreen, ConclusionScreen, Balloon });
