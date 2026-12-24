import { mkdir, writeFile } from 'node:fs/promises'
import { preset } from '@webflare/ui/design-preset'
import { flattenPreset } from '../../../scripts/tokens.ts'

const tokens = flattenPreset(preset, { light: [], dark: ['_dark'] })
const dir = new URL('../.generated/', import.meta.url)
await mkdir(dir, { recursive: true })
await writeFile(new URL('tokens.json', dir), JSON.stringify(tokens, null, 2))
