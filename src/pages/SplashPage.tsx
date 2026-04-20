import { useNavigate } from 'react-router-dom'

const MODELS = [
  { slug: 'cx60', label: 'CX-60', year: 2026, stub: false, desc: '200 / 254 / 327 KM · Diesel · PHEV' },
  { slug: 'cx80', label: 'CX-80', year: 2026, stub: false, desc: '254 KM Diesel · 327 KM PHEV · AWD' },
  { slug: 'cx5',  label: 'CX-5',  year: 2026, stub: false, desc: '141 KM · FWD / AWD · MHD' },
  { slug: 'cx30', label: 'CX-30', year: 2027, stub: false, desc: '140 / 186 KM · FWD / AWD · MT / AT' },
]

export default function SplashPage() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{
        background: 'var(--surface)',
        borderRadius: 'var(--r-xl)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-lg)',
        padding: '36px 40px',
        width: '100%',
        maxWidth: '500px',
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            background: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
            fontSize: '20px',
            fontWeight: 700,
            color: '#fff',
            fontFamily: "'Inter', sans-serif",
          }}>
            M
          </div>
          <div style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '.16em',
            textTransform: 'uppercase',
            color: 'var(--ink-4)',
            marginBottom: '8px',
            fontFamily: "'JetBrains Mono', monospace",
          }}>
            MAZDA · Konfigurator
          </div>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            Wybierz model
          </h1>
          <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--ink-3)' }}>
            Skonfiguruj pojazd krok po kroku
          </p>
        </div>

        {/* Model cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {MODELS.map(m => (
            <div
              key={m.slug}
              onClick={m.stub ? undefined : () => navigate(`/${m.slug}`)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                border: `1.5px solid ${m.stub ? 'var(--border)' : 'var(--border-strong)'}`,
                borderRadius: 'var(--r-lg)',
                background: m.stub ? 'transparent' : 'var(--surface-alt)',
                cursor: m.stub ? 'not-allowed' : 'pointer',
                opacity: m.stub ? 0.5 : 1,
                transition: 'all .15s',
                boxShadow: 'var(--shadow-xs)',
              }}
              onMouseEnter={e => {
                if (!m.stub) {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = '0 0 0 3px var(--accent-soft)'
                }
              }}
              onMouseLeave={e => {
                if (!m.stub) {
                  (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-strong)'
                  ;(e.currentTarget as HTMLDivElement).style.boxShadow = 'var(--shadow-xs)'
                }
              }}
            >
              <div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                  {m.label}
                  <span style={{ fontWeight: 400, fontSize: '13px', color: 'var(--ink-3)', marginLeft: '8px' }}>
                    {m.year}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--ink-3)', marginTop: '3px', fontFamily: "'JetBrains Mono', monospace" }}>
                  {m.desc}
                </div>
              </div>
              {m.stub ? (
                <span style={{
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '.05em',
                  textTransform: 'uppercase',
                  padding: '4px 10px',
                  borderRadius: 'var(--r-pill)',
                  background: 'var(--surface-muted)',
                  color: 'var(--ink-4)',
                  flexShrink: 0,
                }}>
                  Wkrótce
                </span>
              ) : (
                <span style={{ fontSize: '18px', color: 'var(--accent)', flexShrink: 0, fontWeight: 600 }}>→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
