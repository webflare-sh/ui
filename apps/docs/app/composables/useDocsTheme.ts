export function useDocsTheme() {
  const dark = shallowRef(false)

  function apply(value: boolean) {
    dark.value = value
    const root = document.documentElement
    root.classList.toggle('dark', value)
    root.classList.toggle('light', !value)
  }

  function select(value: boolean | null) {
    const mode = value ? 'dark' : 'light'
    document.documentElement.dataset.theme = mode
    apply(Boolean(value))
    try {
      localStorage.setItem('webflare-ui-docs-theme', mode)
    }
    catch {
      // The document keeps the choice when storage is blocked.
    }
  }

  onMounted(() => {
    const root = document.documentElement
    dark.value = root.classList.contains('dark')
    const system = matchMedia('(prefers-color-scheme: dark)')
    function sync() {
      if (!root.dataset.theme) apply(system.matches)
    }
    sync()
    system.addEventListener('change', sync)
    onUnmounted(() => system.removeEventListener('change', sync))
  })

  return { dark, select }
}
