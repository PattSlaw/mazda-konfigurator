import type { ModelData, ChipState } from '../../types/model'
import FeatureChip from '../ui/FeatureChip'

interface Props {
  data: ModelData
  chipState: (fid: string) => ChipState
  isFeatureReachable: (fid: string) => boolean
  onToggle: (fid: string) => void
}

export default function StepFeatures({ data, chipState, isFeatureReachable, onToggle }: Props) {
  const featMap = Object.fromEntries(data.features.map(f => [f.id, f]))

  return (
    <div>
      {/* Legend */}
      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '14px',
        padding: '10px 12px',
        background: 'var(--surface-2)',
        borderRadius: '7px',
        border: '1px solid var(--border)',
      }}>
        {[
          { color: 'var(--accent)', label: 'Twój wybór' },
          { color: 'var(--native-green)', label: 'W wersji standardowo' },
          { color: 'var(--pkg-purple)', label: 'Dostępne przez pakiet' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-2)' }}>
            <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: color }} />
            {label}
          </div>
        ))}
      </div>

      {data.featureGroups.map(group => {
        const visibleFeats = group.featureIds.filter(fid => {
          const f = featMap[fid]
          return f && isFeatureReachable(fid)
        })
        if (visibleFeats.length === 0) return null

        return (
          <div key={group.label}>
            <div style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--text-3)',
              margin: '14px 0 7px',
            }}>
              {group.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {visibleFeats.map(fid => {
                const f = featMap[fid]
                if (!f) return null
                return (
                  <FeatureChip
                    key={fid}
                    label={f.label}
                    ver={f.ver}
                    state={chipState(fid)}
                    onClick={() => onToggle(fid)}
                  />
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
