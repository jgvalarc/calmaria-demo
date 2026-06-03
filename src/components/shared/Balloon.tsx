import type { BalloonKind } from '@/lib/types'

type BreathPhase = 'prep' | 'inspira' | 'segura' | 'solta' | 'done'

interface BalloonProps {
  kind?: BalloonKind
  phase: BreathPhase
  extraStyle?: React.CSSProperties
  number?: number | null
}

export function Balloon({
  kind = 'balloon',
  phase,
  extraStyle = {},
  number = null,
}: BalloonProps) {
  return (
    <div
      className={`balloon ${kind} phase-${phase}`}
      style={extraStyle}
    >
      {number != null && <span className="countdown">{number}</span>}
    </div>
  )
}
