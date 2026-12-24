import { cpSync, globSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(rootDir, 'dist')
const componentsDir = join(rootDir, 'packages/components/dist')
const presetDir = join(rootDir, 'packages/preset/dist')
const nuxtDir = join(rootDir, 'packages/nuxt/dist')

function requireOutput(dir: string, files: string[]) {
  for (const file of files) {
    const path = join(dir, file)
    if (!statSync(path, { throwIfNoEntry: false })?.isFile()) {
      throw new Error(`Missing build output: ${path}. Run bun run build to rebuild all workspaces.`)
    }
  }
}

requireOutput(componentsDir, ['index.js', 'index.d.ts', 'resolver.js', 'resolver.d.ts', 'nuxt-entries.json', 'style.css'])
requireOutput(presetDir, ['index.js', 'index.d.ts'])
requireOutput(nuxtDir, ['module.mjs', 'module.d.mts', 'module.json', 'types.d.mts'])

rmSync(distDir, { recursive: true, force: true })
cpSync(componentsDir, distDir, { recursive: true })
cpSync(presetDir, join(distDir, 'preset'), { recursive: true })
cpSync(nuxtDir, join(distDir, 'nuxt'), { recursive: true })

// Inferred recipe types point back to the component workspace's Panda output.
// Vite maps runtime imports only, so map the declaration imports here as well.
for (const file of globSync('**/*.d.ts', { cwd: componentsDir })) {
  const path = join(distDir, file)
  const source = readFileSync(path, 'utf8')
  const published = source.replace(/import\((['"])(?:\.\.\/)+styled-system\/types\1\)/g, 'import("@webflare/ui/types")')
  if (published !== source) {
    writeFileSync(path, published)
  }
}
