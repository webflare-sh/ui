<script setup lang="ts">
import { css } from 'styled-system/css'

const topics = ['Typography', 'Color', 'Layout', 'Accessibility', 'Motion', 'Components', 'Icons', 'Forms']
const wide = css.raw({ flex: '0 0 min(13rem, 100%)', bg: 'accent-subtle', borderRadius: 'md', p: 'md' })
const narrow = css.raw({ flex: '0 0 min(9rem, 100%)', bg: 'surface-muted', borderRadius: 'md', p: 'md' })
</script>

<template>
  <WfCarouselRoot
    aria-label="Design topics"
    slides-per-page="auto"
  >
    <WfCarouselItem
      v-for="topic in topics"
      :key="topic"
      :css="{ root: topic.length > 7 ? wide : narrow }"
    >
      {{ topic }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselIndicators />
      <WfCarouselNavigation />
    </template>
  </WfCarouselRoot>
</template>
