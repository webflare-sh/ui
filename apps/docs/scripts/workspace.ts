import { addComponent, addImports, createResolver, defineNuxtModule } from 'nuxt/kit'
import { nuxtComponents, nuxtComposables, vueLibEntries } from '../../../packages/components/vue-entries'

const { resolve } = createResolver(import.meta.url)
const source = (path: string) => resolve('../../../packages/components', path)

export default defineNuxtModule({
  setup(_options, nuxt) {
    nuxt.options.alias['@webflare/ui/types'] = resolve('../styled-system/types')
    nuxt.options.alias['@webflare/ui'] = source('src/index.ts')
    nuxt.options.css.push(source('src/styles/icons.css'))

    for (const [name, entry] of Object.entries(nuxtComponents)) {
      addComponent({ name: `Wf${name}`, filePath: source(vueLibEntries[entry]) })
    }
    for (const name of nuxtComposables) {
      addImports({ name, from: source(vueLibEntries[name]) })
    }
  },
})
