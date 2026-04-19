import type { ConfigOption, ModelData } from '../../types/model'
import RecCard from './RecCard'
import UpsellCard from './UpsellCard'
import EmptyState from '../ui/EmptyState'

interface Props {
  best: ConfigOption | null
  upsell: ConfigOption | null
  data: ModelData
  selEngine: string | null
  selColor: string
  onReset: () => void
}

export default function RecommendationPanel({ best, upsell, data, selEngine, selColor, onReset }: Props) {
  const color = data.colors.find(c => c.id === selColor)

  return (
    <div>
      <div style={{
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '.08em',
        textTransform: 'uppercase',
        color: 'var(--text-3)',
        marginBottom: '12px',
      }}>
        Rekomendacja
      </div>

      {!selEngine || !best ? (
        <EmptyState message="Wybierz silnik, następnie zaznacz interesujące cechy — tapicerka jest opcjonalna." />
      ) : (
        <>
          <RecCard
            option={best}
            data={data}
            colorName={color?.name ?? ''}
            colorPrice={color?.price ?? 0}
          />
          {upsell && (
            <UpsellCard
              upsell={upsell}
              best={best}
              data={data}
              colorName={color?.name ?? ''}
              colorPrice={color?.price ?? 0}
            />
          )}
        </>
      )}

      <button
        onClick={onReset}
        style={{
          width: '100%',
          marginTop: '14px',
          padding: '9px',
          border: '1.5px solid var(--border-md)',
          borderRadius: '7px',
          background: 'none',
          fontSize: '12px',
          color: 'var(--text-2)',
          cursor: 'pointer',
          transition: 'all .15s',
          fontFamily: 'inherit',
        }}
        onMouseEnter={e => { (e.target as HTMLButtonElement).style.borderColor = '#E24B4A'; (e.target as HTMLButtonElement).style.color = '#E24B4A' }}
        onMouseLeave={e => { (e.target as HTMLButtonElement).style.borderColor = 'var(--border-md)'; (e.target as HTMLButtonElement).style.color = 'var(--text-2)' }}
      >
        ↺ Zacznij od nowa
      </button>
    </div>
  )
}
