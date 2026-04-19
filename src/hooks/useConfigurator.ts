import { useState, useMemo, useCallback } from 'react'
import type { ModelData, ConfigOption, ConfiguratorState, ChipState } from '../types/model'

export function useConfigurator(data: ModelData): ConfiguratorState {
  const [selEngine, setEngineState] = useState<string | null>(null)
  const [selUph, setUphState] = useState<string | null>(null)
  const [selColor, setColorState] = useState<string>(data.colors[0]?.id ?? '')
  const [selFeats, setSelFeats] = useState<Set<string>>(new Set())

  const isNativeIn = useCallback((fid: string, vid: string): boolean => {
    return (data.native[vid] ?? []).includes(fid)
  }, [data.native])

  const pkgUnlocking = useCallback((fid: string, vid: string): string | null => {
    for (const [pid, pkg] of Object.entries(data.packages)) {
      if (pkg.availableIn.includes(vid) && pkg.unlocks.includes(fid)) return pid
    }
    return null
  }, [data.packages])

  const versionsForUph = useCallback((uphId: string | null): string[] => {
    if (!uphId) return data.versions
    const uph = data.upholstery.find(u => u.id === uphId)
    return uph ? uph.versionsAvailable : data.versions
  }, [data.upholstery, data.versions])

  const pkgsFor = useCallback((vid: string, feats: string[], uphId: string | null): Set<string> | null => {
    const needed = new Set<string>()
    // Upholstery package requirement
    if (uphId) {
      const uph = data.upholstery.find(u => u.id === uphId)
      if (uph?.pkgNeeded && uph.versionsAvailable.includes(vid)) {
        needed.add(uph.pkgNeeded)
      }
    }
    for (const fid of feats) {
      if (isNativeIn(fid, vid)) continue
      const pid = pkgUnlocking(fid, vid)
      if (pid) needed.add(pid)
      else return null
    }
    return needed
  }, [data.upholstery, isNativeIn, pkgUnlocking])

  const colorCost = useMemo(() => {
    return data.colors.find(c => c.id === selColor)?.price ?? 0
  }, [data.colors, selColor])

  const options = useMemo((): ConfigOption[] => {
    const feats = Array.from(selFeats)
    const allowed = versionsForUph(selUph)
    const opts: ConfigOption[] = []
    for (const vid of allowed) {
      if (selEngine && !data.prices[selEngine]?.[vid]) continue
      const pkgs = pkgsFor(vid, feats, selUph)
      if (pkgs === null) continue
      const pkgCost = [...pkgs].reduce((s, p) => s + (data.packages[p]?.cost ?? 0), 0)
      const base = selEngine ? (data.prices[selEngine][vid] ?? 0) : 0
      opts.push({ vid, pkgs, pkgCost, base, colorCost, total: base + pkgCost + colorCost })
    }
    return opts.sort((a, b) => a.total - b.total)
  }, [selEngine, selUph, selFeats, colorCost, data.prices, data.packages, data.versions, versionsForUph, pkgsFor])

  const best = options[0] ?? null

  const upsell = useMemo((): ConfigOption | null => {
    if (!best) return null
    const bestIdx = data.versions.indexOf(best.vid)
    return options.find(o =>
      o.pkgs.size === 0 &&
      data.versions.indexOf(o.vid) > bestIdx &&
      (!selEngine || o.base > 0)
    ) ?? null
  }, [options, best, data.versions, selEngine])

  const chipState = useCallback((fid: string): ChipState => {
    if (selFeats.has(fid)) return 'selected'
    if (!best) return 'unselected'
    if (isNativeIn(fid, best.vid)) return 'native'
    const pid = pkgUnlocking(fid, best.vid)
    if (pid && best.pkgs.has(pid)) return 'included'
    return 'unselected'
  }, [selFeats, best, isNativeIn, pkgUnlocking])

  const uphDisabled = useCallback((uid: string): boolean => {
    if (!selEngine) return false
    const uph = data.upholstery.find(u => u.id === uid)
    if (!uph) return true
    return !uph.versionsAvailable.some(v => data.prices[selEngine]?.[v])
  }, [selEngine, data.upholstery, data.prices])

  const isFeatureReachable = useCallback((fid: string): boolean => {
    const allowed = versionsForUph(selUph)
    return allowed.some(vid => {
      if (selEngine && !data.prices[selEngine]?.[vid]) return false
      return isNativeIn(fid, vid) || pkgUnlocking(fid, vid) !== null
    })
  }, [selUph, selEngine, data.prices, versionsForUph, isNativeIn, pkgUnlocking])

  const setEngine = useCallback((id: string) => {
    setEngineState(id)
    setUphState(null)
    setSelFeats(new Set())
  }, [])

  const setUph = useCallback((id: string | null) => {
    setUphState(id)
    setSelFeats(new Set())
  }, [])

  const setColor = useCallback((id: string) => {
    setColorState(id)
  }, [])

  const toggleFeat = useCallback((id: string) => {
    setSelFeats(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setEngineState(null)
    setUphState(null)
    setColorState(data.colors[0]?.id ?? '')
    setSelFeats(new Set())
  }, [data.colors])

  return {
    selEngine, selUph, selColor, selFeats,
    options, best, upsell,
    setEngine, setUph, setColor, toggleFeat, reset,
    isNativeIn, pkgUnlocking, chipState, uphDisabled, isFeatureReachable,
  }
}
