import type { Color } from '../../types/model'

interface Props {
  color: Color
  selected: boolean
  onClick: () => void
}

export default function ColorSwatch({ color, selected, onClick }: Props) {
  const bg = color.gradient ?? color.hex

  return (
    <div
      onClick={onClick}
      title={`${color.name}${color.price ? ` (+${color.price.toLocaleString('pl-PL')} zł)` : ' (bez dopłaty)'}`}
      style={{
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        border: `2px solid ${selected ? 'var(--accent)' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'all .18s',
        transform: selected ? 'scale(1.12)' : 'scale(1)',
        boxShadow: selected ? '0 0 0 3px var(--accent-bg)' : 'none',
        flexShrink: 0,
        position: 'relative',
      }}
    >
      <div style={{
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        background: bg,
        border: color.borderHex ? `1px solid ${color.borderHex}` : undefined,
        position: 'relative',
        overflow: 'hidden',
      }}>
        {color.metallic && color.shine && (
          <div style={{
            position: 'absolute',
            top: '-30%',
            left: '-20%',
            width: '70%',
            height: '70%',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${color.shine} 0%, transparent 70%)`,
            pointerEvents: 'none',
          }} />
        )}
      </div>
    </div>
  )
}
