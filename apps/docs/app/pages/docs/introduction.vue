<script setup lang="ts">
import { css } from 'styled-system/css'
import ButtonBasic from '~/examples/button/ButtonBasic.vue'
import { snippet } from '~/examples/button/ButtonBasic.vue?raw'

const sections = { usage: 'First component', names: 'Component names', imports: 'Package exports' }
const entries = {
  '': 'Components, namespaces, composables and public types',
  '/nuxt': 'Nuxt module',
  '/resolver': 'Component auto-imports for Vue',
  '/vue/*': 'Individual components or composables',
  '/style.css': 'Iconify icons',
  '/nuxt-entries.json': 'Component and composable registration metadata',
  '/package.json': 'Package metadata',
  '/panda/*': 'Generated design system files',
  '/css': 'Panda CSS utilities and individual /css/* entries',
  '/patterns': 'Panda patterns and individual /patterns/* entries',
  '/helpers': 'Generated helpers',
  '/types': 'Panda types',
  '/tokens': 'Generated Panda token lookup',
  '/design-preset': 'Preset for token-only consumers',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Webflare UI packages Vue 3 components and a Panda CSS design system together. UI SDK provides the interactive behavior. Your build generates the CSS for the component variants alongside your own styles.</p>
      <p>After <NuxtLink to="/docs/installation">setting up Nuxt</NuxtLink>, put this button in a page. Expand the code to see the file behind the preview.</p>
      <DocDemo :code="snippet">
        <ButtonBasic />
      </DocDemo>
    </template>
    <template #names>
      <p>Button and Loader stand alone. For multipart components, Vue supports both namespaces such as <code>Card.Root</code> and direct imports such as <code>CardRoot</code>. Compose the root with CardHeader and CardBody.</p>
      <p>Nuxt adds the Wf prefix to each part. Use WfCardRoot, WfCardHeader and WfCardBody. There is no WfCard alias. Form controls live under <NuxtLink to="/components/field">Field</NuxtLink> and use names like WfFieldInput.</p>
      <p>Visit <NuxtLink to="/components">Components</NuxtLink> for working examples, supported props and CSS keys.</p>
    </template>
    <template #imports>
      <dl :class="css({ display: 'grid', gridTemplateColumns: { md: 'auto 1fr' }, gap: 'sm', alignItems: 'baseline' })">
        <template
          v-for="(purpose, path) in entries"
          :key="path"
        >
          <dt><code>@webflare/ui{{ path }}</code></dt>
          <dd>{{ purpose }}</dd>
        </template>
      </dl>
    </template>
  </DocArticle>
</template>
