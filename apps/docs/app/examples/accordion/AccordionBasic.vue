<script setup lang="ts">
import type { AccordionItem } from '@webflare/ui'

const items: AccordionItem[] = [
  { id: 'editor', icon: 'wrench-bold', title: 'Editors', content: 'Editors can create and revise drafts.' },
  { id: 'viewer', icon: 'lock-simple-bold', title: 'Viewers', content: 'Viewers can read <strong>published</strong> pages.' },
]
</script>

<template>
  <WfAccordionRoot :items="items" />
</template>
