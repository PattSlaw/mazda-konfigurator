import type { Upholstery } from '../../types/model'
import UpholsteryCard from '../ui/UpholsteryCard'

interface Props {
  upholsteries: Upholstery[]
  selected: string | null
  uphDisabled: (uid: string) => boolean
  onSelect: (id: string | null) => void
}

export default function StepUpholstery({ upholsteries, selected, uphDisabled, onSelect }: Props) {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
        {upholsteries.map(u => (
          <UpholsteryCard
            key={u.id}
            upholstery={u}
            selected={selected === u.id}
            disabled={uphDisabled(u.id)}
            onClick={() => onSelect(selected === u.id ? null : u.id)}
          />
        ))}
      </div>
      <div style={{ marginTop: '8px' }}>
        <div
          onClick={() => onSelect(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 12px',
            border: '1.5px dashed var(--border-strong)',
            borderRadius: '7px',
            fontSize: '12px',
            cursor: 'pointer',
            color: selected === null ? 'var(--accent)' : 'var(--text-3)',
            borderColor: selected === null ? 'var(--accent)' : 'var(--border-strong)',
            transition: 'all .15s',
          }}
        >
          <span style={{ fontSize: '14px' }}>↷</span> Pomiń — pokaż wszystkie wersje
        </div>
      </div>
    </div>
  )
}
