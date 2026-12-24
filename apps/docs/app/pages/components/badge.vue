<script setup lang="ts">
import { badge } from '~/api/badge'
import BadgeColors from '~/examples/badge/BadgeColors.vue'
import { snippet as usageCode } from '~/examples/badge/BadgeColors.vue?raw'
import BadgeSizes from '~/examples/badge/BadgeSizes.vue'
import { snippet as sizesCode } from '~/examples/badge/BadgeSizes.vue?raw'
import BadgeSlots from '~/examples/badge/BadgeSlots.vue'
import { snippet as slotsCode } from '~/examples/badge/BadgeSlots.vue?raw'

const sections = {
  usage: 'Usage',
  sizes: 'Sizes',
  slots: 'Icons and labels',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <BadgeColors />
      </DocDemo>
    </template>
    <template #sizes>
      <p>Match the scale of the surrounding text.</p>
      <DocDemo :code="sizesCode">
        <BadgeSizes />
      </DocDemo>
    </template>
    <template #slots>
      <p>Keep the required label even when you format the visible content through the label slot.</p>
      <DocDemo :code="slotsCode">
        <BadgeSlots />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>BadgeRoot</code> or use <code>Badge.Root</code> from <code>@webflare/ui</code>. Nuxt exposes <code>WfBadgeRoot</code>. Place a badge beside a heading or in a <NuxtLink to="/components/card">Card</NuxtLink> header.</p>
    </template>
    <template #api>
      <DocApiSection :parts="badge" />
    </template>
    <template #accessibility>
      <p>Include a text label so the status makes sense without color. The badge renders a span. Use a button for an interactive action.</p>
    </template>
  </DocArticle>
</template>
