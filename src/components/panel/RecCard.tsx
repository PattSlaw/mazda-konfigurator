import type { ConfigOption, ModelData } from '../../types/model'
import PriceBreakdown from './PriceBreakdown'
import { formatPrice } from '../../lib/fmt'

interface Props {
  option: ConfigOption
  data: ModelData
  colorName: string
  colorPrice: number
}

export default function RecCard({ option, data, colorName, colorPrice }: Props) {
  const versionName = data.versionNames[option.vid] ?? option.vid
  const pkgArr = [...option.pkgs]

  const rows = [
    { label: 'Wersja bazowa', value: `${formatPrice(option.base)} zł` },
    ...pkgArr.map(pid => ({
      label: data.packages[pid]?.label ?? pid,
      value: `+${formatPrice(data.packages[pid]?.cost ?? 0)} zł`,
    })),
    {
      label: `Lakier — ${colorName}`,
      value: colorPrice ? `+${formatPrice(colorPrice)} zł` : 'bez dopłaty',
    },
  ]

  return (
    <div style={{
      border: '1.5px solid var(--accent)',
      borderRadius: '10px',
      padding: '14px 16px',
      marginBottom: '10px',
      background: 'var(--accent-bg)',
    }}>
      <div style={{
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '.05em',
        textTransform: 'uppercase',
        color: 'var(--accent-dark)',
        background: 'rgba(29,158,117,.15)',
        padding: '2px 8px',
        borderRadius: '4px',
        display: 'inline-block',
        marginBottom: '8px',
      }}>
        ✓ Najtańsza opcja
      </div>
      <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent-dark)' }}>
        {versionName}
      </div>
      {pkgArr.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '6px 0' }}>
          {pkgArr.map(pid => (
            <span key={pid} style={{
              fontSize: '11px',
              padding: '2px 8px',
              borderRadius: '4px',
              background: 'rgba(29,158,117,.12)',
              color: 'var(--accent-dark)',
            }}>
              {data.packages[pid]?.label ?? pid}
            </span>
          ))}
        </div>
      )}
      <PriceBreakdown rows={rows} total={option.total} accent />
    </div>
  )
}
