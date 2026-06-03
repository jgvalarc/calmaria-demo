// app.jsx — Main app shell: navigation router, sidebar, phone bezel, tweaks

const SCREENS = [
  { id: 'splash', label: '01 Splash', tag: 'T1', component: 'SplashScreen' },
  { id: 'home', label: '02 Home', tag: 'T2', component: 'HomeScreen' },
  { id: 'alert', label: '03 Alerta BPM', tag: 'T3', component: 'AlertScreen' },
  { id: 'breathDemo', label: '04 Demo Respiração', tag: 'T4-DEMO', component: 'BreathDemoScreen' },
  { id: 'breathing', label: '05 Respiração', tag: 'T4', component: 'BreathingScreen' },
  { id: 'conclusion', label: '06 Conclusão', tag: 'T5', component: 'ConclusionScreen' },
  { id: 'err', label: '07 Sem Relógio', tag: 'T-ERR', component: 'ErrorScreen' },
  { id: 'pinLock', label: '08 PIN', tag: 'T6-PIN', component: 'PinLockScreen' },
  { id: 'history', label: '09 Histórico', tag: 'T6', component: 'HistoryScreen' },
  { id: 'childSettings', label: '10 Config. Criança', tag: 'T7A', component: 'ChildSettingsScreen' },
  { id: 'caregiverSettings', label: '11 Config. Responsável', tag: 'T7B', component: 'CaregiverSettingsScreen' },
];

const FLOWS = [
  { id: 'crise', label: 'Demonstração de crise', steps: ['splash','home','alert','breathing','conclusion'] },
  { id: 'manual', label: 'Exercício manual', steps: ['home','breathDemo','breathing','conclusion'] },
  { id: 'noWatch', label: 'Sem relógio', steps: ['home','err','breathing','conclusion'] },
  { id: 'careg', label: 'Cuidador', steps: ['home','childSettings','pinLock','history'] },
];

