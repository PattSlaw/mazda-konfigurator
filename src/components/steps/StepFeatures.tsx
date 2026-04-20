import type { ModelData, ChipState } from '../../types/model'
import ChipM from '../ui/ChipM'

interface Props {
  data: ModelData
  chipState: (fid: string) => ChipState
  isFeatureReachable: (fid: string) => boolean
  onToggle: (fid: string) => void
}

const STATE_TAGS: Partial<Record<ChipState, string>> = {
  native: 'w standardzie',
  included: 'przez pakiet',
}

export default function StepFeatures({ data, chipState, isFeatureReachable, onToggle }: Props) {
  const featMap = Object.fromEntries(data.features.map(f => [f.id, f]))

  return (
    <div>
      {/* Legend */}
      <div style={{
        display: 'flex',
        gap: '16px',
        flexWrap: 'wrap',
        marginBottom: '16px',
        padding: '10px 14px',
        background: 'var(--surface-muted)',
        borderRadius: 'var(--r-md)',
      }}>
        {[
          { color: 'var(--accent)', label: 'Twój wybór' },
          { color: 'var(--native-green)', label: 'W wersji standardowo' },
          { color: 'var(--pkg-purple)', label: 'Dostępne przez pakiet' },
        ].map(({ color, label }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--ink-3)' }}>
            <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', background: color, flexShrink: 0 }} />
            {label}
          </div>
        ))}
      </div>

      {data.featureGroups.map(group => {
        const visible = group.featureIds.filter(fid => featMap[fid] && isFeatureReachable(fid))
        if (!visible.length) return null

        return (
          <div key={group.label} style={{ marginBottom: '20px' }}>
            <div style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: 'var(--ink-4)',
              marginBottom: '10px',
              fontFamily: "'JetBrains Mono', monospace",
            }}>
              {group.label}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {visible.map(fid => {
                const f = featMap[fid]
                if (!f) return null
                const state = chipState(fid)
                const isSelected = state === 'selected'
                const isNative = state === 'native'
                const isIncluded = state === 'included'
                const isDisabled = state === 'disabled' || (!isSelected && !isNative && !isIncluded && !isFeatureReachable(fid))

                return (
                  <ChipM
                    key={fid}
                    label={f.label}
                    selected={isSelected || isNative || isIncluded}
                    disabled={isDisabled}
                    tag={STATE_TAGS[state]}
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
