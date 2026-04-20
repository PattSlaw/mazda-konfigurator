interface Props {
  label: string
  selected: boolean
  disabled?: boolean
  tag?: string
  onClick: () => void
}

export default function ChipM({ label, selected, disabled, tag, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 14px',
        borderRadius: 'var(--r-pill)',
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--border-strong)'}`,
        background: selected ? 'var(--accent-soft)' : 'var(--surface)',
        color: selected ? 'var(--accent)' : 'var(--ink-2)',
        fontSize: '13px',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        transition: 'all .15s',
        fontFamily: 'inherit',
      }}
    >
      {/* checkbox dot */}
      <span style={{
        width: '14px',
        height: '14px',
        borderRadius: '50%',
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--border-strong)'}`,
        background: selected ? 'var(--accent)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        transition: 'all .15s',
      }}>
        {selected && (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
            <path d="M1.5 4L3.5 6L6.5 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
      {label}
      {tag && (
        <span style={{ fontSize: '10px', color: 'var(--ink-4)', fontFamily: "'JetBrains Mono', monospace" }}>
          {tag}
        </span>
      )}
    </button>
  )
}
