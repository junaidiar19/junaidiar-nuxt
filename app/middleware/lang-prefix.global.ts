export default defineNuxtRouteMiddleware((to) => {
  if (to.path === '/en' || to.path.startsWith('/en/')) {
    const { setLang } = useLang()
    setLang('en')

    const targetPath = to.path.replace(/^\/en(?=\/|$)/, '') || '/'
    return navigateTo(
      {
        path: targetPath,
        query: to.query,
        hash: to.hash,
      },
      { replace: true },
    )
  }
})
