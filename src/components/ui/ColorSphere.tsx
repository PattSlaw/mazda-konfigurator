import { useEffect } from 'react'

const SPHERE_CSS = `
.cs-sphere {
  position: relative;
  border-radius: 50%;
  cursor: pointer;
  transition: transform .2s ease;
  flex-shrink: 0;
}
.cs-sphere:hover { transform: translateY(-2px); }
.cs-sphere::before {
  content: '';
  position: absolute;
  top: 10px; left: 12px;
  width: 26px; height: 18px;
  border-radius: 50%;
  background: rgba(255,255,255,0.55);
  filter: blur(1px);
  pointer-events: none;
}
.cs-sphere::after {
  content: '';
  position: absolute;
  bottom: 16px; right: 12px;
  width: 10px; height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  filter: blur(0.5px);
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) { .cs-sphere:hover { transform: none; } }
`

const SPHERE_GRADIENTS: Record<string, { bg: string; shadow: string }> = {
  'rhodium-white': { bg: 'radial-gradient(circle at 35% 30%, #ffffff, #e8e8e6 60%, #b8b8b5 100%)', shadow: '0 10px 24px rgba(0,0,0,0.12),inset 0 -12px 20px rgba(0,0,0,0.12),inset 0 6px 8px rgba(255,255,255,0.2)' },
  'jet-black':     { bg: 'radial-gradient(circle at 35% 30%, #5a5a5a, #1a1a1a 60%, #000000 100%)', shadow: '0 10px 24px rgba(0,0,0,0.22),inset 0 -12px 20px rgba(0,0,0,0.45),inset 0 6px 8px rgba(255,255,255,0.04)' },
  'polymetal-grey':{ bg: 'radial-gradient(circle at 35% 30%, #9aa0a6, #5c6670 60%, #2e3740 100%)', shadow: '0 10px 24px rgba(0,0,0,0.14),inset 0 -12px 20px rgba(0,0,0,0.28),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'soul-red':      { bg: 'radial-gradient(circle at 35% 30%, #ff7060, #c0192a 60%, #7a0010 100%)', shadow: '0 10px 24px rgba(192,25,42,0.24),inset 0 -12px 20px rgba(0,0,0,0.32),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'machine-grey':  { bg: 'radial-gradient(circle at 35% 30%, #8a9098, #555e68 60%, #2a3038 100%)', shadow: '0 10px 24px rgba(0,0,0,0.14),inset 0 -12px 20px rgba(0,0,0,0.28),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'deep-crystal-blue': { bg: 'radial-gradient(circle at 35% 30%, #7aaedd, #1c5a9a 60%, #0a2a55 100%)', shadow: '0 10px 24px rgba(28,90,154,0.22),inset 0 -12px 20px rgba(0,0,0,0.32),inset 0 6px 8px rgba(255,255,255,0.07)' },
  'silver':  { bg: 'radial-gradient(circle at 35% 30%, #eaeaea, #9c9fa3 60%, #5d5f62 100%)', shadow: '0 10px 24px rgba(0,0,0,0.12),inset 0 -12px 20px rgba(0,0,0,0.22),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'graphite':{ bg: 'radial-gradient(circle at 35% 30%, #9aa3af, #4a525e 60%, #20252b 100%)', shadow: '0 10px 24px rgba(0,0,0,0.14),inset 0 -12px 20px rgba(0,0,0,0.28),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'red':     { bg: 'radial-gradient(circle at 35% 30%, #e55a5a, #9e1f1f 60%, #4b0808 100%)', shadow: '0 10px 24px rgba(158,31,31,0.22),inset 0 -12px 20px rgba(0,0,0,0.32),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'white':   { bg: 'radial-gradient(circle at 35% 30%, #ffffff, #f5f2e8 60%, #c7c3b5 100%)', shadow: '0 10px 24px rgba(0,0,0,0.1),inset 0 -12px 20px rgba(0,0,0,0.14),inset 0 6px 8px rgba(255,255,255,0.2)' },
  'black':   { bg: 'radial-gradient(circle at 35% 30%, #3a3d42, #17181a 60%, #050506 100%)', shadow: '0 10px 24px rgba(0,0,0,0.22),inset 0 -12px 20px rgba(0,0,0,0.45),inset 0 6px 8px rgba(255,255,255,0.04)' },
  'pearl':   { bg: 'radial-gradient(circle at 35% 30%, #ffffff, #ebe8dc 60%, #b8b4a3 100%)', shadow: '0 10px 24px rgba(0,0,0,0.1),inset 0 -12px 20px rgba(0,0,0,0.14),inset 0 6px 8px rgba(255,255,255,0.2)' },
  'anthra':  { bg: 'radial-gradient(circle at 35% 30%, #82878f, #3d424a 60%, #1a1c20 100%)', shadow: '0 10px 24px rgba(0,0,0,0.14),inset 0 -12px 20px rgba(0,0,0,0.28),inset 0 6px 8px rgba(255,255,255,0.06)' },
  'olive':   { bg: 'radial-gradient(circle at 35% 30%, #c4c69f, #7a7c52 60%, #3f4027 100%)', shadow: '0 10px 24px rgba(0,0,0,0.12),inset 0 -12px 20px rgba(0,0,0,0.22),inset 0 6px 8px rgba(255,255,255,0.06)' },
}

function lighten(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.min(255, ((n >> 16) & 0xff) + 60)
  const g = Math.min(255, ((n >> 8) & 0xff) + 60)
  const b = Math.min(255, (n & 0xff) + 60)
  return `rgb(${r},${g},${b})`
}

function darken(hex: string): string {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, ((n >> 16) & 0xff) - 50)
  const g = Math.max(0, ((n >> 8) & 0xff) - 50)
  const b = Math.max(0, (n & 0xff) - 50)
  return `rgb(${r},${g},${b})`
}

let injected = false
function injectStyles() {
  if (injected) return
  injected = true
  const tag = document.createElement('style')
  tag.textContent = SPHERE_CSS
  document.head.appendChild(tag)
}

interface Props {
  colorId: string
  hex: string
  name: string
  selected: boolean
  onClick: () => void
  size?: number
}

export default function ColorSphere({ colorId, hex, name, selected, onClick, size = 72 }: Props) {
  useEffect(() => { injectStyles() }, [])

  const preset = SPHERE_GRADIENTS[colorId]
  const bg = preset?.bg ?? `radial-gradient(circle at 35% 30%, ${lighten(hex)}, ${hex} 60%, ${darken(hex)} 100%)`
  const shadow = preset?.shadow ?? '0 10px 24px rgba(0,0,0,0.12),inset 0 -12px 20px rgba(0,0,0,0.22),inset 0 6px 8px rgba(255,255,255,0.06)'

  const selectedShadow = selected ? `, 0 0 0 2px #fff, 0 0 0 4px #2f6bff` : ''

  return (
    <button
      onClick={onClick}
      title={name}
      aria-label={name}
      style={{
        background: 'none',
        border: 'none',
        padding: selected ? '2px' : '4px',
        cursor: 'pointer',
        borderRadius: '50%',
        lineHeight: 0,
        transition: 'padding .15s',
        flexShrink: 0,
      }}
    >
      <div
        className="cs-sphere"
        style={{
          width: size,
          height: size,
          background: bg,
          boxShadow: shadow + selectedShadow,
        }}
      />
    </button>
  )
}
