import { cpSync, existsSync, globSync, lstatSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(rootDir, 'dist')

function copyDirContents(from: string, to: string) {
  if (!existsSync(from)) {
    throw new Error(`Missing build output: ${from}`)
  }

  mkdirSync(to, { recursive: true })

  for (const name of readdirSync(from)) {
    const src = join(from, name)
    const dest = join(to, name)
    rmSync(dest, { recursive: true, force: true })
    cpSync(src, dest, { recursive: true })
  }
}

function removeMatching(dir: string, shouldRemove: (name: string, absolutePath: string) => boolean) {
  if (!existsSync(dir)) {
    return
  }

  for (const name of readdirSync(dir)) {
    const absolutePath = join(dir, name)
    const stats = lstatSync(absolutePath)

    if (stats.isSymbolicLink()) {
      if (shouldRemove(name, absolutePath)) {
        rmSync(absolutePath)
      }
      continue
    }

    if (stats.isDirectory()) {
      removeMatching(absolutePath, shouldRemove)
      if (readdirSync(absolutePath).length === 0) {
        rmSync(absolutePath, { recursive: true })
      }
      continue
    }

    if (shouldRemove(name, absolutePath)) {
      rmSync(absolutePath)
    }
  }
}

const componentsDir = join(rootDir, 'packages/components/dist')
copyDirContents(componentsDir, distDir)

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

copyDirContents(join(rootDir, 'packages/preset/dist'), join(distDir, 'preset'))

const nuxtDist = join(rootDir, 'packages/nuxt/dist')
if (existsSync(nuxtDist)) {
  copyDirContents(nuxtDist, join(distDir, 'nuxt'))
}

removeMatching(distDir, (name, absolutePath) => {
  if (name.endsWith('.d.ts.map')) {
    return true
  }
  return absolutePath.endsWith(join('nuxt', 'runtime', 'server', 'tsconfig.json'))
})
