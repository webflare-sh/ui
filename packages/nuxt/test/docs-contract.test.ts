import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'
import ts from 'typescript'
import * as library from '@webflare/ui'
import type { ApiPart, ComposableReference, Props } from '../../../apps/docs/app/api/types'

const root = fileURLToPath(new URL('../../../', import.meta.url))
const app = join(root, 'apps/docs/app')
const entries = JSON.parse(readFileSync(join(root, 'dist/nuxt-entries.json'), 'utf8')) as {
  components: Record<string, string>
  composables: string[]
}

interface FamilyModule {
  shared?: Props
  composables?: ComposableReference
  [key: string]: ApiPart[] | Props | ComposableReference | undefined
}

// Transpile the metadata here instead of letting Vite load it, because Vite
// resolves the docs tsconfig and fails on a clean checkout before `nuxt prepare`.
const tempDir = mkdtempSync(join(tmpdir(), 'docs-contract-'))
const modules: Record<string, FamilyModule> = {}
const apiDir = join(app, 'api')
for (const file of readdirSync(apiDir).filter(name => name.endsWith('.ts') && name !== 'types.ts').sort()) {
  const output = join(tempDir, file.replace(/\.ts$/, '.mjs'))
  writeFileSync(output, ts.transpileModule(readFileSync(join(apiDir, file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext } }).outputText)
  modules[file] = await import(pathToFileURL(output).href) as FamilyModule
}
const navigationOutput = join(tempDir, 'navigation.mjs')
writeFileSync(navigationOutput, ts.transpileModule(readFileSync(join(app, 'navigation.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ESNext } }).outputText)
const { families, pages } = await import(pathToFileURL(navigationOutput).href) as typeof import('../../../apps/docs/app/navigation')
rmSync(tempDir, { recursive: true, force: true })

const references = Object.entries(modules).map(([file, metadata]) => {
  const slug = basename(file, '.ts')
  const { composables = [], shared, ...exports } = metadata
  const [key, ...extra] = Object.keys(exports)
  if (!key || extra.length || !Array.isArray(exports[key])) {
    throw new Error(`Expected one component reference in ${file}`)
  }
  return { slug, key, parts: exports[key] as ApiPart[], shared, composables }
})

describe('documentation inventory', () => {
  it('maps every page and API file to exactly one navigation entry', () => {
    const routes = readdirSync(join(app, 'pages'), { recursive: true, encoding: 'utf8' })
      .filter(file => file.endsWith('.vue'))
      .map(file => '/' + file.replaceAll('\\', '/').replace(/(^|\/)index\.vue$/, '').replace(/\.vue$/, ''))
    expect(['/', ...pages.map(page => page.path)].sort()).toEqual(routes.sort())

    const paths = families.map(family => family.path)
    expect(paths).toEqual(references.map(({ slug }) => `/components/${slug}`).sort())
    expect(paths).toEqual(pages.filter(page => page.path.startsWith('/components/')).map(page => page.path))
    expect(new Set(families.map(family => family.title)).size).toBe(paths.length)
  })

  it('documents every published component and composable exactly once', () => {
    const components = references.flatMap(doc => doc.parts.map(part => part.name))
    const composables = references.flatMap(doc => doc.composables.map(entry => entry.name))
    expect(components.sort()).toEqual(Object.keys(entries.components).sort())
    expect(composables.sort()).toEqual([...entries.composables].sort())
  })

  for (const doc of references) {
    it(`renders the ${doc.slug} reference and matches its public API`, () => {
      const page = readFileSync(join(app, 'pages/components', doc.slug + '.vue'), 'utf8')
      expect(doc.parts.length).toBeGreaterThan(0)
      expect(page).toContain(`from '~/api/${doc.slug}'`)
      expect(page).toContain(`:parts="${doc.key}"`)
      if (doc.composables.length) expect(page).toContain(':composables="composables"')
      if (doc.shared) expect(page).toContain(':shared="shared"')

      const family = doc.slug.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())
      for (const entry of doc.composables) {
        expect(entry.name.startsWith('use' + family)).toBe(true)
        expect(Object.keys(entry.returns).length).toBeGreaterThan(0)
      }
      for (const part of doc.parts) {
        expect(part.name.startsWith(family)).toBe(true)
        const component = library[part.name as keyof typeof library] as {
          props?: Record<string, unknown>
          emits?: string[]
        }
        const props = Object.keys(component.props ?? {}).filter(key => key !== 'modelModifiers' && key !== 'openModifiers')
        expect(props, part.name).toContain('css')
        if (part.name === 'DialogRoot') expect(part.css).toEqual(expect.arrayContaining(['overlay', 'content']))
        else expect(part.css, part.name).toContain('root')

        const shared = part.props.modelValue ? doc.shared : undefined
        expect(Object.keys({ ...shared, ...part.props }).sort(), part.name).toEqual(props.sort())

        // Button documents the native click listener alongside component events.
        const events = Object.keys(part.events ?? {}).filter(key => part.name !== 'Button' || key !== 'click')
        expect(events.sort(), part.name).toEqual([...(component.emits ?? [])].sort())
      }
    })
  }
})
