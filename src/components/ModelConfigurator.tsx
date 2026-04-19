import type { ModelData } from '../types/model'
import { useConfigurator } from '../hooks/useConfigurator'
import AppHeader from './layout/AppHeader'
import MobileBottomSheet from './layout/MobileBottomSheet'
import StepContainer from './layout/StepContainer'
import StepEngine from './steps/StepEngine'
import StepUpholstery from './steps/StepUpholstery'
import StepColor from './steps/StepColor'
import StepFeatures from './steps/StepFeatures'
import RecommendationPanel from './panel/RecommendationPanel'

interface Props {
  data: ModelData
}

export default function ModelConfigurator({ data }: Props) {
  const cfg = useConfigurator(data)

  const step2State = !cfg.selEngine ? 'pending' : cfg.selUph ? 'done' : 'active'
  const step3State = !cfg.selEngine ? 'pending' : 'active'
  const step4State = !cfg.selEngine ? 'pending' : 'active'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <AppHeader model={data.model} year={data.year} />

      <div className="konfig-layout">
        {/* Left: steps */}
        <div style={{ padding: '24px', paddingBottom: '80px' }}>
          <StepContainer number={1} label="Silnik i napęd" state={cfg.selEngine ? 'done' : 'active'}>
            <StepEngine
              engines={data.engines}
              selected={cfg.selEngine}
              onSelect={cfg.setEngine}
            />
          </StepContainer>

          <StepContainer
            number={2}
            label={<>Tapicerka <span style={{ fontWeight: 400, opacity: .5, fontSize: '10px', textTransform: 'none', letterSpacing: 0 }}>(opcjonalnie)</span></>}
            state={step2State}
          >
            {!cfg.selEngine ? (
              <div style={{ fontSize: '12px', color: 'var(--text-3)', fontStyle: 'italic' }}>Najpierw wybierz silnik.</div>
            ) : (
              <StepUpholstery
                upholsteries={data.upholstery}
                selected={cfg.selUph}
                uphDisabled={cfg.uphDisabled}
                onSelect={cfg.setUph}
              />
            )}
          </StepContainer>

          <StepContainer number={3} label="Kolor nadwozia" state={step3State}>
            {!cfg.selEngine ? (
              <div style={{ fontSize: '12px', color: 'var(--text-3)', fontStyle: 'italic' }}>Najpierw wybierz silnik.</div>
            ) : (
              <StepColor
                colors={data.colors}
                selected={cfg.selColor}
                onSelect={cfg.setColor}
              />
            )}
          </StepContainer>

          <StepContainer number={4} label="Wyposażenie dodatkowe" state={step4State}>
            {!cfg.selEngine ? (
              <div style={{ fontSize: '12px', color: 'var(--text-3)', fontStyle: 'italic' }}>Najpierw wybierz silnik.</div>
            ) : (
              <StepFeatures
                data={data}
                chipState={cfg.chipState}
                isFeatureReachable={cfg.isFeatureReachable}
                onToggle={cfg.toggleFeat}
              />
            )}
          </StepContainer>
        </div>

        {/* Right: recommendation panel (desktop) */}
        <div className="konfig-right">
          <RecommendationPanel
            best={cfg.best}
            upsell={cfg.upsell}
            data={data}
            selEngine={cfg.selEngine}
            selColor={cfg.selColor}
            onReset={cfg.reset}
          />
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <div className="konfig-mob-sheet">
        <MobileBottomSheet
          best={cfg.best}
          data={data}
          selEngine={cfg.selEngine}
          selColor={cfg.selColor}
        />
      </div>
    </div>
  )
}
