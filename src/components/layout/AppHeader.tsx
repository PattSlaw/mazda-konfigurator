import { Link } from 'react-router-dom'

interface Props {
  model: string
  year: number
}

export default function AppHeader({ model, year }: Props) {
  return (
    <div style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '14px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '.14em',
          textTransform: 'uppercase',
          color: 'var(--text-2)',
        }}>
          Mazda · <span style={{ color: 'var(--text)' }}>{model} {year}</span>
        </div>
      </Link>
      <div style={{ width: '1px', height: '28px', background: 'var(--border-md)' }} />
      <div>
        <div style={{ fontSize: '14px', fontWeight: 600 }}>Konfigurator wersji wyposażenia</div>
        <div style={{ fontSize: '11px', color: 'var(--text-2)', marginTop: '1px' }}>
          Wybierz krok po kroku — otrzymasz rekomendację wersji i upsell
        </div>
      </div>
    </div>
  )
}
