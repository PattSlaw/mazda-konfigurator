interface Props {
  children: React.ReactNode
  variant?: 'success' | 'accent' | 'muted'
}

const styles: Record<NonNullable<Props['variant']>, React.CSSProperties> = {
  success: { background: 'rgba(31,138,76,0.1)', color: 'var(--success)' },
  accent:  { background: 'var(--accent-soft)', color: 'var(--accent)' },
  muted:   { background: 'var(--surface-muted)', color: 'var(--ink-3)' },
}

export default function ChipS({ children, variant = 'muted' }: Props) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      padding: '4px 10px',
      borderRadius: 'var(--r-pill)',
      fontSize: '11px',
      fontWeight: 500,
      lineHeight: 1.4,
      ...styles[variant],
    }}>
      {children}
    </span>
  )
}
