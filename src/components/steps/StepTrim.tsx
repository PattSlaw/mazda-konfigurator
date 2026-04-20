import type { ModelData, ConfigOption } from '../../types/model'
import ChipL from '../ui/ChipL'
import { formatPrice } from '../../lib/fmt'

interface Props {
  data: ModelData
  selEngine: string | null
  best: ConfigOption | null
  options: ConfigOption[]
}

export default function StepTrim({ data, selEngine, best, options }: Props) {
  if (!selEngine) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--ink-4)', fontSize: '14px', fontStyle: 'italic' }}>
        Najpierw wybierz silnik (Krok 1)
      </div>
    )
  }

  const uniqueVersions = data.versions.filter(vid => {
    const price = data.prices[selEngine]?.[vid]
    return price !== null && price !== undefined
  })

  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '16px' }}>
        Wybierz wersję wyposażenia. Niższe wersje mogą nie mieć niektórych funkcji.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        {uniqueVersions.map(vid => {
          const basePrice = data.prices[selEngine]?.[vid] ?? 0
          const isBest = best?.vid === vid
          const nativeCount = (data.native[vid] ?? []).length

          return (
            <ChipL
              key={vid}
              title={data.versionNames[vid] ?? vid}
              subtitle={`${nativeCount} funkcji standardowo`}
              price={`${formatPrice(basePrice)} zł`}
              priceLabel="od"
              badge={isBest ? 'Rekomendowana' : undefined}
              selected={isBest}
              onClick={() => {/* version selection is implicit via best */}}
            />
          )
        })}
      </div>
      {options.length > 0 && (
        <div style={{
          marginTop: '16px',
          padding: '12px 16px',
          background: 'var(--accent-soft)',
          border: '1px solid rgba(47,107,255,0.15)',
          borderRadius: 'var(--r-md)',
          fontSize: '12px',
          color: 'var(--ink-2)',
        }}>
          <strong>Rekomendowana wersja:</strong> {data.versionNames[best?.vid ?? ''] ?? '—'} —
          najlepsza cena przy wybranym wyposażeniu ({best ? `${formatPrice(best.total)} zł łącznie` : '—'})
        </div>
      )}
    </div>
  )
}
