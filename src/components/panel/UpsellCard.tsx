import type { ConfigOption, ModelData } from '../../types/model'
import PriceBreakdown from './PriceBreakdown'
import { formatPrice, formatDiff } from '../../lib/fmt'

const GAINS_CHECK = [
  'vent_seats','rear_heat','elec_seats','face_recog','electric_col','ambient',
  'matrix_led','mrcc','cts','auto_mirror','cam360','bose','power_trunk',
  'wireless','panorama','chrome_strips','wsiadanie','painted_bumpers',
]

interface Props {
  upsell: ConfigOption
  best: ConfigOption
  data: ModelData
  colorName: string
  colorPrice: number
}

export default function UpsellCard({ upsell, best, data, colorName, colorPrice }: Props) {
  const versionName = data.versionNames[upsell.vid] ?? upsell.vid
  const diff = upsell.total - best.total
  const diffColor = diff <= 0 ? 'var(--native-green)' : 'var(--amber-DEFAULT, #C07820)'

  const gains: string[] = []
  for (const fid of GAINS_CHECK) {
    if (!(data.native[upsell.vid] ?? []).includes(fid)) continue
    const bestHasNative = (data.native[best.vid] ?? []).includes(fid)
    const bestPkgId = Object.entries(data.packages).find(([, p]) => p.unlocks.includes(fid))?.[0]
    const bestHasPkg = bestPkgId && best.pkgs.has(bestPkgId)
    if (!bestHasNative && !bestHasPkg) {
      const feat = data.features.find(f => f.id === fid)
      if (feat) gains.push(feat.label.length > 45 ? feat.label.substring(0, 45) + '…' : feat.label)
    }
  }

  const rows = [
    { label: 'Wersja bazowa', value: `${formatPrice(upsell.base)} zł` },
    { label: `Lakier — ${colorName}`, value: colorPrice ? `+${formatPrice(colorPrice)} zł` : 'bez dopłaty' },
  ]

  return (
    <div style={{
      border: '1.5px solid var(--border-md)',
      borderRadius: '10px',
      padding: '14px 16px',
      marginBottom: '10px',
      background: 'var(--surface-2)',
    }}>
      <div style={{
        fontSize: '10px',
        fontWeight: 700,
        letterSpacing: '.05em',
        textTransform: 'uppercase',
        color: 'var(--amber, #C07820)',
        background: 'var(--amber-bg, rgba(192,120,32,0.1))',
        padding: '2px 8px',
        borderRadius: '4px',
        display: 'inline-block',
        marginBottom: '8px',
      }}>
        ↑ Upsell — bez pakietów
      </div>
      <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text)' }}>
        {versionName}
      </div>
      <PriceBreakdown rows={rows} total={upsell.total} />
      <div style={{ marginTop: '8px', fontSize: '12px', fontWeight: 600, color: diffColor, textAlign: 'right' }}>
        {formatDiff(diff)} vs opcja niżej
      </div>
      {gains.length > 0 && (
        <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-2)', marginBottom: '5px' }}>
            Co klient zyskuje bez dopłat za pakiety:
          </div>
          {gains.slice(0, 5).map((g, i) => (
            <div key={i} style={{ fontSize: '12px', color: 'var(--text-2)', lineHeight: 1.7 }}>
              <span style={{ color: 'var(--amber, #C07820)', fontWeight: 700 }}>+ </span>{g}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
