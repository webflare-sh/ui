import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { gzipSync } from 'node:zlib'
import type { Rolldown } from 'vite'
import { expect, it } from 'vitest'

// Resolve Vite's own Rolldown dependency even with isolated workspace installs.
const vite = createRequire(import.meta.resolve('vite'))
const { build }: typeof Rolldown = await import(pathToFileURL(vite.resolve('rolldown')).href)

// Build each entry separately so shared chunks can't hide the cost of a single import.
async function measure(name: string, source: string, binding: string) {
  const entry = 'virtual:consumer'
  const result = await build({
    input: entry,
    external: ['vue'],
    write: false,
    output: { format: 'es', minify: true },
    plugins: [{
      name: 'consumer-entry',
      resolveId: id => id === entry ? entry : null,
      load: id => id === entry ? `export { ${binding} as default } from '${source}'` : null,
    }],
  })
  const js = result.output.map(chunk => chunk.type === 'chunk' ? chunk.code : '').join('')
  const bytes = Buffer.byteLength(js)
  const gzip = gzipSync(js).length
  process.stdout.write(`${name} from ${source} — ${bytes} B minified, ${gzip} B gzip\n`)
  return { bytes, gzip }
}

it.each([
  { name: 'Button', leaf: 'default', min: 40_000, max: 80_000, maxGzip: 30_000 },
  { name: 'CardRoot', leaf: 'default', min: 15_000, max: 40_000, maxGzip: 15_000 },
  { name: 'useFormData', leaf: 'useFormData', min: 100, max: 1_000, maxGzip: 600 },
])('$name tree-shakes from the package root', async ({ name, leaf, min, max, maxGzip }) => {
  const root = await measure(name, '@webflare/ui', name)
  const direct = await measure(name, `@webflare/ui/vue/${name}`, leaf)
  for (const size of [root, direct]) {
    expect(size.bytes).toBeGreaterThan(min)
    expect(size.bytes).toBeLessThan(max)
    expect(size.gzip).toBeLessThan(maxGzip)
  }
  expect(root.bytes).toBeLessThan(direct.bytes * 1.1 + 100)
  expect(root.gzip).toBeLessThan(direct.gzip * 1.1 + 100)
})
