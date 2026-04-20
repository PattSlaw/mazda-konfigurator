import type { ModelData, ConfigOption, ChipState } from '../../types/model'
import { formatPrice } from '../../lib/fmt'

interface Props {
  data: ModelData
  best: ConfigOption | null
  onToggleFeat: (fid: string) => void
  chipState: (fid: string) => ChipState
}

export default function StepPackages({ data, best, onToggleFeat, chipState }: Props) {
  const packages = Object.entries(data.packages)

  if (!best) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--ink-4)', fontSize: '14px', fontStyle: 'italic' }}>
        Wybierz silnik (Krok 1), aby zobaczyć dostępne pakiety.
      </div>
    )
  }

  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '20px' }}>
        Pakiety opcjonalne rozszerzają wyposażenie. Zostaną automatycznie dodane jeśli wybierzesz funkcje z Kroku 3.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {packages.map(([pid, pkg]) => {
          const isIncluded = best.pkgs.has(pid)
          const isAvailable = pkg.availableIn.includes(best.vid)
          const featList = data.features.filter(f => pkg.unlocks.includes(f.id))

          return (
            <div key={pid} style={{
              border: `1.5px solid ${isIncluded ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 'var(--r-lg)',
              padding: '18px 20px',
              background: isIncluded ? 'var(--accent-soft)' : 'var(--surface)',
              boxShadow: isIncluded ? '0 0 0 3px var(--accent-soft)' : 'var(--shadow-xs)',
              opacity: isAvailable ? 1 : 0.4,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink)' }}>{pkg.label}</div>
                  {isIncluded && (
                    <div style={{ fontSize: '11px', color: 'var(--accent)', marginTop: '3px', fontWeight: 500 }}>
                      ✓ Dodany automatycznie — wybrałeś funkcje z tego pakietu
                    </div>
                  )}
                  {!isAvailable && (
                    <div style={{ fontSize: '11px', color: 'var(--ink-4)', marginTop: '3px' }}>
                      Niedostępny w wersji {data.versionNames[best.vid] ?? best.vid}
                    </div>
                  )}
                </div>
                <div style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: 'var(--ink)',
                  fontFamily: "'JetBrains Mono', monospace",
                  flexShrink: 0,
                }}>
                  +{formatPrice(pkg.cost)} zł
                </div>
              </div>

              {featList.length > 0 && (
                <div>
                  <div style={{ fontSize: '10px', color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '8px', fontFamily: "'JetBrains Mono', monospace" }}>
                    Zawiera
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {featList.map(f => {
                      const state = chipState(f.id)
                      const isActive = state === 'selected' || state === 'included'
                      return (
                        <button
                          key={f.id}
                          onClick={() => onToggleFeat(f.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '5px 10px',
                            borderRadius: 'var(--r-pill)',
                            border: `1px solid ${isActive ? 'var(--accent)' : 'var(--border-strong)'}`,
                            background: isActive ? 'var(--accent)' : 'var(--surface)',
                            color: isActive ? '#fff' : 'var(--ink-3)',
                            fontSize: '11px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                            transition: 'all .15s',
                          }}
                        >
                          {isActive && '✓ '}
                          {f.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
