<script setup lang="ts">
import { css } from 'styled-system/css'
import { useCarousel } from '@webflare/ui'

const { controller, page, pageCount, previous, next, canPrevious, canNext } = useCarousel()
</script>

<template>
  <WfButton
    label="Back"
    :disabled="!canPrevious"
    @click="previous"
  />
  <span>Step {{ page }}<template v-if="pageCount"> of {{ pageCount }}</template></span>
  <WfButton
    label="Continue"
    :disabled="!canNext"
    @click="next"
  />
  <WfCarouselRoot
    aria-label="Publishing steps"
    :controller="controller"
  >
    <WfCarouselItem
      v-for="step in ['Choose a template', 'Add content', 'Preview the page']"
      :key="step"
      :css="{ root: css.raw({ p: 'lg', bg: 'surface-muted', borderRadius: 'md' }) }"
    >
      {{ step }}
    </WfCarouselItem>
  </WfCarouselRoot>
  <WfCarouselIndicators :controller="controller" />
</template>
