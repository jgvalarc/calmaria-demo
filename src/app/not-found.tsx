export default function NotFound() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        fontFamily: 'Nunito, system-ui, sans-serif',
        background: '#f0eeff',
        color: '#1f2937',
        gap: 16,
        padding: 24,
        textAlign: 'center',
      }}
    >
      <div style={{ fontSize: 64 }}>😕</div>
      <div style={{ fontSize: 28, fontWeight: 900, color: '#7c3aed' }}>
        Página não encontrada
      </div>
      <a
        href="/"
        style={{
          background: 'linear-gradient(135deg, #2dd4bf, #14b8a6)',
          color: '#fff',
          padding: '14px 32px',
          borderRadius: 20,
          fontWeight: 800,
          fontSize: 16,
          textDecoration: 'none',
        }}
      >
        Voltar ao início
      </a>
    </div>
  )
}
