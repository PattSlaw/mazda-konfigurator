interface Props {
  number: number
  label: React.ReactNode
  state: 'pending' | 'active' | 'done'
  children: React.ReactNode
}

export default function StepContainer({ number, label, state, children }: Props) {
  const numStyle: React.CSSProperties = {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    fontSize: '11px',
    fontWeight: 700,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    ...(state === 'active' ? { background: 'var(--accent)', color: '#fff' } :
        state === 'done'   ? { background: 'var(--accent-bg)', color: 'var(--accent-dark)' } :
                             { background: 'var(--border-md)', color: 'var(--text-2)' }),
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '12px',
    fontWeight: 600,
    letterSpacing: '.06em',
    textTransform: 'uppercase',
    color: state === 'active' ? 'var(--text)' : 'var(--text-2)',
  }

  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={numStyle}>{number}</div>
        <div style={labelStyle}>{label}</div>
      </div>
      <div style={{ paddingLeft: '34px' }}>
        {children}
      </div>
    </div>
  )
}
