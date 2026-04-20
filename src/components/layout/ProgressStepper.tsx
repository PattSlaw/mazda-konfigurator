import type { StepId } from '../../hooks/useStep'
import { STEPS } from '../../hooks/useStep'

interface Props {
  currentStep: StepId
  doneSteps: Set<StepId>
  onGoTo: (id: StepId) => void
}

export default function ProgressStepper({ currentStep, doneSteps, onGoTo }: Props) {
  return (
    <nav style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '12px 24px',
      overflowX: 'auto',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        maxWidth: '1440px',
        margin: '0 auto',
        gap: 0,
      }}>
        {STEPS.map((s, i) => {
          const isDone = doneSteps.has(s.id)
          const isActive = currentStep === s.id

          const dotBg = isDone ? 'var(--accent)' : isActive ? 'var(--ink)' : 'var(--surface)'
          const dotColor = isDone || isActive ? '#fff' : 'var(--ink-3)'
          const dotBorder = isDone ? 'var(--accent)' : isActive ? 'var(--ink)' : 'var(--border-strong)'
          const labelColor = isActive ? 'var(--ink)' : isDone ? 'var(--ink-2)' : 'var(--ink-4)'

          return (
            <div key={s.id} style={{ display: 'flex', alignItems: 'flex-start', flex: i < STEPS.length - 1 ? '1' : 'none' }}>
              <button
                onClick={() => onGoTo(s.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '0 4px',
                  flexShrink: 0,
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  background: dotBg,
                  border: `2px solid ${dotBorder}`,
                  color: dotColor,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  fontWeight: 600,
                  transition: 'all .2s',
                  flexShrink: 0,
                  boxShadow: isActive ? `0 0 0 3px var(--accent-soft)` : 'none',
                }}>
                  {isDone ? (
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2.5 2.5L8 2.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ) : s.id}
                </div>
                <span style={{
                  fontSize: '10px',
                  fontWeight: isActive ? 600 : 400,
                  color: labelColor,
                  whiteSpace: 'nowrap',
                  letterSpacing: '0.01em',
                }}>
                  {s.label}
                </span>
              </button>

              {/* connecting line */}
              {i < STEPS.length - 1 && (
                <div style={{
                  flex: 1,
                  height: '1.5px',
                  background: isDone ? 'var(--accent)' : 'var(--border-strong)',
                  marginTop: '10px',
                  transition: 'background .2s',
                }} />
              )}
            </div>
          )
        })}
      </div>
    </nav>
  )
}
