import type { Engine } from '../../types/model'
import ChipL from '../ui/ChipL'

interface Props {
  engines: Engine[]
  selected: string | null
  onSelect: (id: string) => void
}

const ENGINE_TYPE_LABEL: Record<string, string> = {
  diesel: 'Diesel',
  phev: 'Plug-in Hybrid',
  mhev: 'Mild Hybrid',
  bev: 'Elektryczny',
}

const ENGINE_TYPE_COLOR: Record<string, string> = {
  diesel: '#4a525e',
  phev: '#1f8a4c',
  mhev: '#2f6bff',
  bev: '#0f9',
}

function EngineIcon({ type }: { type: string }) {
  const colors: Record<string, string> = ENGINE_TYPE_COLOR
  return (
    <div style={{
      width: '100%',
      height: '80px',
      background: `linear-gradient(135deg, ${colors[type] ?? '#888'}22 0%, ${colors[type] ?? '#888'}44 100%)`,
      borderRadius: '10px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '6px',
    }}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={colors[type] ?? '#888'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="10" rx="2"/>
        <path d="M7 7V5a1 1 0 011-1h8a1 1 0 011 1v2M2 11h2m18 0h-2M12 7v10"/>
      </svg>
      <span style={{ fontSize: '10px', fontWeight: 600, color: colors[type] ?? '#888', textTransform: 'uppercase', letterSpacing: '.04em' }}>
        {ENGINE_TYPE_LABEL[type] ?? type}
      </span>
    </div>
  )
}

export default function StepEngine({ engines, selected, onSelect }: Props) {
  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '16px' }}>
        Wybierz jednostkę napędową. Silnik determinuje dostępne wersje wyposażenia.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {engines.map(engine => (
          <ChipL
            key={engine.id}
            title={engine.name}
            subtitle={engine.label}
            badge={ENGINE_TYPE_LABEL[engine.type]}
            selected={selected === engine.id}
            thumbnail={<EngineIcon type={engine.type} />}
            onClick={() => onSelect(engine.id)}
          />
        ))}
      </div>
    </div>
  )
}
