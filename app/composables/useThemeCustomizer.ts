export interface ColorThemePreset {
  id: string
  name: string
  primary: string
  primaryHover: string
  accent: string
  surface: string
  surfaceMuted: string
  ink: string
  inkMuted: string
}

export interface TypographyPreset {
  id: string
  name: string
  desc: string
  body: string
  heading: string
  editorial: string
}

export const COLOR_THEMES: ColorThemePreset[] = [
  {
    id: 'forest-amber',
    name: 'Forest & Amber',
    primary: '#11392D',
    primaryHover: '#0B281F',
    accent: '#F5C947',
    surface: '#FAF6EE',
    surfaceMuted: '#F1EAE0',
    ink: '#161B18',
    inkMuted: '#525B56',
  },
  {
    id: 'midnight-gold',
    name: 'Midnight & Gold',
    primary: '#1E293B',
    primaryHover: '#0F172A',
    accent: '#FBBF24',
    surface: '#F8FAFC',
    surfaceMuted: '#EEF2F6',
    ink: '#0F172A',
    inkMuted: '#475569',
  },
  {
    id: 'terracotta-sage',
    name: 'Terracotta & Sand',
    primary: '#8C3B2B',
    primaryHover: '#6E2C1F',
    accent: '#E8C56E',
    surface: '#FBF6F0',
    surfaceMuted: '#F2E9DF',
    ink: '#231917',
    inkMuted: '#63534F',
  },
  {
    id: 'oceanic-coral',
    name: 'Oceanic & Coral',
    primary: '#0F4C5C',
    primaryHover: '#093642',
    accent: '#FF9F68',
    surface: '#F4F9F9',
    surfaceMuted: '#E6F0F1',
    ink: '#102024',
    inkMuted: '#4A6066',
  },
  {
    id: 'espresso-cream',
    name: 'Espresso & Cream',
    primary: '#3B2820',
    primaryHover: '#291B15',
    accent: '#E5B769',
    surface: '#FAF5EF',
    surfaceMuted: '#EFE6DC',
    ink: '#1F1612',
    inkMuted: '#61524B',
  },
  {
    id: 'plum-mint',
    name: 'Royal Plum & Mint',
    primary: '#3B1D4A',
    primaryHover: '#291235',
    accent: '#6EE7B7',
    surface: '#FAF7FC',
    surfaceMuted: '#EFE9F5',
    ink: '#1B1321',
    inkMuted: '#5C4E66',
  },
  {
    id: 'cobalt-amber',
    name: 'Cobalt & Amber',
    primary: '#1E3A8A',
    primaryHover: '#172554',
    accent: '#F5C947',
    surface: '#F5F8FC',
    surfaceMuted: '#E9EFF8',
    ink: '#0F172A',
    inkMuted: '#475569',
  },
]

export const TYPOGRAPHY_PRESETS: TypographyPreset[] = [
  {
    id: 'editorial-tech',
    name: 'Editorial Tech',
    desc: 'Outfit + Plus Jakarta Sans + Instrument Serif',
    heading: "'Outfit', sans-serif",
    body: "'Plus Jakarta Sans', sans-serif",
    editorial: "'Instrument Serif', Georgia, serif",
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    desc: 'Space Grotesk + Inter + Newsreader',
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
    editorial: "'Newsreader', Georgia, serif",
  },
  {
    id: 'classic-studio',
    name: 'Classic Studio',
    desc: 'Syne + DM Sans + Playfair Display',
    heading: "'Syne', sans-serif",
    body: "'DM Sans', sans-serif",
    editorial: "'Playfair Display', Georgia, serif",
  },
  {
    id: 'georgia-editorial',
    name: 'Georgia Editorial',
    desc: 'Georgia + Inter',
    heading: "Georgia, 'Times New Roman', serif",
    body: "'Inter', sans-serif",
    editorial: "Georgia, 'Times New Roman', serif",
  },
  {
    id: 'editorial-clean',
    name: 'Editorial Clean',
    desc: 'Inter + Plus Jakarta Sans + Instrument Serif',
    heading: "'Inter', sans-serif",
    body: "'Plus Jakarta Sans', sans-serif",
    editorial: "'Instrument Serif', Georgia, serif",
  },
  {
    id: 'modern-editorial',
    name: 'Modern Editorial',
    desc: 'Poppins + DM Sans + Instrument Serif',
    heading: "'Poppins', sans-serif",
    body: "'DM Sans', sans-serif",
    editorial: "'Instrument Serif', Georgia, serif",
  },
]

const THEME_STORAGE_KEY = 'junaidi-theme-id'
const TYPO_STORAGE_KEY = 'junaidi-typo-id'

const DEFAULT_THEME_ID = 'cobalt-amber'
const DEFAULT_TYPO_ID = 'modern-editorial'

export function useThemeCustomizer() {
  const activeThemeId = useState('customizer-theme', () => DEFAULT_THEME_ID)
  const activeTypoId = useState('customizer-typo', () => DEFAULT_TYPO_ID)

  const applyTheme = (id: string) => {
    const preset = COLOR_THEMES.find(t => t.id === id) ?? COLOR_THEMES.find(t => t.id === DEFAULT_THEME_ID)!
    activeThemeId.value = preset.id

    if (!import.meta.client) return
    const root = document.documentElement.style
    root.setProperty('--color-brand-primary', preset.primary)
    root.setProperty('--color-brand-primary-hover', preset.primaryHover)
    root.setProperty('--color-brand-accent', preset.accent)
    root.setProperty('--color-brand-surface', preset.surface)
    root.setProperty('--color-brand-surface-muted', preset.surfaceMuted)
    root.setProperty('--color-brand-ink', preset.ink)
    root.setProperty('--color-brand-ink-muted', preset.inkMuted)
    localStorage.setItem(THEME_STORAGE_KEY, preset.id)
  }

  const applyTypography = (id: string) => {
    const preset = TYPOGRAPHY_PRESETS.find(t => t.id === id) ?? TYPOGRAPHY_PRESETS.find(t => t.id === DEFAULT_TYPO_ID)!
    activeTypoId.value = preset.id

    if (!import.meta.client) return
    const root = document.documentElement.style
    root.setProperty('--font-heading', preset.heading)
    root.setProperty('--font-body', preset.body)
    root.setProperty('--font-editorial', preset.editorial)
    localStorage.setItem(TYPO_STORAGE_KEY, preset.id)
  }

  const initFromStorage = () => {
    if (!import.meta.client) return
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    const savedTypo = localStorage.getItem(TYPO_STORAGE_KEY)
    if (savedTheme) applyTheme(savedTheme)
    if (savedTypo) applyTypography(savedTypo)
  }

  const resetAll = () => {
    applyTheme(DEFAULT_THEME_ID)
    applyTypography(DEFAULT_TYPO_ID)
  }

  return {
    themes: COLOR_THEMES,
    typographies: TYPOGRAPHY_PRESETS,
    activeThemeId,
    activeTypoId,
    applyTheme,
    applyTypography,
    initFromStorage,
    resetAll,
  }
}
