<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const stages = ['Design', 'Develop', 'Review', 'Publish']
const page = shallowRef(1)
</script>

<template>
  <WfCarouselRoot
    v-model:page="page"
    aria-label="Project stages"
  >
    <template #carousel-before>
      Stage {{ page }} of {{ stages.length }}
    </template>
    <WfCarouselItem
      v-for="name in stages"
      :key="name"
      :css="{ root: css.raw({ bg: 'accent-subtle', borderRadius: 'lg', p: 'xl', fontWeight: 'semibold' }) }"
    >
      {{ name }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselNavigation prev-label="Previous" />
    </template>
  </WfCarouselRoot>
</template>
