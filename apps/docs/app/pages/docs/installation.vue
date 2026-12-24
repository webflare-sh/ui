<script setup lang="ts">
import { snippet as install } from '~~/snippets/install.bash.txt?raw'
import { snippet as nuxt } from '~~/snippets/nuxt.ts.txt?raw'
import { snippet as panda } from '~~/snippets/panda.ts.txt?raw'
import { snippet as layers } from '~~/snippets/layers.css.txt?raw'
import { snippet as prepare } from '~~/snippets/prepare.bash.txt?raw'
import { snippet as vueInstall } from '~~/snippets/vueInstall.bash.txt?raw'
import { snippet as vuePanda } from '~~/snippets/vuePanda.ts.txt?raw'
import { snippet as postcss } from '~~/snippets/postcss.js.txt?raw'
import { snippet as main } from '~~/snippets/main.ts.txt?raw'
import { snippet as codegen } from '~~/snippets/codegen.bash.txt?raw'
import { snippet as app } from '~~/snippets/app.vue.txt?raw'
import { snippet as resolver } from '~~/snippets/resolver.bash.txt?raw'
import { snippet as vite } from '~~/snippets/vite.ts.txt?raw'
import { snippet as button } from '~/examples/button/ButtonBasic.vue?raw'

const sections = { nuxt: 'Nuxt 4', vite: 'Vue 3 with Vite', resolver: 'Optional auto-imports', troubleshooting: 'Troubleshooting' }
</script>

<template>
  <DocArticle :sections="sections">
    <template #nuxt>
      <p>Nuxt supplies Vue and Nuxt Kit. Install Webflare UI and Panda CSS. During the migration to 0.3.0, Accordion, Button, Dialog, Field controls and labels, Flyout, the default FormPrompt textarea, Switch and Tab use both UI SDK packages at the exact versions below. Only Progress still requires Reka UI.</p>
      <DocCodeBlock :code="install" />
      <p>Enable the module for Wf auto-imports and icon CSS. The alias points to your local Panda helpers.</p>
      <DocCodeBlock
        label="nuxt.config.ts"
        :code="nuxt"
      />
      <p>Register the design system once. Include only your app sources. The package already supplies the base preset.</p>
      <DocCodeBlock
        label="panda.config.ts"
        :code="panda"
      />
      <p>Import the UI SDK foundation first so its styles are available before hydration. Declare the Panda layers after it.</p>
      <DocCodeBlock
        label="app/assets/css/global.css"
        :code="layers"
      />
      <p>Prepare Nuxt types, then generate the Panda runtime before importing styled-system helpers.</p>
      <DocCodeBlock :code="prepare" />
      <p>Start the dev server with this component in a page. You should see a coral button.</p>
      <DocCodeBlock
        label="app/pages/index.vue"
        :code="button"
      />
    </template>
    <template #vite>
      <p>In a Vue 3 Vite project, install all required peers. Keep Reka UI alongside the two pinned UI SDK packages during the migration.</p>
      <DocCodeBlock :code="vueInstall" />
      <p>Point Panda at src and add its PostCSS plugin.</p>
      <DocCodeBlock
        label="panda.config.ts"
        :code="vuePanda"
      />
      <p>Vite reads PostCSS configuration from the project root.</p>
      <DocCodeBlock
        label="postcss.config.cjs"
        :code="postcss"
      />
      <p>Import the UI SDK foundation before the Panda layer order in your global stylesheet.</p>
      <DocCodeBlock
        label="src/assets/global.css"
        :code="layers"
      />
      <p>Add both imports to your existing entry. The package stylesheet contains icons only.</p>
      <DocCodeBlock
        label="src/main.ts"
        :code="main"
      />
      <p>Generate the local runtime and start Vite.</p>
      <DocCodeBlock :code="codegen" />
      <p>Import components directly. Webflare UI has no global Vue installation plugin.</p>
      <DocCodeBlock
        label="src/App.vue"
        :code="app"
      />
    </template>
    <template #resolver>
      <p>To use the same Wf tags as Nuxt, install the resolver integration.</p>
      <DocCodeBlock :code="resolver" />
      <p>Register the resolver alongside the Vue plugin. You can now write <code>&lt;WfButton label="Continue" /&gt;</code>.</p>
      <DocCodeBlock
        label="vite.config.ts"
        :code="vite"
      />
    </template>
    <template #troubleshooting>
      <p><strong>Missing styles?</strong> Verify PostCSS and the layer declaration. Use <code>designSystem: '@webflare/ui'</code> without additional Webflare presets, package globs or legacy buildinfo paths.</p>
      <p><strong>Missing icons?</strong> Check the module in Nuxt or the style.css import in Vite.</p>
      <p><strong>Unresolved modules?</strong> Check that the app can resolve <code>@webflare/ui/panda/lib.json</code> and uses <code>@pandacss/dev ^2.8.0</code>. Run Panda codegen again. For local helpers in Vite, map styled-system to the generated folder in Vite aliases and TypeScript paths.</p>
    </template>
  </DocArticle>
</template>
