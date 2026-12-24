<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfCarouselRoot
    aria-label="Featured courses"
    default-playing
    :interval="4000"
  >
    <template #carousel-before>
      <WfCarouselPlayToggle :css="{ root: css.raw({ alignSelf: 'start' }) }" />
    </template>
    <WfCarouselItem
      v-for="course in ['Introduction to Vue', 'Building accessible forms', 'Responsive layouts']"
      :key="course"
      :css="{ root: css.raw({ bg: 'accent-subtle', borderRadius: 'lg', p: 'xl' }) }"
    >
      {{ course }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselIndicators />
    </template>
  </WfCarouselRoot>
</template>
