import { useState } from 'react'
import type { Color } from '../../types/model'
import ColorSphere from '../ui/ColorSphere'
import TabsBar from '../ui/TabsBar'
import { formatPrice } from '../../lib/fmt'

interface Props {
  colors: Color[]
  selected: string
  onSelect: (id: string) => void
}

type Filter = 'all' | 'solid' | 'metallic' | 'pearl'

function categorize(c: Color): Filter {
  if (c.name.toLowerCase().includes('perła') || c.name.toLowerCase().includes('pearl')) return 'pearl'
  if (c.metallic) return 'metallic'
  return 'solid'
}

export default function StepColor({ colors, selected, onSelect }: Props) {
  const [filter, setFilter] = useState<Filter>('all')
  const selColor = colors.find(c => c.id === selected) ?? colors[0]

  const tabs = [
    { id: 'all', label: 'Wszystkie', count: colors.length },
    { id: 'solid', label: 'Uni', count: colors.filter(c => categorize(c) === 'solid').length },
    { id: 'metallic', label: 'Metalik', count: colors.filter(c => categorize(c) === 'metallic').length },
    { id: 'pearl', label: 'Perła', count: colors.filter(c => categorize(c) === 'pearl').length },
  ].filter(t => t.count > 0)

  const visible = filter === 'all' ? colors : colors.filter(c => categorize(c) === filter)

  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '16px' }}>
        Wybierz kolor lakieru. Kolory metaliczne i perłowe wiążą się z dopłatą.
      </p>

      {/* Filter tabs */}
      <div style={{ marginBottom: '20px' }}>
        <TabsBar tabs={tabs} active={filter} onChange={id => setFilter(id as Filter)} pill />
      </div>

      {/* Spheres grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '20px' }}>
        {visible.map(c => (
          <ColorSphere
            key={c.id}
            colorId={c.id}
            hex={c.hex}
            name={c.name}
            selected={selected === c.id}
            onClick={() => onSelect(c.id)}
          />
        ))}
      </div>

      {/* Selected color info */}
      {selColor && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          background: 'var(--surface-muted)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--r-md)',
        }}>
          <ColorSphere
            colorId={selColor.id}
            hex={selColor.hex}
            name={selColor.name}
            selected={false}
            onClick={() => {}}
            size={40}
          />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)' }}>{selColor.name}</div>
            <div style={{ fontSize: '12px', color: 'var(--ink-3)', marginTop: '2px' }}>
              {selColor.metallic ? 'Metalik' : 'Uni'}
              {selColor.name.toLowerCase().includes('perła') ? ' · Perła' : ''}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              fontSize: '16px',
              fontWeight: 600,
              color: selColor.price ? 'var(--ink)' : 'var(--success)',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {selColor.price ? `+${formatPrice(selColor.price)} zł` : 'bez dopłaty'}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--ink-4)', marginTop: '1px' }}>dopłata do lakieru</div>
          </div>
        </div>
      )}
    </div>
  )
}
