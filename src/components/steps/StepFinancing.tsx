import { useState, useMemo } from 'react'
import type { ConfigOption } from '../../types/model'
import TabsBar from '../ui/TabsBar'
import { formatPrice } from '../../lib/fmt'

interface Props {
  best: ConfigOption | null
}

const TERM_TABS = [
  { id: '24', label: '24 mies.' },
  { id: '36', label: '36 mies.' },
  { id: '48', label: '48 mies.' },
  { id: '60', label: '60 mies.' },
]

export default function StepFinancing({ best }: Props) {
  const totalPrice = best?.total ?? 0

  const [months, setMonths] = useState('36')
  const [downPct, setDownPct] = useState(20)
  const [rate, setRate] = useState(6.9)

  const m = parseInt(months)
  const downPayment = Math.round(totalPrice * downPct / 100)
  const financed = totalPrice - downPayment
  const monthlyRate = rate / 100 / 12

  const monthly = useMemo(() => {
    if (!financed || !monthlyRate) return financed / m
    return (financed * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -m))
  }, [financed, monthlyRate, m])

  const labelStyle: React.CSSProperties = {
    fontSize: '10px',
    fontWeight: 600,
    letterSpacing: '.08em',
    textTransform: 'uppercase' as const,
    color: 'var(--ink-4)',
    marginBottom: '8px',
    fontFamily: "'JetBrains Mono', monospace",
  }

  if (!best) {
    return (
      <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--ink-4)', fontSize: '14px', fontStyle: 'italic' }}>
        Skonfiguruj pojazd (Krok 1–4), aby zobaczyć kalkulację finansowania.
      </div>
    )
  }

  return (
    <div>
      <p style={{ fontSize: '13px', color: 'var(--ink-3)', marginTop: 0, marginBottom: '20px' }}>
        Kalkulacja orientacyjna. Ostateczne warunki ustala finansujący.
      </p>

      {/* Cena bazowa */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', padding: '16px', background: 'var(--surface-muted)', borderRadius: 'var(--r-md)' }}>
        <span style={{ fontSize: '13px', color: 'var(--ink-3)' }}>Wartość pojazdu</span>
        <span style={{ fontSize: '18px', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: 'var(--ink)' }}>
          {formatPrice(totalPrice)} zł
        </span>
      </div>

      {/* Okres */}
      <div style={{ marginBottom: '20px' }}>
        <div style={labelStyle}>Okres finansowania</div>
        <TabsBar tabs={TERM_TABS} active={months} onChange={setMonths} />
      </div>

      {/* Wkład własny */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={labelStyle}>Wkład własny</div>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
            {downPct}% · {formatPrice(downPayment)} zł
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={50}
          step={5}
          value={downPct}
          onChange={e => setDownPct(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--accent)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--ink-4)', marginTop: '4px' }}>
          <span>10%</span><span>50%</span>
        </div>
      </div>

      {/* Oprocentowanie */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={labelStyle}>Oprocentowanie roczne</div>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink)', fontFamily: "'JetBrains Mono', monospace" }}>
            {rate.toFixed(1)}%
          </span>
        </div>
        <input
          type="range"
          min={4}
          max={14}
          step={0.1}
          value={rate}
          onChange={e => setRate(Number(e.target.value))}
          style={{ width: '100%', accentColor: 'var(--accent)' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--ink-4)', marginTop: '4px' }}>
          <span>4%</span><span>14%</span>
        </div>
      </div>

      {/* Wynik */}
      <div style={{
        background: 'var(--ink)',
        borderRadius: 'var(--r-lg)',
        padding: '24px',
        color: '#fff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '20px',
      }}>
        <div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: "'JetBrains Mono', monospace", marginBottom: '4px' }}>
            Rata miesięczna
          </div>
          <div style={{ fontSize: '36px', fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '-0.03em', lineHeight: 1 }}>
            {formatPrice(Math.round(monthly))}
            <span style={{ fontSize: '18px', fontWeight: 400, marginLeft: '6px', opacity: 0.7 }}>zł</span>
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '6px' }}>
            przez {months} miesięcy · {rate.toFixed(1)}% · wkład {downPct}%
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: '11px', opacity: 0.5, marginBottom: '4px' }}>Kwota finansowania</div>
          <div style={{ fontSize: '18px', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace" }}>
            {formatPrice(financed)} zł
          </div>
        </div>
      </div>

      <div style={{ marginTop: '12px', fontSize: '11px', color: 'var(--ink-4)', lineHeight: 1.5 }}>
        * Kalkulacja ma charakter informacyjny. Ostateczna oferta finansowania może się różnić. Skontaktuj się z doradcą finansowym.
      </div>
    </div>
  )
}
