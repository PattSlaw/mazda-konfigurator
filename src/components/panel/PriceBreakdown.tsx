import { formatPrice } from '../../lib/fmt'

interface PriceRow {
  label: string
  value: string
}

interface Props {
  rows: PriceRow[]
  total: number
  accent?: boolean
}

export default function PriceBreakdown({ rows, total, accent = false }: Props) {
  return (
    <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid rgba(0,0,0,.08)' }}>
      {rows.map((row, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '5px 0',
            fontSize: '13px',
            color: 'var(--text-2)',
            borderBottom: i < rows.length - 1 ? '1px solid var(--border)' : 'none',
          }}
        >
          <span style={{ flex: 1 }}>{row.label}</span>
          <span style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '12px',
            color: 'var(--text)',
            whiteSpace: 'nowrap',
            marginLeft: '12px',
            letterSpacing: '-.02em',
          }}>
            {row.value}
          </span>
        </div>
      ))}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: '10px',
        padding: '10px 12px',
        background: accent ? 'var(--accent)' : 'var(--text)',
        borderRadius: '7px',
      }}>
        <span style={{
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '.05em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,.55)',
        }}>
          Cena końcowa
        </span>
        <span style={{
          fontFamily: "'Montserrat', sans-serif",
          fontSize: '18px',
          fontWeight: 700,
          color: '#fff',
          letterSpacing: '-.03em',
        }}>
          {formatPrice(total)} zł
        </span>
      </div>
    </div>
  )
}
