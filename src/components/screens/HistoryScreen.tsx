'use client'

import { useState } from 'react'
import { CaregiverAppBar } from '@/components/shared/CaregiverAppBar'
import type { ScreenProps } from '@/lib/types'

const DATA_WEEK = [105, 98, 118, 112, 125, 109, 96]
const LABELS_WEEK = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']

function BpmChart({ tab }: { tab: string }) {
  const data = DATA_WEEK
  const labels = LABELS_WEEK
  const w = 320,
    h = 110,
    pad = 22
  const max = 140,
    min = 70
  const stepX = (w - pad * 2) / (data.length - 1)
  const y = (v: number) => h - pad - ((v - min) / (max - min)) * (h - pad * 2)
  const pts = data.map((v, i) => [pad + i * stepX, y(v)])
  const path = pts
    .map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ',' + p[1])
    .join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
      <line
        x1={pad}
        y1={y(120)}
        x2={w - pad}
        y2={y(120)}
        stroke="#FEE2E2"
        strokeDasharray="4 4"
      />
      <text
        x={w - pad}
        y={y(120) - 3}
        fontSize="9"
        fill="#9CA3AF"
        textAnchor="end"
        fontWeight="700"
      >
        limiar 120
      </text>
      <path
        d={path}
        stroke="var(--primary)"
        strokeWidth="2.5"
        fill="none"
        strokeLinejoin="round"
      />
      {pts.map(([x, yy], i) => (
        <g key={i}>
          <circle
            cx={x}
            cy={yy}
            r="4"
            fill={data[i] > 120 ? 'var(--warning)' : 'var(--secondary)'}
          />
          <text
            x={x}
            y={h - 4}
            fontSize="10"
            textAnchor="middle"
            fill="var(--text-soft)"
            fontWeight="700"
          >
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  )
}

export function HistoryScreen({ nav, tweaks }: ScreenProps) {
  const [tab, setTab] = useState('semana')

  return (
    <div
      className={`screen scrollable${tweaks.minimalist ? ' minimalist' : ''}${tweaks.hiContrast ? ' hi-contrast' : ''}`}
      style={{ background: '#FAFAFF' }}
    >
      <CaregiverAppBar title="Relatório de Theo" onBack={() => nav.go('home')} />

      <div className="toggle-row">
        <button
          className={tab === 'semana' ? 'active' : ''}
          onClick={() => setTab('semana')}
        >
          Semana
        </button>
        <button
          className={tab === 'mes' ? 'active' : ''}
          onClick={() => setTab('mes')}
        >
          Mês
        </button>
      </div>

      <div className="summary-card">
        <div style={{ fontSize: 38 }}>📊</div>
        <div style={{ flex: 1 }}>
          <div className="lbl">
            {tab === 'semana' ? 'Esta semana' : 'Este mês'}
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
            <span className="big">{tab === 'semana' ? 5 : 19}</span>
            <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.92 }}>
              episódios
            </span>
          </div>
          <div className="lbl">
            {tab === 'semana' ? '80% concluídos ✓' : '74% concluídos ✓'}
          </div>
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
    </div>
  )
}
