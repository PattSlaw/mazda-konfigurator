export interface Engine {
  id: string
  label: string
  name: string
  tag: string
  type: 'diesel' | 'phev' | 'mhev' | 'bev'
}

export interface Package {
  cost: number
  label: string
  availableIn: string[]
  unlocks: string[]
}

export interface Upholstery {
  id: string
  label: string
  note: string
  versionsAvailable: string[]
  swatchHex: string
  swatchBorderHex?: string
  pkgNeeded: string | null
}

export interface Feature {
  id: string
  label: string
  group: string
  ver: string
}

export interface Color {
  id: string
  name: string
  price: number
  metallic: boolean
  hex: string
  gradient?: string
  shine?: string
  borderHex?: string
}

export interface ModelData {
  model: string
  year: number
  versions: string[]
  versionNames: Record<string, string>
  prices: Record<string, Record<string, number | null>>
  engines: Engine[]
  native: Record<string, string[]>
  packages: Record<string, Package>
  upholstery: Upholstery[]
  features: Feature[]
  featureGroups: Array<{ label: string; featureIds: string[] }>
  colors: Color[]
  _stub?: boolean
}

export type ChipState = 'unselected' | 'selected' | 'native' | 'included' | 'disabled'

export interface ConfigOption {
  vid: string
  pkgs: Set<string>
  pkgCost: number
  base: number
  colorCost: number
  total: number
}

export interface ConfiguratorState {
  selEngine: string | null
  selUph: string | null
  selColor: string
  selFeats: Set<string>
  options: ConfigOption[]
  best: ConfigOption | null
  upsell: ConfigOption | null
  setEngine: (id: string) => void
  setUph: (id: string | null) => void
  setColor: (id: string) => void
  toggleFeat: (id: string) => void
  reset: () => void
  isNativeIn: (fid: string, vid: string) => boolean
  pkgUnlocking: (fid: string, vid: string) => string | null
  chipState: (fid: string) => ChipState
  uphDisabled: (uid: string) => boolean
  isFeatureReachable: (fid: string) => boolean
}
