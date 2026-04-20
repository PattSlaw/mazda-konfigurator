import { useState } from 'react'
import ChipS from '../ui/ChipS'

export default function SellerTools() {
  const [notes, setNotes] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const cardStyle: React.CSSProperties = {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--r-lg)',
    padding: '20px',
    boxShadow: 'var(--shadow-xs)',
  }

  const labelStyle: React.CSSProperties = {
    fontSize: '10px',
    fontWeight: 600,
    letterSpacing: '.08em',
    textTransform: 'uppercase',
    color: 'var(--ink-4)',
    marginBottom: '10px',
    fontFamily: "'JetBrains Mono', monospace",
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Notes */}
      <div style={cardStyle}>
        <div style={labelStyle}>Notatki sprzedawcy</div>
        <textarea
          value={notes}
          onChange={e => { setNotes(e.target.value); setSaved(false) }}
          placeholder="Uwagi dotyczące konfiguracji, preferencje klienta..."
          rows={4}
          style={{
            width: '100%',
            resize: 'vertical',
            border: '1px solid var(--border)',
            borderRadius: 'var(--r-sm)',
            padding: '10px 12px',
            fontSize: '13px',
            color: 'var(--ink-2)',
            background: 'var(--surface-alt)',
            fontFamily: 'inherit',
            lineHeight: 1.55,
            outline: 'none',
            transition: 'border-color .15s',
          }}
          onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
        />
        <button
          onClick={handleSave}
          style={{
            marginTop: '8px',
            width: '100%',
            height: '36px',
            borderRadius: 'var(--r-sm)',
            border: '1px solid var(--border-strong)',
            background: saved ? 'var(--accent-soft)' : 'var(--surface)',
            color: saved ? 'var(--accent)' : 'var(--ink-3)',
            fontSize: '12px',
            fontWeight: 500,
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all .15s',
          }}
        >
          {saved ? '✓ Zapisano' : 'Zapisz notatki'}
        </button>
      </div>

      {/* Availability */}
      <div style={cardStyle}>
        <div style={labelStyle}>Dostępność</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <span style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--success)',
            boxShadow: '0 0 0 3px rgba(31,138,76,0.15)',
            flexShrink: 0,
          }} />
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink-2)' }}>
            Dostępna w magazynie
          </span>
          <ChipS variant="success">w stock</ChipS>
        </div>
        <div style={{
          fontSize: '12px',
          color: 'var(--ink-3)',
          fontFamily: "'JetBrains Mono', monospace",
          marginBottom: '10px',
        }}>
          Dostawa: <span style={{ color: 'var(--ink-2)' }}>2–3 tyg.</span>
        </div>
        <div style={{
          background: 'var(--accent-soft)',
          border: '1px solid rgba(47,107,255,0.15)',
          borderRadius: 'var(--r-sm)',
          padding: '10px 12px',
          display: 'flex',
          gap: '8px',
          alignItems: 'flex-start',
        }}>
          <span style={{ fontSize: '13px', flexShrink: 0 }}>ℹ️</span>
          <span style={{ fontSize: '12px', color: 'var(--ink-2)', lineHeight: 1.5 }}>
            Dostępna promocja finansowania dla tej wersji do końca miesiąca.
          </span>
        </div>
      </div>

      {/* Quick actions */}
      <div style={cardStyle}>
        <div style={labelStyle}>Szybkie akcje</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
          {[
            { label: 'Porównaj', icon: '⇄' },
            { label: 'Wydrukuj', icon: '🖨' },
            { label: 'Email', icon: '✉' },
            { label: 'Eksport PDF', icon: '↓' },
          ].map(({ label, icon }) => (
            <button
              key={label}
              style={{
                height: '40px',
                borderRadius: 'var(--r-sm)',
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--ink-2)',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontFamily: 'inherit',
                boxShadow: 'var(--shadow-xs)',
                transition: 'all .15s',
              }}
            >
              <span style={{ fontSize: '14px' }}>{icon}</span>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
