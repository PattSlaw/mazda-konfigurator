import type { ConfigOption, ModelData } from '../../types/model'
import { formatPrice } from '../../lib/fmt'

interface Props {
  best: ConfigOption | null
  data: ModelData
  selEngine: string | null
  selColor: string
  selUph: string | null
  selVersion: string | null
}

export default function SummaryCard({ best, data, selEngine, selColor, selUph, selVersion }: Props) {
  const engine = data.engines.find(e => e.id === selEngine)
  const color = data.colors.find(c => c.id === selColor)
  const uph = data.upholstery.find(u => u.id === selUph)
  const versionName = selVersion ? data.versionNames[selVersion] : (best ? data.versionNames[best.vid] : null)

  const rows = [
    { label: 'Silnik', value: engine ? `${engine.name} · ${engine.label}` : null },
    { label: 'Wersja', value: versionName ?? null },
    { label: 'Lakier', value: color?.name ?? null },
    { label: 'Wnętrze', value: uph?.label ?? null },
  ]

  return (
    <div style={{
      position: 'sticky',
      top: '88px',
      borderRadius: 'var(--r-xl)',
      border: '1px solid var(--border)',
      boxShadow: 'var(--shadow-md)',
      background: 'var(--surface)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{
          fontSize: '10px',
          fontWeight: 500,
          color: 'var(--ink-4)',
          textTransform: 'uppercase',
          letterSpacing: '.08em',
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: '4px',
        }}>
          Twoja konfiguracja
        </div>
        <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
          {data.model} {data.year}
        </h2>
      </div>

      {/* Rows */}
      <div style={{ padding: '8px 24px' }}>
        {rows.map(({ label, value }) => (
          <div key={label} style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '10px 0',
            borderBottom: '1px dashed var(--border)',
            gap: '12px',
          }}>
            <span style={{ fontSize: '12px', color: 'var(--ink-3)', flexShrink: 0 }}>{label}</span>
            <span style={{
              fontSize: '13px',
              fontWeight: 500,
              color: value ? 'var(--ink-2)' : 'var(--ink-4)',
              textAlign: 'right',
              fontStyle: value ? 'normal' : 'italic',
            }}>
              {value ?? '—'}
            </span>
          </div>
        ))}

        {/* Packages row */}
        {best && best.pkgs.size > 0 && (
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '10px 0',
            borderBottom: '1px dashed var(--border)',
            gap: '12px',
          }}>
            <span style={{ fontSize: '12px', color: 'var(--ink-3)', flexShrink: 0 }}>Pakiety</span>
            <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--ink-2)', textAlign: 'right' }}>
              {[...best.pkgs].map(p => data.packages[p]?.label).filter(Boolean).join(', ')}
            </span>
          </div>
        )}
      </div>

      {/* Price block */}
      <div style={{
        padding: '16px 24px',
        background: 'var(--surface-alt)',
        borderTop: '1px solid var(--border)',
      }}>
        {best ? (
          <>
            <div style={{
              fontSize: '10px',
              fontWeight: 500,
              color: 'var(--ink-4)',
              textTransform: 'uppercase',
              letterSpacing: '.08em',
              fontFamily: "'JetBrains Mono', monospace",
              marginBottom: '4px',
            }}>
              Cena łączna
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{
                fontSize: '36px',
                fontWeight: 600,
                color: 'var(--ink)',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '-0.03em',
                lineHeight: 1,
                fontFeatureSettings: "'tnum', 'zero'",
              }}>
                {formatPrice(best.total)}
              </span>
              <span style={{ fontSize: '18px', fontWeight: 500, color: 'var(--ink-3)' }}>zł</span>
            </div>
            {best.pkgCost > 0 && (
              <div style={{ fontSize: '12px', color: 'var(--ink-4)', marginTop: '4px' }}>
                w tym pakiety: <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>+{formatPrice(best.pkgCost)} zł</span>
              </div>
            )}
          </>
        ) : (
          <div style={{ fontSize: '13px', color: 'var(--ink-4)', fontStyle: 'italic' }}>
            Wybierz silnik, aby zobaczyć cenę
          </div>
        )}
      </div>

      {/* Buttons */}
      <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <button style={{
          width: '100%',
          height: '44px',
          borderRadius: 'var(--r-md)',
          border: 'none',
          background: 'var(--ink)',
          color: '#fff',
          fontSize: '14px',
          fontWeight: 500,
          cursor: 'pointer',
          boxShadow: '0 1px 2px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.08)',
          fontFamily: 'inherit',
          transition: 'background .15s',
        }}>
          Zapisz konfigurację
        </button>
        {[
          'Wydrukuj ofertę',
          'Wyślij do klienta',
        ].map(label => (
          <button key={label} style={{
            width: '100%',
            height: '44px',
            borderRadius: 'var(--r-md)',
            border: '1px solid var(--border-strong)',
            background: 'var(--surface)',
            color: 'var(--ink-2)',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
            boxShadow: 'var(--shadow-xs)',
            fontFamily: 'inherit',
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* Mobile sticky bar placeholder (shown via CSS on <960px) */}
    </div>
  )
}
