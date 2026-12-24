import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { loadNuxt } from '@nuxt/kit'
import pkg from '@webflare/ui/package.json' with { type: 'json' }

const nuxt = await loadNuxt({
  cwd: process.cwd(),
  overrides: { modules: ['@webflare/ui/nuxt'], telemetry: false, devtools: { enabled: false } },
})

try {
  const installed = nuxt.options._installedModules.find(entry => entry.meta.name === pkg.name)
  assert.equal(installed?.meta.version, pkg.version)
  assert.ok(nuxt.options.css.includes(fileURLToPath(import.meta.resolve('@webflare/ui/style.css'))))

  const components = []
  await nuxt.callHook('components:extend', components)
  const button = components.find(component => component.pascalName === 'WfButton')
  assert.equal(button?.filePath, pkg.name)
  assert.equal(button.export, 'Button')

  const imports = []
  await nuxt.callHook('imports:extend', imports)
  assert.deepEqual(imports.filter(entry => entry.from === pkg.name).map(entry => entry.name).sort(),
    ['useCarousel', 'useField', 'useFormData'])
}
finally {
  await nuxt.close()
}
