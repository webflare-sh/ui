import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import * as ui from '@webflare/ui'
import * as components from '@webflare/ui/components'

const packageUrl = import.meta.resolve('@webflare/ui/package.json')

function checkExport(specifier, file) {
  const expected = new URL(`dist/${file}`, packageUrl)
  assert.equal(import.meta.resolve(specifier), expected.href, specifier)
  assert.ok(existsSync(expected), specifier)
}

checkExport('@webflare/ui', 'index.js')
checkExport('@webflare/ui/components', 'index.js')
checkExport('@webflare/ui/design-preset', 'preset/index.js')
checkExport('@webflare/ui/preset', 'preset/index.js')
checkExport('@webflare/ui/nuxt', 'nuxt/module.mjs')
checkExport('@webflare/ui/nuxt-entries.json', 'nuxt-entries.json')
checkExport('@webflare/ui/resolver', 'resolver.js')
checkExport('@webflare/ui/style.css', 'style.css')
checkExport('@webflare/ui/panda/lib.json', 'panda/lib.json')
checkExport('@webflare/ui/css', 'styled-system/css/index.js')

const entries = JSON.parse(readFileSync(new URL(import.meta.resolve('@webflare/ui/nuxt-entries.json')), 'utf8'))
assert.equal(entries.components.Button, 'Button')
for (const [name, entry] of Object.entries(entries.components)) {
  const specifier = `@webflare/ui/vue/${entry}`
  checkExport(specifier, `vue/${entry}.js`)
  assert.equal(typeof components[name], 'object', name)
  assert.equal(components[name], ui[name], name)
  assert.equal((await import(specifier)).default, ui[name], name)
}

for (const name of entries.composables) {
  const specifier = `@webflare/ui/vue/${name}`
  checkExport(specifier, `vue/${name}.js`)
  assert.equal(typeof ui[name], 'function', name)
  assert.equal((await import(specifier))[name], ui[name], name)
}
