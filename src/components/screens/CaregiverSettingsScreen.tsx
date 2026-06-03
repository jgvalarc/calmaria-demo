'use client'

import { useState } from 'react'
import { CaregiverAppBar } from '@/components/shared/CaregiverAppBar'
import type { ScreenProps, BreathRhythm, BreathSpeed } from '@/lib/types'

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string
  value: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <div className="setting-row">
      <div className="lbl">{label}</div>
      <button
        className={`toggle-pill${value ? ' on' : ''}`}
        onClick={() => onChange(!value)}
        aria-label={label}
      />
    </div>
  )
}

function SelectRow({
  label,
  value,
  options,
  onChange,
  valueLabel,
}: {
  label: string
  value: string | number
  options: (string | number)[]
  onChange: (v: string) => void
  valueLabel?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="setting-row"
      style={{ flexDirection: 'column', alignItems: 'stretch' }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex',
          alignItems: 'center',
          background: 'transparent',
          border: 0,
          padding: 0,
          cursor: 'pointer',
          width: '100%',
        }}
      >
        <div className="lbl" style={{ textAlign: 'left' }}>
          {label}
        </div>
        <div className="val">{valueLabel ?? String(value)}</div>
        <div className="chev" style={{ marginLeft: 8 }}>
          {open ? '▴' : '▾'}
        </div>
      </button>
      {open && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
          {options.map((o) => (
            <button
              key={String(o)}
              onClick={() => {
                onChange(String(o))
                setOpen(false)
              }}
              style={{
                border: 0,
                padding: '8px 14px',
                borderRadius: 999,
                background:
                  String(o) === String(value) ? 'var(--primary)' : '#F5F2FF',
                color:
                  String(o) === String(value) ? '#fff' : 'var(--primary)',
                fontWeight: 800,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {String(o)}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

type Draft = {
  bpmThreshold: number
  confirmDelay: string
  rhythm: BreathRhythm
  cycles: number
  speed: BreathSpeed
  narration: boolean
  music: boolean
  volume: number
  hiContrast: boolean
  reduceMotion: boolean
  confetti: boolean
}

export function CaregiverSettingsScreen({
  nav,
  settings,
  tweaks,
}: ScreenProps) {
  const [draft, setDraft] = useState<Draft>({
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
    confetti: settings.confetti,
  })

  const set = <K extends keyof Draft>(k: K, v: Draft[K]) =>
    setDraft((d) => ({ ...d, [k]: v }))

  return (
    <div
      className={`screen bg-soft-lilac scrollable${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
    >
      <CaregiverAppBar
        title="Config. do Responsável"
        onBack={() => nav.go('childSettings')}
        onCancel={() => nav.go('home')}
      />

      <div className="section-title">🔔 Alertas</div>
      <div className="setting-group">
        <div
          className="setting-row"
          style={{ flexDirection: 'column', alignItems: 'stretch' }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="lbl">Limiar de BPM</div>
            <div className="val">+{draft.bpmThreshold}%</div>
          </div>
          <input
            type="range"
            min="20"
            max="50"
            step="5"
            value={draft.bpmThreshold}
            onChange={(e) => set('bpmThreshold', +e.target.value)}
            style={{ accentColor: 'var(--primary)', marginTop: 8 }}
          />
          <div className="sub">Acima do batimento de descanso da criança</div>
        </div>
        <SelectRow
          label="Tempo de confirmação"
          value={draft.confirmDelay}
          options={['5s', '10s', '15s', '30s']}
          onChange={(v) => set('confirmDelay', v)}
        />
      </div>

      <div className="section-title">🌬️ Exercício</div>
      <div className="setting-group">
        <SelectRow
          label="Ritmo de respiração"
          value={draft.rhythm}
          options={['4-4-4', '4-7-8']}
          onChange={(v) => set('rhythm', v as BreathRhythm)}
          valueLabel={draft.rhythm + ' segundos'}
        />
        <SelectRow
          label="Número de voltas"
          value={draft.cycles}
          options={[2, 3, 4, 5, 6]}
          onChange={(v) => set('cycles', Number(v))}
          valueLabel={draft.cycles + ' voltas'}
        />
        <SelectRow
          label="Velocidade da animação"
          value={draft.speed}
          options={['slow', 'normal', 'fast']}
          onChange={(v) => set('speed', v as BreathSpeed)}
          valueLabel={
            { slow: 'Lenta', normal: 'Normal', fast: 'Rápida' }[draft.speed]
          }
        />
      </div>

      <div className="section-title">🔊 Áudio</div>
      <div className="setting-group">
        <ToggleRow
          label="Narração de voz"
          value={draft.narration}
          onChange={(v) => set('narration', v)}
        />
        <ToggleRow
          label="Música de fundo"
          value={draft.music}
          onChange={(v) => set('music', v)}
        />
        <div
          className="setting-row"
          style={{ flexDirection: 'column', alignItems: 'stretch' }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div className="lbl">Volume</div>
            <div className="val">{draft.volume}%</div>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={draft.volume}
            onChange={(e) => set('volume', +e.target.value)}
            style={{ accentColor: 'var(--secondary)', marginTop: 8 }}
          />
        </div>
      </div>

      <div className="section-title">🎨 Acessibilidade</div>
      <div className="setting-group">
        <ToggleRow
          label="Alto contraste"
          value={draft.hiContrast}
          onChange={(v) => set('hiContrast', v)}
        />
        <ToggleRow
          label="Reduzir animações"
          value={draft.reduceMotion}
          onChange={(v) => set('reduceMotion', v)}
        />
        <ToggleRow
          label="Confetes na conclusão"
          value={draft.confetti}
          onChange={(v) => set('confetti', v)}
        />
      </div>

      <div className="section-title">🔒 Segurança</div>
      <div className="setting-group">
        <div className="setting-row">
          <div className="lbl">Alterar PIN de acesso</div>
          <div className="chev">›</div>
        </div>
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
            settings.setBpmThreshold(draft.bpmThreshold)
            settings.setConfirmDelay(draft.confirmDelay)
            settings.setRhythm(draft.rhythm)
            settings.setCycles(draft.cycles)
            settings.setSpeed(draft.speed)
            settings.setNarration(draft.narration)
            settings.setMusic(draft.music)
            settings.setVolume(draft.volume)
            settings.setHiContrast(draft.hiContrast)
            settings.setReduceMotion(draft.reduceMotion)
            settings.setConfetti(draft.confetti)
            nav.go('home')
          }}
        >
          <span style={{ fontSize: 22 }}>✅</span>
          <span>Salvar configurações</span>
        </button>
        <button className="btn btn-discreet" onClick={() => nav.go('home')}>
          ✕ Cancelar
        </button>
      </div>
    </div>
  )
}
