<script setup lang="ts">
import { button } from '~/api/button'
import ButtonActions from '~/examples/button/ButtonActions.vue'
import { snippet as usageCode } from '~/examples/button/ButtonActions.vue?raw'
import ButtonVariants from '~/examples/button/ButtonVariants.vue'
import { snippet as variantsCode } from '~/examples/button/ButtonVariants.vue?raw'
import ButtonLinks from '~/examples/button/ButtonLinks.vue'
import { snippet as linksCode } from '~/examples/button/ButtonLinks.vue?raw'
import ButtonForm from '~/examples/button/ButtonForm.vue'
import { snippet as formsCode } from '~/examples/button/ButtonForm.vue?raw'

const sections = {
  usage: 'Usage',
  variants: 'Colors and sizes',
  links: 'Links and icons',
  forms: 'Forms and disabled states',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Pass an async handler with <code>@click="save"</code>. When the handler returns a Promise, Button keeps focus, sets <code>aria-busy</code> and ignores further presses until the Promise settles.</p>
      <DocDemo :code="usageCode">
        <ButtonActions />
      </DocDemo>
    </template>
    <template #variants>
      <p>Choose primary for the main action, secondary for alternatives and transparent for lower emphasis.</p>
      <DocDemo :code="variantsCode">
        <ButtonVariants />
      </DocDemo>
    </template>
    <template #links>
      <p>Pass a URL to <code>href</code> to render a native anchor. The default slot replaces the label while keeping the icon. The icon comes first by default. Inverse order puts it after the label.</p>
      <DocDemo :code="linksCode">
        <ButtonLinks />
      </DocDemo>
    </template>
    <template #forms>
      <p>The default type is button. Use submit and reset for form actions. For an async form submit handler, set <code>disabled</code> while it runs. Button tracks only the Promise returned by its click handler.</p>
      <DocDemo :code="formsCode">
        <ButtonForm />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Button</code> from <code>@webflare/ui</code> in Vue. Nuxt exposes <code>WfButton</code>. Group buttons inside a form or card. For a confirmation step, open a <NuxtLink to="/components/dialog">Dialog</NuxtLink>.</p>
    </template>
    <template #api>
      <DocApiSection :parts="button" />
    </template>
    <template #accessibility>
      <p>Use a descriptive label or pass aria-label for an icon-only action. Icons are hidden from assistive technology. A disabled link loses its href, keeps the link role and receives aria-disabled. Sanitize untrusted labels before passing them as HTML.</p>
    </template>
  </DocArticle>
</template>
