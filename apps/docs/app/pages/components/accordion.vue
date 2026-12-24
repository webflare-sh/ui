<script setup lang="ts">
import { accordion } from '~/api/accordion'
import AccordionBasic from '~/examples/accordion/AccordionBasic.vue'
import { snippet as usageCode } from '~/examples/accordion/AccordionBasic.vue?raw'
import AccordionSingle from '~/examples/accordion/AccordionSingle.vue'
import { snippet as singleCode } from '~/examples/accordion/AccordionSingle.vue?raw'
import AccordionCustom from '~/examples/accordion/AccordionCustom.vue'
import { snippet as horizontalCode } from '~/examples/accordion/AccordionCustom.vue?raw'

const sections = {
  usage: 'Usage',
  single: 'Single expansion',
  horizontal: 'Horizontal sections',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <p>Expand both sections to compare their contents.</p>
      <DocDemo :code="usageCode">
        <AccordionBasic />
      </DocDemo>
    </template>
    <template #single>
      <p>With <code>type="single"</code>, the open answer stays visible until you open another one. Pressing the same trigger again leaves it open.</p>
      <DocDemo :code="singleCode">
        <AccordionSingle />
      </DocDemo>
    </template>
    <template #horizontal>
      <p>Give the items a flexible width so they can wrap on small screens. The icon, title and content slots receive the current item.</p>
      <DocDemo :code="horizontalCode">
        <AccordionCustom />
      </DocDemo>
    </template>
    <template #composition>
      <p>Import <code>Accordion.Root</code> via the <code>Accordion</code> namespace or use <code>AccordionRoot</code> from <code>@webflare/ui</code>. Nuxt registers <code>WfAccordionRoot</code>. Supply stable IDs and sanitize untrusted titles and content. Use the content slot for escaped text or a <NuxtLink to="/components/button">Button</NuxtLink>.</p>
    </template>
    <template #api>
      <DocApiSection :parts="accordion" />
    </template>
    <template #accessibility>
      <p>Use Enter or Space to activate a trigger. Move focus with Up and Down in a vertical group or Left and Right in a horizontal group. Arrow keys wrap at the ends. Home and End focus the first and last triggers. Keep links and other controls inside the panel.</p>
    </template>
  </DocArticle>
</template>
