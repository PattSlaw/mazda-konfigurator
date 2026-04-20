import type { Upholstery } from '../../types/model'
import ChipL from '../ui/ChipL'

interface Props {
  upholsteries: Upholstery[]
  selected: string | null
  uphDisabled: (uid: string) => boolean
  onSelect: (id: string | null) => void
}

function SwatchThumbnail({ hex, borderHex }: { hex: string; borderHex?: string }) {
  return (
    <div style={{
      width: '100%',
      height: '80px',
      borderRadius: '10px',
      background: hex,
      border: `1px solid ${borderHex ?? 'var(--border)'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${hex}ee, ${hex} 60%, ${hex}88 100%)`,
        border: `1px solid ${borderHex ?? 'var(--border-strong)'}`,
      }} />
    </div>
  )
}

export default function StepUpholstery({ upholsteries, selected, uphDisabled, onSelect }: Props) {
  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '16px' }}>
        Wybierz rodzaj tapicerki wnętrza. Niektóre opcje wymagają konkretnej wersji wyposażenia.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '12px' }}>
        {upholsteries.map(u => (
          <ChipL
            key={u.id}
            title={u.label}
            subtitle={u.note}
            selected={selected === u.id}
            disabled={uphDisabled(u.id)}
            thumbnail={<SwatchThumbnail hex={u.swatchHex} borderHex={u.swatchBorderHex} />}
            badge={u.pkgNeeded ? 'Wymaga pakietu' : undefined}
            onClick={() => onSelect(selected === u.id ? null : u.id)}
          />
        ))}
      </div>

      <button
        onClick={() => onSelect(null)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 16px',
          border: `1.5px dashed ${selected === null ? 'var(--accent)' : 'var(--border-strong)'}`,
          borderRadius: 'var(--r-sm)',
          fontSize: '13px',
          cursor: 'pointer',
          color: selected === null ? 'var(--accent)' : 'var(--ink-3)',
          background: selected === null ? 'var(--accent-soft)' : 'transparent',
          fontFamily: 'inherit',
          transition: 'all .15s',
        }}
      >
        ↷ Pomiń — pokaż wszystkie wersje
      </button>
    </div>
  )
}
