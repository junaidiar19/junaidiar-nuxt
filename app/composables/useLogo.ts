export type LogoVariantId = 'face-replica' | 'monogram-j' | 'code-mark' | 'minimal-signature'

export interface LogoOption {
  id: LogoVariantId
  name: string
  tagline: string
  isDefault?: boolean
}

const STORAGE_KEY = 'app_logo_variant'
const DEFAULT_LOGO_ID: LogoVariantId = 'face-replica'

export const LOGO_OPTIONS: LogoOption[] = [
  {
    id: 'face-replica',
    name: 'Vector Face Replica',
    tagline: 'Ilustrasi wajah personal yang akrab & langsung dikenali.',
    isDefault: true,
  },
  {
    id: 'monogram-j',
    name: 'Monogram "J."',
    tagline: 'Inisial tegas editorial di dalam badge rounded dengan titik aksen.',
  },
  {
    id: 'code-mark',
    name: 'Geometric Code Mark',
    tagline: 'Ikon bracket geometris clean yang merepresentasikan engineering.',
  },
  {
    id: 'minimal-signature',
    name: 'Minimal Signature',
    tagline: 'Wordmark bersih tanpa box ikon, fokus ke tipografi & aksen garis.',
  },
]

const isValidLogoId = (value: string | null): value is LogoVariantId => {
  return LOGO_OPTIONS.some(opt => opt.id === value)
}

export const useLogo = () => {
  const activeLogoId = useState<LogoVariantId>('app-logo-variant', () => DEFAULT_LOGO_ID)
  const initialized = useState<boolean>('app-logo-initialized', () => false)

  const initLogoFromStorage = () => {
    if (!import.meta.client || initialized.value) return
    initialized.value = true
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (isValidLogoId(saved)) {
        activeLogoId.value = saved
      }
    }
    catch {
      // ignore storage errors in restricted environments
    }
  }

  const selectLogo = (id: LogoVariantId) => {
    activeLogoId.value = id
    if (import.meta.client) {
      try {
        window.localStorage.setItem(STORAGE_KEY, id)
      }
      catch {
        // ignore storage errors
      }
    }
  }

  const resetLogo = () => {
    selectLogo(DEFAULT_LOGO_ID)
  }

  return {
    logoOptions: LOGO_OPTIONS,
    activeLogoId,
    defaultLogoId: DEFAULT_LOGO_ID,
    initLogoFromStorage,
    selectLogo,
    resetLogo,
  }
}
