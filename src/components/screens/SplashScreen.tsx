'use client'

import { useEffect } from 'react'
import type { ScreenProps } from '@/lib/types'

export function SplashScreen({ nav, tweaks }: ScreenProps) {
  useEffect(() => {
    const t = setTimeout(() => nav.go('home'), 2400)
    return () => clearTimeout(t)
  }, [nav])

  return (
    <div
      className={`screen splash${tweaks.minimalist ? ' minimalist' : ''}`}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 24px',
        }}
      >
        <div style={{ fontSize: 96, lineHeight: 1, animation: 'bounceIn 0.8s' }}>
          💜
        </div>
        <div
          style={{
            marginTop: 16,
            fontSize: 32,
            fontWeight: 900,
            color: '#fff',
            letterSpacing: '-0.01em',
            textShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          Calmaria
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 16,
            color: 'rgba(255,255,255,0.92)',
            fontWeight: 600,
          }}
        >
          Seu companheiro de calma
        </div>
      </div>
      <div className="splash-progress">
        <span />
      </div>
    </div>
  )
}
