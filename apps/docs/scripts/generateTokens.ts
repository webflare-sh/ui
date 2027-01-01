import { mkdir, writeFile } from 'node:fs/promises'
import { flattenPreset } from '../../../scripts/tokens.ts'

const { preset } = process.env.WF_UI_DOCS_DEV === '1'
  ? await import('../../../packages/preset/src/index.ts')
  : await import('@webflare/ui/design-preset')

const tokens = flattenPreset(preset, { light: [], dark: ['_dark'] })
const entries = Object.entries(tokens).map(([path, token]) => ({ path, category: path.split('.')[0]!, ...token }))
const groups = Object.groupBy(entries, item => item.category === 'colors' && item.kind === 'token' ? 'palettes' : item.category)
for (const group of Object.values(groups)) {
  group?.sort((a, b) => Number.parseFloat(a.light) - Number.parseFloat(b.light)
    || a.path.localeCompare(b.path, 'en', { numeric: true }))
}

const dir = new URL('../.generated/', import.meta.url)
await mkdir(dir, { recursive: true })
await writeFile(new URL('tokens.json', dir), JSON.stringify(groups, null, 2))
