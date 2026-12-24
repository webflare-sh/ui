import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import { afterAll, beforeAll, describe, it, expect } from 'vitest'

const styleCssPath = fileURLToPath(new URL('../../../dist/style.css', import.meta.url))
const pandaLibPath = fileURLToPath(new URL('../../../dist/panda/lib.json', import.meta.url))
const pandaBuildinfoPath = fileURLToPath(new URL('../../../dist/panda/buildinfo.json', import.meta.url))
const rootDir = fileURLToPath(new URL('../../..', import.meta.url))
const rootPackagePath = join(rootDir, 'package.json')
const consumerFixture = fileURLToPath(new URL('./fixtures/consumer', import.meta.url))

function libFallbackInTarball(file: string, packedFiles: string[]): boolean {
  const packed = new Set(packedFiles)
  const normalized = file.replace(/^\.\//, '')
  const exact = [
    `package/${normalized}`,
    `package/dist/${normalized}`,
    `package/dist/panda/${normalized}`,
  ]
  if (!file.includes('*')) {
    return exact.some(path => packed.has(path))
  }

  return packedFiles.some((entry) => {
    if (!entry.startsWith('package/dist/')) {
      return false
    }
    return entry.endsWith('.js') || entry.endsWith('.mjs')
  })
}

function readBuiltVueModule(entryName: string, format: 'js' | 'cjs' = 'js'): string {
  const entryDir = join(rootDir, 'dist/vue')
  const entry = readFileSync(join(entryDir, `${entryName}.${format}`), 'utf8')
  const parts = [entry]

  for (const match of entry.matchAll(/(?:from\s+|require\()["'](\.\.?\/[^"']+)["']/g)) {
    const specifier = match[1]
    if (!specifier) {
      continue
    }
    parts.push(readFileSync(join(entryDir, specifier), 'utf8'))
  }

  return parts.join('\n')
}

describe('consumer styling contract', () => {
  it('ships a panda lib manifest for designSystem consumers', () => {
    const manifest = JSON.parse(readFileSync(pandaLibPath, 'utf8')) as {
      name?: string
      schemaVersion?: number
      buildInfo?: string
      preset?: string
      files?: string[]
    }
    const buildinfo = JSON.parse(readFileSync(pandaBuildinfoPath, 'utf8')) as {
      atoms?: unknown[]
      styles?: { atomic?: unknown[] }
    }

    expect(manifest.name).toBe('@webflare/ui')
    expect(manifest.schemaVersion).toBe(1)
    expect(manifest.buildInfo).toBe('./buildinfo.json')
    expect(manifest.preset).toBe('./preset.mjs')
    expect(manifest.files?.length).toBeGreaterThan(0)
    expect(existsSync(join(rootDir, 'dist/panda/preset.mjs'))).toBe(true)

    const presetSource = readFileSync(join(rootDir, 'dist/panda/preset.mjs'), 'utf8')
    expect(presetSource).not.toMatch(/from\s+["']@pandacss\/preset-base["']/)
    expect(presetSource).not.toMatch(/presets:\s*\[\s*["']@pandacss\/preset-base["']/)

    const atomCount = buildinfo.atoms?.length ?? buildinfo.styles?.atomic?.length ?? 0
    expect(atomCount).toBeGreaterThan(0)
  })

  it('ships icon CSS only, not compiled Panda styles or preflight', () => {
    const css = readFileSync(styleCssPath, 'utf8')

    expect(css).toBe(readFileSync(join(rootDir, 'packages/components/dist/style.css'), 'utf8'))
    expect(css).toContain('.icon')
    expect(css).not.toContain('ui-sdk')
    expect(css).not.toContain('@layer reset')
    expect(css).not.toContain('@layer tokens')
    expect(css).not.toContain('@layer recipes')
    expect(css).not.toContain('@layer utilities')
  })
})

describe('published package contract', () => {
  const pkg = JSON.parse(readFileSync(rootPackagePath, 'utf8')) as {
    dependencies?: Record<string, string>
    devDependencies: Record<string, string>
    peerDependencies: Record<string, string>
    peerDependenciesMeta?: Record<string, { optional?: boolean }>
    workspaces: string[]
    files: string[]
    exports: Record<string, unknown>
  }

  it('does not install @nuxt/kit for Vue-only consumers', () => {
    expect(pkg.peerDependenciesMeta?.nuxt?.optional).toBe(true)
    expect(pkg.dependencies?.['@nuxt/kit']).toBeUndefined()
    expect(pkg.peerDependencies['@nuxt/kit']).toBeDefined()
    expect(pkg.peerDependenciesMeta?.['@nuxt/kit']?.optional).toBe(true)
  })

  it('declares required Vue peers', () => {
    for (const peer of ['@ui-sdk/vue', '@ui-sdk/core']) {
      expect(pkg.peerDependencies[peer]).toBe('0.1.0-beta.26')
      expect(pkg.peerDependenciesMeta?.[peer]?.optional).toBeUndefined()
    }
    expect(pkg.peerDependencies.vue).toBeDefined()
    for (const dependencies of [pkg.peerDependencies, pkg.devDependencies, pkg.dependencies]) {
      expect(dependencies?.['reka-ui']).toBeUndefined()
    }
    expect(pkg.peerDependencies['@pandacss/dev']).toBeDefined()
    expect(pkg.peerDependencies['@pandacss/preset-base']).toBeUndefined()
    expect(pkg.dependencies?.['@pandacss/preset-base']).toMatch(/^\^2\.8/)
    expect(pkg.peerDependenciesMeta?.vue?.optional).toBeUndefined()
    expect(pkg.peerDependenciesMeta?.['@pandacss/dev']?.optional).toBeUndefined()
  })

  it('accepts TypeScript 5.9 and 6 as an optional peer', () => {
    expect(pkg.peerDependencies.typescript).toBe('^5.9.3 || ^6.0.0')
    expect(pkg.peerDependenciesMeta?.typescript?.optional).toBe(true)
  })

  it('keeps private workspace packages out of Nuxt dependencies', () => {
    const nuxtPkg = JSON.parse(readFileSync(join(rootDir, 'packages/nuxt/package.json'), 'utf8'))
    expect(nuxtPkg.dependencies?.['@webflare/design-preset']).toBeUndefined()
    expect(nuxtPkg.dependencies?.['@webflare/ui-components']).toBeUndefined()
  })

  it('playground dogfoods designSystem: \'@webflare/ui\'', () => {
    const pandaConfig = readFileSync(
      join(rootDir, 'packages/nuxt/playground/panda.config.ts'),
      'utf8',
    )
    const rootPandaConfig = readFileSync(join(rootDir, 'panda.config.ts'), 'utf8')

    expect(pandaConfig).toContain('designSystem: \'@webflare/ui\'')
    expect(pandaConfig).not.toContain('presets:')
    expect(pandaConfig).not.toContain('@webflare/ui/panda.buildinfo.json')
    expect(pandaConfig).not.toContain('@webflare/ui/design-preset')
    expect(pandaConfig).not.toContain('@webflare/ui/preset')
    expect(pandaConfig).not.toContain('require.resolve')
    expect(pandaConfig).not.toContain('@webflare/design-preset')
    expect(pandaConfig).not.toContain('node_modules/@webflare/ui/dist/panda.buildinfo.json')

    expect(rootPandaConfig).toContain('outdir: \'dist/styled-system\'')
    expect(rootPandaConfig).toContain('./packages/preset/src/index.ts')
    expect(rootPandaConfig).not.toContain('designSystem:')
  })

  it('keeps docs private and consumes the public module and design system', () => {
    const read = (file: string) => readFileSync(join(rootDir, 'apps/docs', file), 'utf8')
    expect(pkg.workspaces).toContain('apps/*')
    expect(JSON.parse(read('package.json'))).toMatchObject({ name: '@webflare/ui-docs', private: true })
    expect(read('nuxt.config.ts')).toContain('\'@webflare/ui/nuxt\'')
    const panda = read('panda.config.ts')
    expect(panda).toContain('designSystem: \'@webflare/ui\'')
    expect(panda).toContain('osDark: \'.dark &, .dark&\'')
    expect(panda).not.toMatch(/presets:|buildinfo|@webflare\/ui\//)
  })

  it('resolves Nuxt vue entries through public package exports', () => {
    const moduleSrc = readFileSync(join(rootDir, 'packages/nuxt/src/module.ts'), 'utf8')

    expect(pkg.exports['./nuxt-entries.json']).toBe('./dist/nuxt-entries.json')
    expect(pkg.exports['./vue/*']).toEqual({
      types: './dist/vue/*.d.ts',
      import: './dist/vue/*.js',
      require: './dist/vue/*.cjs',
      default: './dist/vue/*.js',
    })
    expect(pkg.exports['.']).toEqual({
      types: './dist/index.d.ts',
      import: './dist/index.js',
      require: './dist/index.cjs',
    })
    expect(pkg.exports['./design-preset']).toEqual({
      types: './dist/preset/index.d.ts',
      import: './dist/preset/index.js',
      require: './dist/preset/index.cjs',
    })
    expect(pkg.exports['./nuxt']).toEqual({
      types: './dist/nuxt/types.d.mts',
      import: './dist/nuxt/module.mjs',
      default: './dist/nuxt/module.mjs',
    })
    expect(pkg.exports['./preset']).toEqual({
      types: './dist/preset/index.d.ts',
      import: './dist/preset/index.js',
      require: './dist/preset/index.cjs',
    })
    expect(pkg.exports['./resolver']).toEqual({
      types: './dist/resolver.d.ts',
      import: './dist/resolver.js',
      require: './dist/resolver.cjs',
    })
    expect(pkg.exports['./panda.buildinfo.json']).toBeUndefined()
    expect(pkg.exports['./panda/*']).toBe('./dist/panda/*')
    expect(pkg.exports['./css']).toBeDefined()
    expect(moduleSrc).toContain('@webflare/ui/nuxt-entries.json')
    expect(moduleSrc).toContain('filePath: \'@webflare/ui\'')
    expect(moduleSrc).toContain('from: \'@webflare/ui\'')
    expect(moduleSrc).not.toContain('@webflare/ui/vue/')
    expect(moduleSrc).toContain('@webflare/ui/panda/lib.json')
    expect(moduleSrc).not.toContain('@webflare/ui/panda.buildinfo.json')
    expect(moduleSrc).toContain('warnIfPandaSetupLooksMissing')
    expect(moduleSrc).toContain('@pandacss/dev/postcss')
    expect(moduleSrc).not.toContain('findFileFromModule')
    expect(moduleSrc).not.toContain('packages/components/dist/nuxt-entries.json')
  })

  it('keeps UI SDK external in both component formats', () => {
    for (const [entry, primitive] of [['Button', 'button'], ['CarouselRoot', 'carousel'], ['ProgressRoot', 'progress']] as const) {
      expect(readBuiltVueModule(entry)).toContain(`from "@ui-sdk/vue/${primitive}"`)
      expect(readBuiltVueModule(entry, 'cjs')).toContain(`require("@ui-sdk/vue/${primitive}")`)
    }
  })

  it('emits per-component Vue entries for Nuxt auto-imports', () => {
    const buttonPath = join(rootDir, 'dist/vue/Button.js')
    const accordionPath = join(rootDir, 'dist/vue/AccordionRoot.js')
    const entriesPath = join(rootDir, 'dist/nuxt-entries.json')

    expect(existsSync(buttonPath)).toBe(true)
    expect(existsSync(accordionPath)).toBe(true)
    expect(existsSync(entriesPath)).toBe(true)
    const buttonJs = readFileSync(buttonPath, 'utf8')
    const buttonModule = readBuiltVueModule('Button')
    expect(buttonJs).not.toContain('AccordionRoot')
    expect(buttonModule).toContain('@webflare/ui/css')
    expect(buttonModule).not.toContain('styled-system/')

    const entries = JSON.parse(readFileSync(entriesPath, 'utf8')) as {
      components: Record<string, string>
    }
    expect(entries.components.Button).toBe('Button')
    expect(entries.components.AlertRoot).toBe('AlertRoot')
    expect(entries.components.BadgeRoot).toBe('BadgeRoot')
    expect(entries.components.TabRoot).toBe('TabRoot')
    expect(entries.components.Alert).toBeUndefined()
    expect(entries.components.Badge).toBeUndefined()
    expect(entries.components.Tab).toBeUndefined()

    expect(existsSync(join(rootDir, 'dist/vue/AlertRoot.js'))).toBe(true)
    expect(existsSync(join(rootDir, 'dist/vue/Alert.js'))).toBe(false)
    expect(existsSync(join(rootDir, 'dist/vue/BadgeRoot.js'))).toBe(true)
    expect(existsSync(join(rootDir, 'dist/vue/Badge.js'))).toBe(false)
    expect(existsSync(join(rootDir, 'dist/vue/TabRoot.js'))).toBe(true)
    expect(existsSync(join(rootDir, 'dist/vue/Tab.js'))).toBe(false)
  })

  it('ships TypeScript types for Nuxt vue entries', () => {
    const entries = JSON.parse(readFileSync(join(rootDir, 'dist/nuxt-entries.json'), 'utf8')) as {
      components: Record<string, string>
      composables: string[]
    }
    for (const entry of Object.values(entries.components)) {
      expect(existsSync(join(rootDir, 'dist/vue', `${entry}.d.ts`))).toBe(true)
    }
    for (const name of entries.composables) {
      expect(existsSync(join(rootDir, 'dist/vue', `${name}.d.ts`))).toBe(true)
    }

    const require = createRequire(import.meta.url)
    expect(require.resolve('@webflare/ui/vue/Button')).toMatch(/dist\/vue\/Button\.cjs$/)
  })

  it('typechecks the entire public declaration graph with strict consumer settings', () => {
    const entry = join(rootDir, 'dist/index.d.ts')
    const program = ts.createProgram([entry], {
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ESNext,
      types: [],
      strict: true,
      noUncheckedSideEffectImports: true,
      skipLibCheck: false,
      noEmit: true,
    })
    const diagnostics = ts.getPreEmitDiagnostics(program)
    const host = ts.createCompilerHost(program.getCompilerOptions())
    expect(diagnostics, ts.formatDiagnostics(diagnostics, host)).toHaveLength(0)

    const checker = program.getTypeChecker()
    const module = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!
    const names = checker.getExportsOfModule(module).map(symbol => symbol.name)
    expect(names).toEqual(expect.arrayContaining([
      'FieldOption', 'Alert', 'AlertRoot', 'Badge', 'BadgeRoot', 'Tab', 'TabRoot',
    ]))
    for (const name of ['Control', 'ControlInput', 'ControlSize', 'fieldContextKey', 'WfUI', 'default']) {
      expect(names).not.toContain(name)
    }
  }, 30_000)

  it('resolves compiled ESM components from the repository root under Bun', () => {
    const source = readFileSync(join(consumerFixture, 'exports.mjs'), 'utf8')
    execFileSync('bun', ['-e', source], { cwd: rootDir })
  })

  it('does not minify vue lib identifiers that collide with Vue auto-imports', () => {
    const heroLead = readBuiltVueModule('HeroLead')
    expect(heroLead).toContain('defineComponent')
    expect(heroLead).not.toMatch(/\bh\s*=/)
  })

  it('publishes from GitHub Actions with npm trusted publishing', () => {
    const workflow = readFileSync(
      join(rootDir, '.github/workflows/publish.yml'),
      'utf8',
    )

    expect(workflow).toContain('id-token: write')
    expect(workflow).toContain('npm publish --access public --ignore-scripts')
    expect(workflow).not.toContain('NPM_TOKEN')
    expect(workflow).not.toContain('_authToken')
    expect(workflow).not.toContain('bun publish')
  })

  it('publishes only from the tag that matches the package version', () => {
    const workflow = readFileSync(
      join(rootDir, '.github/workflows/publish.yml'),
      'utf8',
    )

    expect(workflow).toMatch(/^ {4}environment: npm-publish$/m)
    expect(workflow).toContain('workflow_dispatch:')
    expect(workflow).toContain('types: [published]')

    // The check runs for both triggers (no `if:`) and before anything is built or published.
    const check = workflow.indexOf('name: Check that the tag matches the package version')
    expect(check).toBeGreaterThan(-1)
    expect(check).toBeLessThan(workflow.indexOf('name: Install'))
    expect(check).toBeLessThan(workflow.indexOf('npm publish'))
    const step = workflow.slice(check, workflow.indexOf('- name:', check + 1))
    expect(step).not.toMatch(/^\s+if:/m)
    expect(step).toContain('"$GITHUB_REF_TYPE" != "tag"')
    expect(step).toContain('"$GITHUB_REF_NAME" != "$version"')
    expect(step).toContain('jq -r .version package.json')
  })

  it('retains the first release in the changelog', () => {
    const changelog = readFileSync(join(rootDir, 'CHANGELOG.md'), 'utf8')
    expect(changelog).toMatch(/^## 0\.1\.0$/m)
  })

  it('runs lint, build, and test on pull requests', () => {
    const workflow = readFileSync(
      join(rootDir, '.github/workflows/ci.yml'),
      'utf8',
    )

    expect(workflow).toContain('pull_request')
    expect(workflow).toContain('bun run lint')
    expect(workflow).toContain('bun run build')
    expect(workflow).toContain('bun run test')
  })

  it('reads the published package version from @webflare/ui/package.json', () => {
    const moduleSrc = readFileSync(join(rootDir, 'packages/nuxt/src/module.ts'), 'utf8')
    const builtModule = readFileSync(join(rootDir, 'dist/nuxt/module.mjs'), 'utf8')
    const rootPkg = JSON.parse(readFileSync(rootPackagePath, 'utf8')) as { version: string }

    expect(moduleSrc).toContain('@webflare/ui/package.json')
    expect(moduleSrc).not.toContain('new URL(\'../package.json\'')
    expect(builtModule).toContain('@webflare/ui/package.json')
    expect(rootPkg.version).toMatch(/^\d+\.\d+\.\d+/)
  })

  it('does not pack preset codegen folders', () => {
    expect(pkg.files).toEqual([
      'dist',
      'LICENSE',
      'README.md',
    ])
    expect(pkg.files.some(entry => entry.startsWith('packages/preset/css'))).toBe(false)
  })
})

describe('packed install exports', () => {
  const dir = mkdtempSync(join(tmpdir(), 'webflare-ui-pack-'))
  const consumer = join(dir, 'consumer')

  afterAll(() => rmSync(dir, { recursive: true, force: true }))

  beforeAll(() => {
    execFileSync('npm', ['pack', '--ignore-scripts', `--pack-destination=${dir}`], {
      cwd: rootDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })

    const { version: packedVersion, peerDependencies } = JSON.parse(readFileSync(rootPackagePath, 'utf8')) as {
      version: string
      peerDependencies: Record<string, string>
    }
    const tarball = join(dir, `webflare-ui-${packedVersion}.tgz`)
    expect(existsSync(tarball)).toBe(true)

    const packedFiles = execFileSync('tar', ['-tzf', tarball], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)

    expect(new Set(packedFiles.map(file => file.split('/')[1]))).toEqual(
      new Set(['dist', 'LICENSE', 'README.md', 'package.json']),
    )
    const extracted = join(dir, 'extracted')
    mkdirSync(extracted)
    execFileSync('tar', ['-xzf', tarball, '-C', extracted])
    const oldName = ['f', 'y', 'r', 's', 't'].join('')
    let hits = ''
    try {
      hits = execFileSync('grep', ['-ril', oldName, extracted], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    }
    catch (error) {
      // grep exits 1 when nothing matches.
      if ((error as { status?: number }).status !== 1) throw error
    }
    expect(hits, 'packed files must not contain the old package name').toBe('')

    expect(packedFiles).toContain('package/dist/style.css')
    expect(packedFiles).toContain('package/dist/panda/lib.json')
    expect(packedFiles).toContain('package/dist/panda/preset.mjs')
    expect(packedFiles).toContain('package/dist/panda/buildinfo.json')
    expect(packedFiles).toContain('package/dist/styled-system/css/index.js')
    expect(packedFiles).not.toContain('package/dist/panda.buildinfo.json')

    const packedLib = JSON.parse(execFileSync('tar', ['-xOf', tarball, 'package/dist/panda/lib.json'], {
      encoding: 'utf8',
    })) as { files?: string[] }
    expect(packedLib.files?.length).toBeGreaterThan(0)
    for (const file of packedLib.files ?? []) {
      expect(
        libFallbackInTarball(file, packedFiles),
        `packed tarball must contain panda lib fallback file ${file}`,
      ).toBe(true)
    }
    expect(packedFiles).toContain('package/dist/preset/index.js')
    expect(packedFiles).toContain('package/dist/nuxt/module.mjs')
    expect(packedFiles).toContain('package/dist/vue/Button.js')
    expect(packedFiles).toContain('package/dist/vue/Button.d.ts')
    expect(packedFiles).toContain('package/dist/vue/FieldInput.d.ts')
    expect(packedFiles).toContain('package/dist/vue/useFormData.d.ts')
    expect(packedFiles).toContain('package/dist/index.d.ts')
    expect(packedFiles).toContain('package/dist/nuxt-entries.json')
    expect(packedFiles).toContain('package/dist/resolver.js')
    expect(packedFiles).toContain('package/dist/resolver.cjs')
    expect(packedFiles).toContain('package/dist/resolver.d.ts')
    expect(packedFiles).not.toContain('package/dist/AccordionRoot.d.ts')
    expect(packedFiles.some(file => file.startsWith('package/packages/'))).toBe(false)
    expect(packedFiles).not.toContain('package/dist/ui-components.css')
    expect(packedFiles).not.toContain('package/dist/panda.buildinfo.json.map')
    expect(packedFiles.some(file => file.endsWith('.d.ts.map'))).toBe(false)
    expect(packedFiles).not.toContain('package/dist/nuxt/runtime/server/tsconfig.json')
    expect(packedFiles.some(file => file.includes('packages/preset/types/csstype'))).toBe(false)
    expect(packedFiles.some(file => file.startsWith('package/packages/preset/css/'))).toBe(false)

    const packedModule = execFileSync('tar', ['-xOf', tarball, 'package/dist/nuxt/module.mjs'], {
      encoding: 'utf8',
    })
    expect(packedModule).toContain('@webflare/ui/package.json')

    cpSync(consumerFixture, consumer, { recursive: true })
    writeFileSync(join(consumer, 'package.json'), JSON.stringify({
      name: 'webflare-ui-consumer',
      private: true,
      type: 'module',
    }))

    const peers = ['vue', '@ui-sdk/vue', '@ui-sdk/core'].map(name => `${name}@${peerDependencies[name]}`)
    execFileSync('npm', ['install', '--ignore-scripts', '--omit=dev', '--no-audit', '--no-fund', tarball, ...peers, 'typescript@5.9.3'], {
      cwd: consumer,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  }, 120_000)

  it.each(['bun', 'node'])('resolves installed ESM exports with %s', (runtime) => {
    execFileSync(runtime, ['exports.mjs'], { cwd: consumer })
  })

  it.each(['5.9', '6'])('typechecks the installed Vue consumer with TypeScript %s', (version) => {
    const require = createRequire(import.meta.url)
    const compiler = version === '5.9' ? createRequire(join(consumer, 'package.json')) : require
    expect(compiler('typescript/package.json').version.startsWith(`${version}.`)).toBe(true)
    const tsc = compiler.resolve('typescript/lib/tsc')
    const vueTsc = require.resolve('vue-tsc')
    execFileSync(process.execPath, ['-e', `require(${JSON.stringify(vueTsc)}).run(${JSON.stringify(tsc)})`], {
      cwd: consumer,
      stdio: 'inherit',
    })
  }, 60_000)

  it('renders the installed tarball in ESM and CommonJS', () => {
    // Use separate Node processes so the ESM import cannot prime the cache for require().
    for (const format of ['module', 'commonjs']) {
      const load = format === 'module' ? 'await import' : 'require'
      const html = execFileSync(process.execPath, [`--input-type=${format}`, '-e', `
          const assert = ${load}('node:assert/strict')
          const { h } = ${load}('vue')
          const { renderToString } = ${load}('vue/server-renderer')
          const ui = ${load}('@webflare/ui')
          const components = ${load}('@webflare/ui/components')
          const { default: Button } = ${load}('@webflare/ui/vue/Button')
          const { default: CardRoot } = ${load}('@webflare/ui/vue/CardRoot')
          assert.equal(ui.Button, Button)
          assert.equal(components.Button, Button)
          assert.equal(ui.Card.Root, CardRoot)
          assert.equal(components.CardRoot, CardRoot)
          assert.equal((${load}('@webflare/ui/vue/FieldSelect')).default, ui.FieldSelect)
          assert.equal((${load}('@webflare/ui/vue/DialogRoot')).default, ui.DialogRoot)
          assert.ok((${load}('@webflare/ui/design-preset')).preset)
          renderToString(h(CardRoot, { as: 'li' }, () => h(Button, { label: 'Publish' }))).then(console.log)
        `], { cwd: consumer, encoding: 'utf8' })
      expect(html, format).toMatch(/^<li\b[^>]*>.*<button [^>]*data-slot="button"[^>]*>.*Publish.*<\/button>.*<\/li>/)
    }

    // The resolver runs in the app's Vite config: plain Node, ESM and CJS, no Vue.
    const resolverOutput = execFileSync(process.execPath, ['--input-type=module', '-e', [
      `import WebflareResolver from '@webflare/ui/resolver'`,
      `import { createRequire } from 'node:module'`,
      `const cjs = createRequire(import.meta.url)('@webflare/ui/resolver')`,
      `console.log(JSON.stringify([WebflareResolver().resolve('WfButton'), cjs.WebflareResolver({ prefix: '' }).resolve('CardRoot')]))`,
    ].join('\n')], { cwd: consumer, encoding: 'utf8' })
    expect(JSON.parse(resolverOutput)).toEqual([
      { name: 'Button', from: '@webflare/ui' },
      { name: 'CardRoot', from: '@webflare/ui' },
    ])
  })
})
