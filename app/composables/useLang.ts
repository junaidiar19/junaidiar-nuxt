import { computed } from 'vue'
import { en } from '~/locales/en'
import { id } from '~/locales/id'
import type { Locale, Localized, TranslationSchema } from '~/types/portfolio'

const DICTIONARIES: Record<Locale, TranslationSchema> = {
  en,
  id,
}

/**
 * SSR-safe language composable backed by Nuxt cookie (`app_lang`).
 */
export const useLang = () => {
  const lang = useCookie<Locale>('app_lang', {
    default: () => 'en',
    sameSite: 'lax',
  })

  const setLang = (value: Locale) => {
    lang.value = value
  }

  const t = computed<TranslationSchema>(() => DICTIONARIES[lang.value] ?? DICTIONARIES.en)

  const localize = <T>(value: Localized<T>): T => {
    return lang.value === 'id' ? value.id : value.en
  }

  return {
    lang,
    setLang,
    t,
    localize,
  }
}
