interface Tab {
  id: string
  label: string
  count?: number
  done?: boolean
}

interface Props {
  tabs: Tab[]
  active: string
  onChange: (id: string) => void
  pill?: boolean
}

export default function TabsBar({ tabs, active, onChange, pill }: Props) {
  const containerStyle: React.CSSProperties = pill ? {
    display: 'inline-flex',
    background: 'var(--surface-muted)',
    borderRadius: 'var(--r-pill)',
    padding: '4px',
    gap: '2px',
  } : {
    display: 'flex',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--r-md)',
    padding: '4px',
    gap: '2px',
    overflowX: 'auto',
    boxShadow: 'var(--shadow-xs)',
  }

  return (
    <div style={containerStyle}>
      {tabs.map(tab => {
        const isOn = tab.id === active
        const btnStyle: React.CSSProperties = pill ? {
          padding: '7px 16px',
          borderRadius: 'var(--r-pill)',
          border: 'none',
          background: isOn ? 'var(--surface)' : 'transparent',
          boxShadow: isOn ? 'var(--shadow-xs)' : 'none',
          color: isOn ? 'var(--ink)' : 'var(--ink-3)',
          fontSize: '13px',
          fontWeight: isOn ? 600 : 500,
          cursor: 'pointer',
          transition: 'all .15s',
          whiteSpace: 'nowrap',
          fontFamily: 'inherit',
        } : {
          flex: '1 1 auto',
          padding: '10px 14px',
          borderRadius: '8px',
          border: 'none',
          background: isOn ? 'var(--ink)' : 'transparent',
          color: isOn ? '#fff' : 'var(--ink-3)',
          fontSize: '13px',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all .15s',
          whiteSpace: 'nowrap',
          fontFamily: 'inherit',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          justifyContent: 'center',
          boxShadow: isOn ? 'var(--shadow-sm)' : 'none',
        }

        return (
          <button key={tab.id} style={btnStyle} onClick={() => onChange(tab.id)}>
            {tab.label}
            {tab.count !== undefined && (
              <span style={{
                fontSize: '10px',
                fontFamily: "'JetBrains Mono', monospace",
                color: tab.done ? 'var(--success)' : isOn ? (pill ? 'var(--ink-3)' : 'rgba(255,255,255,0.6)') : 'var(--ink-4)',
              }}>
                {tab.count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
