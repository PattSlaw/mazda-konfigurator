import type { Engine } from '../../types/model'
import EngineCard from '../ui/EngineCard'

interface Props {
  engines: Engine[]
  selected: string | null
  onSelect: (id: string) => void
}

export default function StepEngine({ engines, selected, onSelect }: Props) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
      {engines.map(engine => (
        <EngineCard
          key={engine.id}
          engine={engine}
          selected={selected === engine.id}
          onClick={() => onSelect(engine.id)}
        />
      ))}
    </div>
  )
}
