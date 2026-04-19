import type { Engine } from '../../types/model'

interface Props {
  engine: Engine
  selected: boolean
  onClick: () => void
}

export default function EngineCard({ engine, selected, onClick }: Props) {
  const tagStyle = engine.type === 'phev'
    ? { background: 'var(--accent-bg)', color: 'var(--accent-dark)' }
    : { background: 'var(--blue-bg)', color: 'var(--blue-dark)' }

  return (
    <div
      onClick={onClick}
      style={{
        padding: '12px 14px',
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--border-strong)'}`,
        borderRadius: '7px',
        cursor: 'pointer',
        background: selected ? 'var(--accent-bg)' : 'var(--surface-2)',
        transition: 'all .15s',
      }}
    >
      <div style={{
        fontFamily: "'Montserrat', sans-serif",
        fontSize: '15px',
        fontWeight: 700,
        color: selected ? 'var(--accent-dark)' : 'var(--text)',
        letterSpacing: '-.02em',
      }}>
        {engine.label}
      </div>
      <div style={{ fontSize: '11px', color: 'var(--text-2)', marginTop: '2px' }}>
        {engine.name}
      </div>
      <div style={{
        display: 'inline-block',
        fontSize: '9px',
        fontWeight: 700,
        letterSpacing: '.05em',
        textTransform: 'uppercase',
        padding: '2px 6px',
        borderRadius: '4px',
        marginTop: '6px',
        ...tagStyle,
      }}>
        {engine.tag}
      </div>
    </div>
  )
}
