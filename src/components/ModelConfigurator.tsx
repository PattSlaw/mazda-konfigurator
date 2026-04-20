import { useMemo } from 'react'
import type { ModelData } from '../types/model'
import { useConfigurator } from '../hooks/useConfigurator'
import { useStep, STEPS } from '../hooks/useStep'
import type { StepId } from '../hooks/useStep'
import AppHeader from './layout/AppHeader'
import ProgressStepper from './layout/ProgressStepper'
import CarStage from './layout/CarStage'
import SummaryCard from './panel/SummaryCard'
import SellerTools from './panel/SellerTools'
import StepEngine from './steps/StepEngine'
import StepTrim from './steps/StepTrim'
import StepFeatures from './steps/StepFeatures'
import StepColor from './steps/StepColor'
import StepWheels from './steps/StepWheels'
import StepUpholstery from './steps/StepUpholstery'
import StepPackages from './steps/StepPackages'
import StepFinancing from './steps/StepFinancing'

interface Props {
  data: ModelData
}

const STEP_LABELS: Record<StepId, string> = {
  1: 'Silnik i napęd',
  2: 'Wersja (Trim)',
  3: 'Wyposażenie',
  4: 'Kolor nadwozia',
  5: 'Felgi',
  6: 'Wnętrze',
  7: 'Pakiety',
  8: 'Finansowanie',
}

export default function ModelConfigurator({ data }: Props) {
  const cfg = useConfigurator(data)
  const { step, goTo, next, prev } = useStep()

  const doneSteps = useMemo((): Set<StepId> => {
    const done = new Set<StepId>()
    if (cfg.selEngine) done.add(1)
    if (cfg.best) done.add(2)
    done.add(3) // optional
    if (cfg.selColor) done.add(4)
    return done
  }, [cfg.selEngine, cfg.best, cfg.selColor])

  // selVersion: derived from best (no explicit version selection state needed)
  const selVersion = cfg.best?.vid ?? null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <AppHeader model={data.model} year={data.year} onReset={cfg.reset} />
      <ProgressStepper currentStep={step} doneSteps={doneSteps} onGoTo={goTo} />

      {/* Hero row: car stage + summary */}
      <div className="konfig-hero" style={{ paddingTop: '20px' }}>
        <CarStage model={data.model} onPrev={prev} onNext={next} />
        <SummaryCard
          best={cfg.best}
          data={data}
          selEngine={cfg.selEngine}
          selColor={cfg.selColor}
          selUph={cfg.selUph}
          selVersion={selVersion}
        />
      </div>

      {/* Body row: step content + seller tools */}
      <div className="konfig-body">
        <div>
          {/* Step header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}>
            <div>
              <div style={{
                fontSize: '10px',
                fontWeight: 600,
                letterSpacing: '.08em',
                textTransform: 'uppercase',
                color: 'var(--ink-4)',
                marginBottom: '2px',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                Krok {step} / {STEPS.length}
              </div>
              <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 600, color: 'var(--ink)', letterSpacing: '-0.015em' }}>
                {STEP_LABELS[step]}
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {step > 1 && (
                <button onClick={prev} style={navBtnStyle}>
                  ← Wstecz
                </button>
              )}
              {step < STEPS.length && (
                <button onClick={next} style={{ ...navBtnStyle, background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)' }}>
                  Dalej →
                </button>
              )}
            </div>
          </div>

          {/* Step content card */}
          <div className="section-card">
            {step === 1 && (
              <StepEngine engines={data.engines} selected={cfg.selEngine} onSelect={cfg.setEngine} />
            )}
            {step === 2 && (
              <StepTrim
                data={data}
                selEngine={cfg.selEngine}
                best={cfg.best}
                options={cfg.options}
              />
            )}
            {step === 3 && (
              <StepFeatures
                data={data}
                chipState={cfg.chipState}
                isFeatureReachable={cfg.isFeatureReachable}
                onToggle={cfg.toggleFeat}
              />
            )}
            {step === 4 && (
              <StepColor colors={data.colors} selected={cfg.selColor} onSelect={cfg.setColor} />
            )}
            {step === 5 && <StepWheels />}
            {step === 6 && (
              <StepUpholstery
                upholsteries={data.upholstery}
                selected={cfg.selUph}
                uphDisabled={cfg.uphDisabled}
                onSelect={cfg.setUph}
              />
            )}
            {step === 7 && (
              <StepPackages data={data} best={cfg.best} onToggleFeat={cfg.toggleFeat} chipState={cfg.chipState} />
            )}
            {step === 8 && (
              <StepFinancing best={cfg.best} />
            )}
          </div>

          {/* Next step callout */}
          {step < STEPS.length && (
            <div style={{
              marginTop: '16px',
              background: 'var(--surface-muted)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--r-lg)',
              padding: '18px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
            }}>
              <div>
                <div style={{ fontSize: '10px', color: 'var(--ink-4)', textTransform: 'uppercase', letterSpacing: '.08em', fontFamily: "'JetBrains Mono', monospace", marginBottom: '3px' }}>
                  Następny krok
                </div>
                <div style={{ fontSize: '16px', fontWeight: 600, color: 'var(--ink)' }}>
                  {STEP_LABELS[(step + 1) as StepId]}
                </div>
              </div>
              <button
                onClick={next}
                style={{
                  height: '44px',
                  padding: '0 20px',
                  borderRadius: 'var(--r-md)',
                  border: 'none',
                  background: 'var(--accent)',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  fontFamily: 'inherit',
                  boxShadow: '0 2px 8px rgba(47,107,255,0.25)',
                }}
              >
                Przejdź →
              </button>
            </div>
          )}
        </div>

        {/* Right: seller tools */}
        <div className="konfig-right-col">
          <SellerTools />
        </div>
      </div>

      {/* Mobile: sticky summary bottom bar */}
      <div className="konfig-summary-mobile" style={{
        display: 'none',
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '72px',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        boxShadow: '0 -4px 16px rgba(0,0,0,0.06)',
        padding: '0 20px',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 50,
      }}>
        <div>
          <div style={{ fontSize: '10px', color: 'var(--ink-4)', fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '.06em' }}>Łącznie</div>
          <div style={{ fontSize: '22px', fontWeight: 600, fontFamily: "'JetBrains Mono', monospace", color: 'var(--ink)', letterSpacing: '-0.02em' }}>
            {cfg.best ? `${cfg.best.total.toLocaleString('pl-PL')} zł` : '—'}
          </div>
        </div>
        <button style={{
          height: '44px',
          padding: '0 20px',
          borderRadius: 'var(--r-md)',
          border: 'none',
          background: 'var(--ink)',
          color: '#fff',
          fontSize: '14px',
          fontWeight: 500,
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}>
          Zapisz
        </button>
      </div>
    </div>
  )
}

const navBtnStyle: React.CSSProperties = {
  height: '36px',
  padding: '0 16px',
  borderRadius: 'var(--r-sm)',
  border: '1px solid var(--border-strong)',
  background: 'var(--surface)',
  color: 'var(--ink-2)',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'inherit',
}
