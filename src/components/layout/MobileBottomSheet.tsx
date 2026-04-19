import { useState } from 'react'
import type { ConfigOption, ModelData } from '../../types/model'
import { formatPrice } from '../../lib/fmt'

interface Props {
  best: ConfigOption | null
  data: ModelData
  selEngine: string | null
  selColor: string
}

export default function MobileBottomSheet({ best, data, selEngine, selColor }: Props) {
  const [expanded, setExpanded] = useState(false)

  const color = data.colors.find(c => c.id === selColor)
  const total = best && selEngine ? best.total : null
  const pkgArr = best ? [...best.pkgs] : []
  const versionName = best ? (data.versionNames[best.vid] ?? best.vid) : null

  return (
    <>
      {expanded && (
        <div
          onClick={() => setExpanded(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.35)',
            zIndex: 99,
          }}
        />
      )}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: 'var(--surface)',
        borderTop: '1px solid var(--border-md)',
        borderRadius: '16px 16px 0 0',
        boxShadow: '0 -8px 32px rgba(0,0,0,0.15)',
      }}>
        {/* Handle */}
        <div
          onClick={() => setExpanded(e => !e)}
          style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px', cursor: 'pointer' }}
        >
          <div style={{ width: '36px', height: '4px', borderRadius: '2px', background: 'var(--border-strong)' }} />
        </div>

        {/* Summary row */}
        <div
          onClick={() => setExpanded(e => !e)}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 20px 14px', cursor: 'pointer' }}
        >
          <div style={{ flex: 1, minWidth: 0 }}>
            {versionName && selEngine ? (
              <>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {versionName}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-2)', marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {pkgArr.length > 0
                    ? pkgArr.map(p => data.packages[p]?.label ?? p).join(' + ')
                    : 'Bez pakietów dodatkowych'}
                </div>
              </>
            ) : (
              <div style={{ fontSize: '13px', color: 'var(--text-3)', fontStyle: 'italic' }}>
                {selEngine ? 'Zaznacz cechy aby zobaczyć rekomendację' : 'Wybierz silnik aby zobaczyć rekomendację'}
              </div>
            )}
          </div>
          <div style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: total ? '22px' : '14px',
            fontWeight: 700,
            color: total ? 'var(--accent)' : 'var(--text-3)',
            whiteSpace: 'nowrap',
            flexShrink: 0,
            letterSpacing: '-.02em',
          }}>
            {total ? `${formatPrice(total)} zł` : '—'}
          </div>
          <div style={{
            flexShrink: 0,
            width: '20px',
            height: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-3)',
            transition: 'transform .3s',
            transform: expanded ? 'rotate(180deg)' : 'none',
            fontSize: '14px',
          }}>
            ▲
          </div>
        </div>

        {/* Expanded detail */}
        <div style={{
          overflow: 'hidden',
          maxHeight: expanded ? '60vh' : 0,
          transition: 'max-height .3s cubic-bezier(.32,.72,0,1)',
          overflowY: expanded ? 'auto' : 'hidden',
        }}>
          {best && selEngine && total !== null && (
            <div style={{ borderTop: '1px solid var(--border)', margin: '0 20px', paddingTop: '14px', paddingBottom: '24px' }}>
              <div style={{
                background: 'var(--surface-2)',
                borderRadius: '7px',
                padding: '12px 14px',
              }}>
                <div style={{
                  fontSize: '10px', fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase',
                  color: 'var(--accent)', background: 'var(--accent-bg)',
                  padding: '2px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '8px',
                }}>
                  ✓ Najtańsza opcja
                </div>
                <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>
                  {versionName}
                </div>
                <div style={{ borderBottom: '1px solid var(--border)', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-2)' }}>
                  <span>Wersja bazowa</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: 'var(--text)' }}>{formatPrice(best.base)} zł</span>
                </div>
                {pkgArr.map(pid => (
                  <div key={pid} style={{ borderBottom: '1px solid var(--border)', padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-2)' }}>
                    <span>{data.packages[pid]?.label ?? pid}</span>
                    <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: 'var(--text)' }}>+{formatPrice(data.packages[pid]?.cost ?? 0)} zł</span>
                  </div>
                ))}
                <div style={{ padding: '4px 0', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-2)' }}>
                  <span>Lakier — {color?.name ?? ''}</span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, color: 'var(--text)' }}>{color?.price ? `+${formatPrice(color.price)} zł` : 'bez dopłaty'}</span>
                </div>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginTop: '10px', padding: '10px 12px',
                  background: 'var(--accent)', borderRadius: '7px',
                }}>
                  <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '.05em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>
                    Cena końcowa
                  </span>
                  <span style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '18px', fontWeight: 700, color: '#fff' }}>
                    {formatPrice(total)} zł
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
