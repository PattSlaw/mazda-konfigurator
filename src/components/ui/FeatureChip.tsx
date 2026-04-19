import type { ChipState } from '../../types/model'

interface Props {
  label: string
  ver: string
  state: ChipState
  onClick: () => void
}

const stateStyles: Record<ChipState, React.CSSProperties> = {
  unselected: {
    border: '1.5px solid var(--border-strong)',
    background: 'var(--surface-2)',
    color: 'var(--text-2)',
    cursor: 'pointer',
  },
  selected: {
    border: '1.5px solid var(--accent)',
    background: 'var(--accent)',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
  },
  native: {
    border: '1.5px solid var(--native-green)',
    background: 'var(--native-green-bg)',
    color: 'var(--native-green)',
    cursor: 'pointer',
  },
  included: {
    border: '1.5px solid var(--pkg-purple)',
    background: 'var(--pkg-purple)',
    color: '#fff',
    cursor: 'pointer',
  },
  disabled: {
    border: '1.5px solid var(--border-strong)',
    background: 'var(--surface-2)',
    color: 'var(--text-2)',
    opacity: 0.25,
    cursor: 'not-allowed',
    pointerEvents: 'none',
  },
}

const dotStyles: Record<ChipState, React.CSSProperties> = {
  unselected: { border: '1.5px solid currentColor' },
  selected:   { background: '#fff', border: '1.5px solid rgba(255,255,255,.6)' },
  native:     { background: 'var(--native-green)', border: '1.5px solid var(--native-green)' },
  included:   { background: '#fff', border: '1.5px solid rgba(255,255,255,.6)' },
  disabled:   { border: '1.5px solid currentColor' },
}

const stateSuffix: Partial<Record<ChipState, string>> = {
  native:   '✓ w wersji',
  included: 'pkt',
}

export default function FeatureChip({ label, ver, state, onClick }: Props) {
  const verStyle: React.CSSProperties = state === 'selected'
    ? { background: 'rgba(255,255,255,.2)', color: 'rgba(255,255,255,.8)' }
    : state === 'included'
    ? { background: 'rgba(255,255,255,.2)', color: 'rgba(255,255,255,.85)' }
    : state === 'native'
    ? { background: 'rgba(26,122,94,.12)', color: 'var(--native-green)' }
    : { background: 'rgba(128,128,128,.1)', color: 'var(--text-3)' }

  return (
    <div
      onClick={state === 'disabled' ? undefined : onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '7px 12px',
        borderRadius: '999px',
        fontSize: '12px',
        userSelect: 'none',
        transition: 'all .15s',
        ...stateStyles[state],
      }}
    >
      <span style={{
        width: '7px',
        height: '7px',
        borderRadius: '50%',
        flexShrink: 0,
        transition: 'all .15s',
        ...dotStyles[state],
      }} />
      {label}
      <span style={{
        fontSize: '10px',
        padding: '1px 5px',
        borderRadius: '4px',
        marginLeft: '1px',
        ...verStyle,
      }}>
        {ver}
      </span>
      {stateSuffix[state] && (
        <span style={{ fontSize: '10px', fontWeight: 600, marginLeft: '2px' }}>
          {stateSuffix[state]}
        </span>
      )}
    </div>
  )
}
