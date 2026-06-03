'use client'

interface CaregiverAppBarProps {
  title: string
  onBack?: () => void
  onCancel?: () => void
}

export function CaregiverAppBar({
  title,
  onBack,
  onCancel,
}: CaregiverAppBarProps) {
  return (
    <div className="caregiver-appbar">
      <button
        className="btn-icon-circle"
        onClick={onBack}
        aria-label="Voltar"
        style={{ width: 44, height: 44, fontSize: 18 }}
      >
        ←
      </button>
      <div
        style={{
          flex: 1,
          fontWeight: 900,
          color: 'var(--text-main)',
          fontSize: 18,
        }}
      >
        {title}
      </div>
      {onCancel && (
        <button
          onClick={onCancel}
          style={{
            background: 'transparent',
            border: 0,
            color: 'var(--text-soft)',
            fontWeight: 800,
            fontSize: 14,
            cursor: 'pointer',
          }}
        >
          Cancelar
        </button>
      )}
    </div>
  )
}
