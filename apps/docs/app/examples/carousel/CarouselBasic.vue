<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfCarouselRoot :css="{ root: css.raw({ width: '100%' }) }">
    <WfCarouselItem
      v-for="name in ['Design', 'Develop', 'Review', 'Publish']"
      :key="name"
      :css="{ root: css.raw({ flex: '0 0 80%', bg: 'accent-subtle', borderRadius: 'lg', p: 'xl' }) }"
    >
      {{ name }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselNavigation
        prev-label="Previous"
        :css="{ root: css.raw({ display: 'flex', gap: 'lg' }), button: css.raw({ _disabled: { opacity: 0.5 } }) }"
      />
    </template>
  </WfCarouselRoot>
</template>
