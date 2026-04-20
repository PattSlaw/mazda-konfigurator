interface Props {
  model: string
  onPrev: () => void
  onNext: () => void
}

export default function CarStage({ model, onPrev, onNext }: Props) {
  return (
    <div style={{
      background: 'linear-gradient(180deg, #ffffff 0%, #f7f7f7 100%)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--r-xl)',
      padding: '28px',
      boxShadow: 'var(--shadow-sm)',
      position: 'relative',
      minHeight: '300px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Car placeholder */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        userSelect: 'none',
      }}>
        <div style={{
          width: '320px',
          height: '180px',
          background: `repeating-linear-gradient(
            45deg,
            var(--surface-muted) 0px,
            var(--surface-muted) 6px,
            var(--border) 6px,
            var(--border) 8px
          )`,
          borderRadius: 'var(--r-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '13px',
            color: 'var(--ink-4)',
            letterSpacing: '0.06em',
          }}>
            {model} · widok boczny
          </span>
        </div>

        {/* Ground shadow ellipse */}
        <div style={{
          width: '240px',
          height: '16px',
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.12) 0%, transparent 70%)',
          filter: 'blur(4px)',
          marginTop: '-8px',
        }} />
      </div>

      {/* Navigation arrows */}
      {[
        { side: 'left' as const, action: onPrev, icon: '‹' },
        { side: 'right' as const, action: onNext, icon: '›' },
      ].map(({ side, action, icon }) => (
        <button
          key={side}
          onClick={action}
          style={{
            position: 'absolute',
            [side]: '16px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            color: 'var(--ink-3)',
            cursor: 'pointer',
            lineHeight: 1,
            transition: 'all .15s',
          }}
        >
          {icon}
        </button>
      ))}
    </div>
  )
}
