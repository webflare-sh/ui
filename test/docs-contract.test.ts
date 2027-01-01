/// <reference types="vite/client" />
import { globSync, readFileSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import ts from 'typescript'
import { carousel } from '@ui-sdk/core/carousel'
import * as library from '@webflare/ui'
import type { ApiPart, ComposableReference, Props } from '../apps/docs/app/api/types'
import { families, pages } from '../apps/docs/app/navigation'
import devConfig from '../apps/docs/panda.dev.config'
import { preset } from '../packages/preset/src'

const root = fileURLToPath(new URL('../', import.meta.url))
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

const modules = import.meta.glob<FamilyModule>(['../apps/docs/app/api/*.ts', '!../apps/docs/app/api/types.ts'], { eager: true })

const references = Object.entries(modules).map(([file, metadata]) => {
  const slug = basename(file, '.ts')
  const { composables = [], shared, ...exports } = metadata
  const [key, ...extra] = Object.keys(exports)
  if (!key || extra.length || !Array.isArray(exports[key])) {
    throw new Error(`Expected one component reference in ${file}`)
  }
  return { slug, key, parts: exports[key] as ApiPart[], shared, composables }
})

// Read the public instance type since production builds omit type-only required flags.
const entry = join(root, 'dist/index.d.ts')
const program = ts.createProgram([entry], { module: ts.ModuleKind.Preserve, strict: true, types: [] })
const checker = program.getTypeChecker()
const source = program.getSourceFile(entry)!
const api = checker.getTypeOfSymbol(checker.getSymbolAtLocation(source)!)

function publicProps(name: string) {
  const component = api.getProperty(name)
  const instance = component && checker.getTypeOfSymbol(component).getConstructSignatures()[0]?.getReturnType()
  const props = instance?.getProperty('$props')
  if (!props) throw new Error(`Missing public props for ${name}`)
  return checker.getTypeOfSymbol(props)
}

// CarouselRoot forwards these options to the SDK, which supplies the defaults.
const { page, slidesPerPage, align, orientation, interval } = carousel({ id: 'docs' }).get()
const carouselDefaults: Record<string, unknown> = { defaultPage: page, slidesPerPage, align, orientation, interval }

interface RuntimeProp {
  type?: unknown
  default?: unknown
}

function propDefault(component: string, key: string, prop: RuntimeProp) {
  let value = prop.default
  if (typeof value === 'function' && prop.type !== Function) value = value()
  // An explicit default of undefined opts out of Vue's absent Boolean cast.
  if (!('default' in prop) && [prop.type].flat().includes(Boolean)) value = false
  if (component === 'CarouselRoot' && value === undefined) value = carouselDefaults[key]
  if (value === undefined) return '—'
  return typeof value === 'string' ? value : JSON.stringify(value)
}

describe('docs development', () => {
  it('scans docs and component sources with the workspace preset', () => {
    expect(devConfig).not.toHaveProperty('designSystem')
    expect(devConfig.presets).toContain(preset)
    const files = globSync(devConfig.include, { cwd: join(root, 'apps/docs'), exclude: devConfig.exclude })
    expect(files).toContain('app/pages/components/list.vue')
    expect(files).toContain('../../packages/components/src/components/List/ListItem.vue')
    expect(files).toContain('../../packages/components/src/components/List/styles.ts')
  })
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
          props?: Record<string, RuntimeProp>
          emits?: string[]
        }
        if (!component.props) throw new Error(`Missing runtime props for ${part.name}`)
        const props = Object.keys(component.props).filter(key => key !== 'modelModifiers' && key !== 'openModifiers')
        expect(props, part.name).toContain('css')
        if (part.name === 'DialogRoot') expect(part.css).toEqual(expect.arrayContaining(['overlay', 'content']))
        else expect(part.css, part.name).toContain('root')

        const shared = part.props.modelValue ? doc.shared : undefined
        const documented = { ...shared, ...part.props }
        expect(Object.keys(documented).sort(), part.name).toEqual(props.sort())

        const declarations = publicProps(part.name)
        for (const [key, [, value, , required = false]] of Object.entries(documented)) {
          const label = `${part.name}.${key}`
          const declaration = declarations.getProperty(key)
          if (!declaration) throw new Error(`Missing public prop ${label}`)
          expect(required, `${label} required`).toBe(!(declaration.flags & ts.SymbolFlags.Optional))
          // Inherited values and generated IDs have no concrete prop default.
          const literal = value === 'context' || value === 'generated' ? '—' : value
          expect(literal, `${label} default`).toBe(propDefault(part.name, key, component.props[key]!))
        }

        // Button documents the native click listener alongside component events.
        const events = Object.keys(part.events ?? {}).filter(key => part.name !== 'Button' || key !== 'click')
        expect(events.sort(), part.name).toEqual([...(component.emits ?? [])].sort())
      }
    })
  }
})
