import { Link } from 'react-router-dom'

interface Props {
  model: string
  year: number
  onReset?: () => void
}

export default function AppHeader({ model, year, onReset }: Props) {
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      height: '72px',
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      boxShadow: 'var(--shadow-xs)',
    }}>
      {/* Left: logo + model */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Mazda wordmark SVG */}
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="17" fill="var(--ink)" />
            <text x="18" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="white" fontFamily="Inter,sans-serif" letterSpacing="0.5">M</text>
          </svg>
          <span style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '.12em',
            textTransform: 'uppercase',
            color: 'var(--ink-3)',
          }}>
            MAZDA
          </span>
        </Link>
        <div style={{ width: '1px', height: '28px', background: 'var(--border-strong)' }} />
        <div>
          <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            {model} <span style={{ color: 'var(--ink-3)', fontWeight: 400 }}>{year}</span>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--ink-4)', marginTop: '1px' }}>
            Konfigurator wyposażenia
          </div>
        </div>
      </div>

      {/* Right: action icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {[
          { label: 'Udostępnij', icon: <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/> },
          { label: 'Drukuj', icon: <><rect x="6" y="9" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="2"/><path d="M6 9V5h12v4M9 17v4h6v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></> },
        ].map(({ label, icon }) => (
          <button
            key={label}
            title={label}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              boxShadow: 'var(--shadow-xs)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--ink-3)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">{icon}</svg>
          </button>
        ))}
        {onReset && (
          <button
            onClick={onReset}
            title="Resetuj konfigurację"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              boxShadow: 'var(--shadow-xs)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--ink-3)',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M1 4v6h6M23 20v-6h-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
      </div>
    </header>
  )
}
