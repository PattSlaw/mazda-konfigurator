import type { Upholstery } from '../../types/model'

interface Props {
  upholstery: Upholstery
  selected: boolean
  disabled: boolean
  onClick: () => void
}

export default function UpholsteryCard({ upholstery, selected, disabled, onClick }: Props) {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      style={{
        padding: '11px 14px',
        border: `1.5px solid ${selected ? 'var(--accent)' : 'var(--border-strong)'}`,
        borderRadius: '7px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        background: selected ? 'var(--accent-bg)' : 'var(--surface-2)',
        opacity: disabled ? 0.3 : 1,
        transition: 'all .15s',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        pointerEvents: disabled ? 'none' : 'auto',
      }}
    >
      <div style={{
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        background: upholstery.swatchHex,
        border: `1.5px solid ${upholstery.swatchBorderHex ?? 'var(--border-md)'}`,
        flexShrink: 0,
      }} />
      <div>
        <div style={{
          fontSize: '12px',
          fontWeight: 500,
          color: selected ? 'var(--accent-dark)' : 'var(--text)',
        }}>
          {upholstery.label}
        </div>
        <div style={{ fontSize: '10px', color: 'var(--text-2)' }}>
          {upholstery.note}
        </div>
      </div>
    </div>
  )
}
