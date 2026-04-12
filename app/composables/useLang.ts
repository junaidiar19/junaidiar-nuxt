export const useLang = () => {
  const lang = useState<'id' | 'en'>('lang', () => {
    if (import.meta.client) {
      return (localStorage.getItem('app_lang') as 'id' | 'en') || 'en'
    }
    return 'en'
  })

  const setLang = (value: 'id' | 'en') => {
    lang.value = value
    if (import.meta.client) {
      localStorage.setItem('app_lang', value)
    }
  }

  return { lang, setLang }
}
