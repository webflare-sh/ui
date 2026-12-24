<script setup lang="ts">
import { css } from 'styled-system/css'

const slide = css.raw({
  flex: '0 0 calc(50% - 8px)',
  bg: 'surface-muted',
  borderRadius: 'md',
  p: 'md',
})
</script>

<template>
  <WfCarouselRoot
    aria-label="Itinerary"
    :slides-per-page="2"
  >
    <WfCarouselItem
      v-for="day in 8"
      :key="day"
      :css="{ root: slide }"
    >
      Day {{ day }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselIndicators aria-label="Choose days" />
      <WfCarouselNavigation />
    </template>
  </WfCarouselRoot>
</template>
