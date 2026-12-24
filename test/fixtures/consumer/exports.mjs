import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import * as ui from '@webflare/ui'

const packageUrl = import.meta.resolve('@webflare/ui/package.json')

function checkExport(specifier, file) {
  const expected = new URL(`dist/${file}`, packageUrl)
  assert.equal(import.meta.resolve(specifier), expected.href, specifier)
  assert.ok(existsSync(expected), specifier)
}

checkExport('@webflare/ui', 'index.js')
checkExport('@webflare/ui/design-preset', 'preset/index.js')
checkExport('@webflare/ui/nuxt', 'nuxt/module.mjs')
checkExport('@webflare/ui/nuxt-entries.json', 'nuxt-entries.json')
checkExport('@webflare/ui/resolver', 'resolver.js')
checkExport('@webflare/ui/style.css', 'style.css')
checkExport('@webflare/ui/panda/lib.json', 'panda/lib.json')
checkExport('@webflare/ui/panda/preset.mjs', 'panda/preset.mjs')
checkExport('@webflare/ui/helpers', 'styled-system/helpers.js')
checkExport('@webflare/ui/tokens', 'styled-system/tokens/index.js')
for (const name of ['css', 'patterns']) {
  checkExport(`@webflare/ui/${name}`, `styled-system/${name}/index.js`)
  for (const file of readdirSync(new URL(`dist/styled-system/${name}/`, packageUrl))) {
    if (file.endsWith('.js')) {
      checkExport(`@webflare/ui/${name}/${file.slice(0, -3)}`, `styled-system/${name}/${file}`)
    }
  }
}

const { preset } = await import('@webflare/ui/design-preset')
assert.ok(preset)
for (const path of ['@webflare/ui/components', '@webflare/ui/preset', '@webflare/ui/vue/useFlyout']) {
  await assert.rejects(import(path), { code: /^(ERR_PACKAGE_PATH_NOT_EXPORTED|ERR_MODULE_NOT_FOUND|MODULE_NOT_FOUND)$/ })
}
assert.ok(!('useFlyout' in ui))
assert.ok(!('createInjectionKey' in ui))

const entries = JSON.parse(readFileSync(new URL(import.meta.resolve('@webflare/ui/nuxt-entries.json')), 'utf8'))
assert.equal(entries.components.Button, 'Button')
assert.equal(Object.keys(entries.components).length, 43)
assert.deepEqual(entries.composables.toSorted(), ['useCarousel', 'useField', 'useFormData'])
for (const [name, entry] of Object.entries(entries.components)) {
  const specifier = `@webflare/ui/vue/${entry}`
  checkExport(specifier, `vue/${entry}.js`)
  assert.equal(typeof ui[name], 'object', name)
  assert.equal((await import(specifier)).default, ui[name], name)
}

for (const name of entries.composables) {
  const specifier = `@webflare/ui/vue/${name}`
  checkExport(specifier, `vue/${name}.js`)
  assert.equal(typeof ui[name], 'function', name)
  assert.equal((await import(specifier))[name], ui[name], name)
}
