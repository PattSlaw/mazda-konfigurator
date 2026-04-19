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
        borderRadius: '14px',
        border: '1px solid var(--border-md)',
        boxShadow: '0 8px 40px rgba(10,24,40,0.10)',
        padding: '36px 40px',
        width: '100%',
        maxWidth: '480px',
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '28px', textAlign: 'center' }}>
          <div style={{
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '.16em',
            textTransform: 'uppercase',
            color: 'var(--text-2)',
            marginBottom: '6px',
          }}>
            MAZDA
          </div>
          <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text)' }}>
            Konfigurator wyposażenia
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-2)', marginTop: '6px' }}>
            Wybierz model, który chcesz skonfigurować
          </div>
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
                borderRadius: '10px',
                background: m.stub ? 'transparent' : 'var(--surface-2)',
                cursor: m.stub ? 'not-allowed' : 'pointer',
                opacity: m.stub ? 0.5 : 1,
                transition: 'all .15s',
              }}
              onMouseEnter={e => {
                if (!m.stub) (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--accent)'
              }}
              onMouseLeave={e => {
                if (!m.stub) (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border-strong)'
              }}
            >
              <div>
                <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text)' }}>
                  {m.label}
                  <span style={{ fontWeight: 400, fontSize: '13px', color: 'var(--text-2)', marginLeft: '8px' }}>
                    {m.year}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-2)', marginTop: '2px' }}>
                  {m.desc}
                </div>
              </div>
              {m.stub ? (
                <span style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '.05em',
                  textTransform: 'uppercase',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-3)',
                  flexShrink: 0,
                }}>
                  Wkrótce
                </span>
              ) : (
                <span style={{ fontSize: '18px', color: 'var(--accent)', flexShrink: 0 }}>→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
