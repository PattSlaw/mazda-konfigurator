import type { Color } from '../../types/model'
import ColorSwatch from '../ui/ColorSwatch'
import { formatPrice } from '../../lib/fmt'

interface Props {
  colors: Color[]
  selected: string
  onSelect: (id: string) => void
}

export default function StepColor({ colors, selected, onSelect }: Props) {
  const selColor = colors.find(c => c.id === selected) ?? colors[0]
  const bg = selColor?.gradient ?? selColor?.hex ?? '#ccc'

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
        {colors.map(c => (
          <ColorSwatch
            key={c.id}
            color={c}
            selected={selected === c.id}
            onClick={() => onSelect(c.id)}
          />
        ))}
      </div>
      {selColor && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          padding: '9px 12px',
          background: 'var(--surface-2)',
          border: '1px solid var(--border-md)',
          borderRadius: '7px',
          fontSize: '12px',
          color: 'var(--text-2)',
        }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            border: `1px solid ${selColor.borderHex ?? 'var(--border-md)'}`,
            flexShrink: 0,
            background: bg,
            position: 'relative',
            overflow: 'hidden',
          }}>
            {selColor.metallic && selColor.shine && (
              <div style={{
                position: 'absolute',
                top: '-30%',
                left: '-20%',
                width: '70%',
                height: '70%',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${selColor.shine} 0%, transparent 70%)`,
                pointerEvents: 'none',
              }} />
            )}
          </div>
          <div>
            <strong>{selColor.name}</strong>
            {' '}·{' '}
            <span>{selColor.price ? `+${formatPrice(selColor.price)} zł` : 'bez dopłaty'}</span>
          </div>
        </div>
      )}
    </div>
  )
}
