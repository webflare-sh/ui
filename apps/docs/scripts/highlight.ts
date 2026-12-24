import { readFile } from 'node:fs/promises'
import type { Plugin } from 'vite'
import { codeToHtml } from 'shiki'

// Keep the normal raw export and add the prerendered snippet beside it.
export const highlight: Plugin = {
  name: 'docs-highlight',
  enforce: 'pre',
  async load(id) {
    if (!/\/(?:app\/examples|snippets)\/.*\?raw$/.test(id)) return
    const path = id.slice(0, -4)
    this.addWatchFile(path)
    const source = await readFile(path, 'utf8')
    const lang = path.replace(/\.txt$/, '').split('.').pop()!
    const html = await codeToHtml(source.trimEnd(), {
      lang,
      themes: { light: 'github-light', dark: 'github-dark' },
    })
    return `const source = ${JSON.stringify(source)}
      export default source
      export const snippet = { source, lang: "${lang}", html: ${JSON.stringify(html)} }`
  },
}
