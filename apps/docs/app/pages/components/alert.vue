<script setup lang="ts">
import { alert } from '~/api/alert'
import AlertBasic from '~/examples/alert/AlertBasic.vue'
import { snippet as usageCode } from '~/examples/alert/AlertBasic.vue?raw'
import AlertVariants from '~/examples/alert/AlertVariants.vue'
import { snippet as variantsCode } from '~/examples/alert/AlertVariants.vue?raw'
import AlertIcons from '~/examples/alert/AlertIcons.vue'
import { snippet as iconsCode } from '~/examples/alert/AlertIcons.vue?raw'
import AlertDismissible from '~/examples/alert/AlertDismissible.vue'
import { snippet as dismissCode } from '~/examples/alert/AlertDismissible.vue?raw'

const sections = {
  usage: 'Usage',
  variants: 'Status and sizing',
  icons: 'Custom and hidden icons',
  dismiss: 'Dismissal',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <AlertBasic />
      </DocDemo>
    </template>
    <template #variants>
      <p>The variant sets the icon and background. Use <code>border-radius</code> to adjust the corner radius and <code>css</code> to keep the text readable on both surfaces.</p>
      <DocDemo :code="variantsCode">
        <AlertVariants />
      </DocDemo>
    </template>
    <template #icons>
      <p>Set <code>dismiss-label</code> for the close button. Handle <code>dismiss</code> in the parent to hide the alert. Use the icon slot for a different symbol or hide the icon and its space together.</p>
      <DocDemo :code="iconsCode">
        <AlertIcons />
      </DocDemo>
    </template>
    <template #dismiss>
      <p>The close button emits <code>dismiss</code>. The parent decides when to remove the alert.</p>
      <DocDemo :code="dismissCode">
        <AlertDismissible />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>AlertRoot</code> or use <code>Alert.Root</code> from <code>@webflare/ui</code>. In Nuxt, pass an array of <code>AlertMessage</code> objects to <code>WfAlertRoot</code>. Use the alert slot in a <NuxtLink to="/components/form">Form</NuxtLink> for submission feedback.</p>
    </template>
    <template #api>
      <DocApiSection :parts="alert" />
    </template>
    <template #accessibility>
      <p>Use the polite status role for routine updates. Reserve the assertive alert role for problems that need immediate attention. Keep custom decorative icons hidden from assistive technology.</p>
    </template>
  </DocArticle>
</template>
