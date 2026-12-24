<script setup lang="ts">
import { card } from '~/api/card'
import CardBasic from '~/examples/card/CardBasic.vue'
import { snippet as usageCode } from '~/examples/card/CardBasic.vue?raw'
import CardComposition from '~/examples/card/CardComposition.vue'
import { snippet as slotsCode } from '~/examples/card/CardComposition.vue?raw'
import CardVariants from '~/examples/card/CardVariants.vue'
import { snippet as bordersCode } from '~/examples/card/CardVariants.vue?raw'

const sections = {
  usage: 'Usage',
  slots: 'Header, list and footer',
  borders: 'Borders and corners',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <CardBasic />
      </DocDemo>
    </template>
    <template #slots>
      <p>Use the header slot for a leading icon and the footer for a related action.</p>
      <DocDemo :code="slotsCode">
        <CardComposition />
      </DocDemo>
    </template>
    <template #borders>
      <p>Use <code>as="li"</code> for a collection. The border width also applies to the header divider.</p>
      <DocDemo :code="bordersCode">
        <CardVariants />
      </DocDemo>
    </template>
    <template #composition>
      <p>Use <code>Card.Root</code>, <code>Card.Header</code> and <code>Card.Body</code> from <code>@webflare/ui</code> or import the parts as CardRoot, CardHeader and CardBody. Nuxt adds the Wf prefix. Nest a <NuxtLink to="/components/list">List</NuxtLink> in the body for structured details.</p>
    </template>
    <template #api>
      <DocApiSection :parts="card" />
    </template>
    <template #accessibility>
      <p>Use the title slot to add a heading at the right level. Sanitize untrusted HTML passed to title and subtitle or interpolate plain text in slots. Give each card action a distinct label.</p>
    </template>
  </DocArticle>
</template>
