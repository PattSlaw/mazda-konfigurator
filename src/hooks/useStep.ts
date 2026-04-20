import { useState } from 'react'

export const STEPS = [
  { id: 1, label: 'Silnik' },
  { id: 2, label: 'Trim' },
  { id: 3, label: 'Wyposażenie' },
  { id: 4, label: 'Kolor' },
  { id: 5, label: 'Felgi' },
  { id: 6, label: 'Wnętrze' },
  { id: 7, label: 'Pakiety' },
  { id: 8, label: 'Finansowanie' },
] as const

export type StepId = typeof STEPS[number]['id']

export function useStep() {
  const [step, setStep] = useState<StepId>(1)

  const goTo = (s: StepId) => setStep(s)
  const next = () => setStep(s => Math.min(s + 1, STEPS.length) as StepId)
  const prev = () => setStep(s => Math.max(s - 1, 1) as StepId)

  return { step, goTo, next, prev }
}
