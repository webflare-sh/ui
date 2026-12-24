<script setup lang="ts">
import { hero } from '~/api/hero'
import HeroBasic from '~/examples/hero/HeroBasic.vue'
import { snippet as usageCode } from '~/examples/hero/HeroBasic.vue?raw'
import HeroAlignment from '~/examples/hero/HeroAlignment.vue'
import { snippet as alignmentCode } from '~/examples/hero/HeroAlignment.vue?raw'
import HeroSlots from '~/examples/hero/HeroSlots.vue'
import { snippet as slotsCode } from '~/examples/hero/HeroSlots.vue?raw'

const sections = {
  usage: 'Usage',
  alignment: 'Sizes and alignment',
  slots: 'Custom content and actions',
  composition: 'Composition',
  api: 'API reference',
  accessibility: 'Accessibility',
}
</script>

<template>
  <DocArticle :sections="sections">
    <template #usage>
      <DocDemo :code="usageCode">
        <HeroBasic />
      </DocDemo>
    </template>
    <template #alignment>
      <p>Use <code>align-items</code> for content and text, and <code>align-self</code> for the group inside a flex or grid layout.</p>
      <DocDemo :code="alignmentCode">
        <HeroAlignment />
      </DocDemo>
    </template>
    <template #slots>
      <p>Use <code>#before</code> and <code>#after</code> around the content. Nest the lead in a <NuxtLink to="/components/card">Card</NuxtLink>. The headline slot lets you control the element and its typography.</p>
      <DocDemo :code="slotsCode">
        <HeroSlots />
      </DocDemo>
    </template>
    <template #composition>
      <p>Use <code>Hero.Lead</code> or import <code>HeroLead</code> from <code>@webflare/ui</code>. Nuxt registers <code>WfHeroLead</code>. Add a badge before the heading or follow the actions with extra details in the append slot.</p>
    </template>
    <template #api>
      <DocApiSection :parts="hero" />
    </template>
    <template #accessibility>
      <p>Choose <code>headline-tag</code> for the document outline independently of size. These examples use h3 below section headings. Sanitize untrusted headline and description HTML or interpolate text in the corresponding slots.</p>
    </template>
  </DocArticle>
</template>