function App() {
  // Settings (persist some via localStorage for nice DX)
  const [childName, setChildName] = useStored('cn', 'Theo');
  const [childEmoji, setChildEmoji] = useStored('ce', '💜');
  const [balloon, setBalloon] = useStored('bl', 'balloon');
  const [theme, setTheme] = useStored('th', 'lilac');
  const [rhythm, setRhythm] = useStored('rh', '4-4-4');
  const [cycles, setCycles] = useStored('cy', 4);
  const [speed, setSpeed] = useStored('sp', 'normal');
  const [bpmThreshold, setBpmThreshold] = useStored('bt', 30);
  const [confirmDelay, setConfirmDelay] = useStored('cd', '10s');
  const [narration, setNarration] = useStored('na', false);
  const [music, setMusic] = useStored('mu', false);
  const [volume, setVolume] = useStored('vo', 80);
  const [hiContrast, setHiContrast] = useStored('hc', false);
  const [reduceMotion, setReduceMotion] = useStored('rm', false);
  const [confetti, setConfetti] = useStored('co', true);
  const [seenDemo, setSeenDemo] = useStored('sd', false);
  const [pin] = React.useState('1234');
  const [watchConnected, setWatchConnected] = useStored('wc', true);

  const settings = {
    childName, setChildName, childEmoji, setChildEmoji,
    balloon, setBalloon, theme, setTheme,
    rhythm, setRhythm, cycles, setCycles, speed, setSpeed,
    bpmThreshold, setBpmThreshold, confirmDelay, setConfirmDelay,
    narration, setNarration, music, setMusic, volume, setVolume,
    hiContrast, setHiContrast, reduceMotion, setReduceMotion,
    confetti, setConfetti,
    seenDemo, setSeenDemo,
    pin, watchConnected, setWatchConnected,
  };

  // Tweaks (display-time, in addition to in-app settings)
  const defaults = /*EDITMODE-BEGIN*/{
    "device": "phone",
    "background": "studio",
    "showSidebar": true,
    "minimalist": false,
    "demoNarration": false,
    "balloonStyle": "balloon"
  }/*EDITMODE-END*/;
  const [tweaks, setTweak] = useTweaks(defaults);

  // Navigation state
  const [screenId, setScreenId] = React.useState('home');
  const [history, setHistory] = React.useState(['home']);
  const [pinNext, setPinNext] = React.useState(null);
  const [lastConclusion, setLastConclusion] = React.useState(null);
  const [phraseSeed, setPhraseSeed] = React.useState(0);

  const nav = {
    go: (id, payload) => {
      if (id === 'pinLock' && payload?.next) setPinNext(payload.next);
      if (id === 'conclusion') setLastConclusion(payload || { completed: true });
      setScreenId(id);
      setHistory(h => [...h, id]);
    },
    back: () => {
      setHistory(h => {
        if (h.length <= 1) return h;
        const next = h.slice(0, -1);
        setScreenId(next[next.length - 1]);
        return next;
      });
    },
    reset: (id) => {
      setScreenId(id);
      setHistory([id]);
    },
  };

  const state = {
    pinNext,
    lastConclusion,
    phraseSeed,
    bumpPhraseSeed: () => setPhraseSeed(s => s + 1),
    toggleHiContrast: () => setHiContrast(!hiContrast),
  };

  // Effective tweaks for screens
  const effTweaks = {
    minimalist: tweaks.minimalist || reduceMotion,
    hiContrast: hiContrast,
  };

  // Override balloon per tweak
  const settingsForScreens = {
    ...settings,
    balloon: tweaks.balloonStyle || balloon,
  };

  const Component = window[SCREENS.find(s => s.id === screenId).component];

  const runFlow = (flow) => {
    let i = 0;
    nav.reset(flow.steps[0]);
    const tick = () => {
      i++;
      if (i < flow.steps.length) {
        setScreenId(flow.steps[i]);
        setHistory(h => [...h, flow.steps[i]]);
        if (i < flow.steps.length - 1) setTimeout(tick, 2200);
      }
    };
    setTimeout(tick, 2200);
  };

  return (
    <div className="workbench" data-bg={tweaks.background}>
      {tweaks.showSidebar && (
        <aside className="sidebar">
          <h1>Calmaria — Protótipo</h1>
          <div style={{ fontSize: 12, color: '#7d7a96', padding: '0 8px 8px', lineHeight: 1.45 }}>
            App de autorregulação para crianças com TEA. Aplica os 7 Princípios do Design Universal.
          </div>

          <h2>Telas</h2>
          {SCREENS.map(s => (
            <button key={s.id} className={"nav-btn " + (screenId === s.id ? 'active' : '')}
              onClick={() => nav.reset(s.id)} data-screen-label={s.label}>
              <span>{s.label}</span>
              <span className="tag">{s.tag}</span>
            </button>
          ))}

          <h2>Fluxos de demonstração</h2>
          {FLOWS.map(f => (
            <button key={f.id} className="nav-btn" onClick={() => runFlow(f)}>
              <span>▶ {f.label}</span>
            </button>
          ))}

          <h2>Atalhos</h2>
          <div style={{ display: 'flex', gap: 6, padding: '0 8px', flexWrap: 'wrap' }}>
            <Chip on={watchConnected} onClick={() => setWatchConnected(!watchConnected)}>⌚ relógio</Chip>
            <Chip on={hiContrast} onClick={() => setHiContrast(!hiContrast)}>👁 contraste</Chip>
            <Chip on={tweaks.minimalist} onClick={() => setTweak('minimalist', !tweaks.minimalist)}>○ minimalista</Chip>
            <Chip on={seenDemo} onClick={() => setSeenDemo(!seenDemo)}>✓ viu demo</Chip>
            <Chip on={narration} onClick={() => setNarration(!narration)}>🔊 narração</Chip>
          </div>

          <div style={{ flex: 1 }}/>
          <div style={{ padding: '14px 8px', fontSize: 11, color: '#5a5777', lineHeight: 1.6 }}>
            <div style={{ color: '#9b97b9', fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', fontSize: 10, marginBottom: 6 }}>Sobre</div>
            Protótipo visual exploratório. Todos os dados são fictícios. Layout retrato 412×892dp.
          </div>
        </aside>
      )}

      <main className="stage">
        <div className="phone-shell">
          <AndroidDevice width={400} height={820}>
            <Component
              nav={nav}
              state={state}
              settings={settingsForScreens}
              tweaks={effTweaks}
            />
          </AndroidDevice>
        </div>
        <div className="stage-caption">
          {SCREENS.find(s => s.id === screenId).label} · 412×892dp · retrato
        </div>
      </main>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Apresentação">
          <TweakToggle label="Mostrar barra lateral" value={tweaks.showSidebar}
            onChange={v => setTweak('showSidebar', v)}/>
          <TweakRadio label="Fundo do palco" value={tweaks.background}
            options={[{value:'studio',label:'Estúdio'},{value:'clean',label:'Limpo'}]}
            onChange={v => setTweak('background', v)}/>
        </TweakSection>
        <TweakSection label="Variações do app">
          <TweakToggle label="Modo minimalista (sem animações)"
            value={tweaks.minimalist} onChange={v => setTweak('minimalist', v)}/>
          <TweakSelect label="Elemento mágico" value={tweaks.balloonStyle}
            options={[
              {value:'balloon', label:'🎈 Balão'},
              {value:'bubble',  label:'🫧 Bolha'},
              {value:'cloud',   label:'☁️ Nuvem'}
            ]}
            onChange={v => setTweak('balloonStyle', v)}/>
        </TweakSection>
        <TweakSection label="Estado do protótipo">
          <TweakToggle label="Relógio conectado" value={watchConnected}
            onChange={v => setWatchConnected(v)}/>
          <TweakToggle label="Alto contraste" value={hiContrast}
            onChange={v => setHiContrast(v)}/>
          <TweakToggle label="Narração por voz" value={narration}
            onChange={v => setNarration(v)}/>
          <TweakToggle label="Já viu demo de respiração" value={seenDemo}
            onChange={v => setSeenDemo(v)}/>
          <TweakSelect label="Ritmo da respiração" value={rhythm}
            options={[{value:'4-4-4',label:'4-4-4 Simples'},{value:'4-7-8',label:'4-7-8 Clássica'}]}
            onChange={v => setRhythm(v)}/>
          <TweakSelect label="Velocidade" value={speed}
            options={[{value:'slow',label:'Lenta'},{value:'normal',label:'Normal'},{value:'fast',label:'Rápida'}]}
            onChange={v => setSpeed(v)}/>
          <TweakNumber label="Voltas" value={cycles} min={2} max={6}
            onChange={v => setCycles(v)}/>
          <TweakText label="Nome da criança" value={childName} onChange={v => setChildName(v)}/>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

function Chip({ on, onClick, children }) {
  return (
    <button onClick={onClick} style={{
      appearance: 'none',
      background: on ? 'rgba(45,212,191,0.18)' : 'rgba(255,255,255,0.04)',
      color: on ? '#5EEAD4' : '#a09cb9',
      border: on ? '1px solid rgba(45,212,191,0.45)' : '1px solid rgba(255,255,255,0.08)',
      borderRadius: 999, padding: '5px 10px', fontSize: 11, fontWeight: 700, cursor: 'pointer',
      fontFamily: 'JetBrains Mono, monospace'
    }}>{children}</button>
  );
}

// Tiny localStorage hook
function useStored(key, init) {
  const fullKey = 'calmaria.' + key;
  const [v, setV] = React.useState(() => {
    try {
      const raw = localStorage.getItem(fullKey);
      return raw == null ? init : JSON.parse(raw);
    } catch (e) { return init; }
  });
  React.useEffect(() => {
    try { localStorage.setItem(fullKey, JSON.stringify(v)); } catch (e) {}
  }, [v]);
  return [v, setV];
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
