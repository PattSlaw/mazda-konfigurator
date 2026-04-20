import ChipS from '../ui/ChipS'

export default function StepWheels() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 0' }}>
      <div style={{
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        border: '2px dashed var(--border-strong)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px',
        fontSize: '28px',
      }}>
        🔵
      </div>
      <div style={{ marginBottom: '8px' }}>
        <ChipS variant="accent">Wkrótce dostępne</ChipS>
      </div>
      <h3 style={{ margin: '12px 0 8px', fontSize: '18px', fontWeight: 600, color: 'var(--ink)' }}>
        Wybór felg
      </h3>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', maxWidth: '320px', margin: '0 auto' }}>
        Konfiguracja felg zostanie udostępniona wkrótce. Standardowe felgi są wliczone w cenę wersji.
      </p>

      <div style={{
        marginTop: '24px',
        padding: '14px 20px',
        background: 'var(--accent-soft)',
        border: '1px solid rgba(47,107,255,0.15)',
        borderRadius: 'var(--r-md)',
        maxWidth: '360px',
        margin: '24px auto 0',
        fontSize: '12px',
        color: 'var(--ink-2)',
        textAlign: 'left',
        display: 'flex',
        gap: '10px',
        alignItems: 'flex-start',
      }}>
        <span style={{ flexShrink: 0 }}>ℹ️</span>
        <span>Możesz kontynuować konfigurację — felgi są opcjonalne i nie wpływają na cenę bazową.</span>
      </div>
    </div>
  )
}
