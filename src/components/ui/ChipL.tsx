interface Props {
  title: string
  subtitle?: string
  price?: string
  priceLabel?: string
  selected: boolean
  disabled?: boolean
  thumbnail?: React.ReactNode
  badge?: string
  onClick: () => void
}

export default function ChipL({ title, subtitle, price, priceLabel, selected, disabled, thumbnail, badge, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        padding: '18px 20px',
        borderRadius: 'var(--r-lg)',
        border: `${selected ? '1.5px' : '1px'} solid ${selected ? 'var(--accent)' : 'var(--border)'}`,
        background: 'var(--surface)',
        boxShadow: selected ? '0 0 0 3px var(--accent-soft)' : 'var(--shadow-xs)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all .15s',
        textAlign: 'left',
        position: 'relative',
        fontFamily: 'inherit',
        width: '100%',
      }}
      onMouseEnter={e => {
        if (!disabled && !selected) {
          (e.currentTarget as HTMLButtonElement).style.boxShadow = 'var(--shadow-sm)'
          ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)'
        }
      }}
      onMouseLeave={e => {
        if (!disabled && !selected) {
          (e.currentTarget as HTMLButtonElement).style.boxShadow = 'var(--shadow-xs)'
          ;(e.currentTarget as HTMLButtonElement).style.transform = 'translateY(0)'
        }
      }}
    >
      {selected && (
        <span style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          background: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path d="M2 5.5L4.5 8L9 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      )}

      {thumbnail && (
        <div style={{ width: '100%', height: '80px', borderRadius: '10px', overflow: 'hidden', background: 'var(--surface-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {thumbnail}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em', lineHeight: 1.2, paddingRight: selected ? '24px' : 0 }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: '12px', color: 'var(--ink-3)', fontWeight: 400 }}>
            {subtitle}
          </div>
        )}
        {badge && (
          <div style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 500, background: 'var(--accent-soft)', borderRadius: 'var(--r-sm)', padding: '2px 8px', display: 'inline-block', marginTop: '2px' }}>
            {badge}
          </div>
        )}
      </div>

      {price && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 'auto' }}>
          {priceLabel && (
            <span style={{ fontSize: '11px', color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em', fontFamily: "'JetBrains Mono', monospace" }}>
              {priceLabel}
            </span>
          )}
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink-2)', fontFamily: "'JetBrains Mono', monospace", marginLeft: 'auto' }}>
            {price}
          </span>
        </div>
      )}
    </button>
  )
}
