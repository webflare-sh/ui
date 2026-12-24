<script setup lang="ts">
import { css } from 'styled-system/css'

const slide = css.raw({
  flex: '0 0 100%',
  justifyContent: 'center',
  p: '2xl',
  borderRadius: 'xl',
  bg: { base: 'black/17.5', _dark: 'white/10', _osDark: 'white/10' },
})
</script>

<template>
  <WfCarouselRoot :css="{ root: css.raw({ width: '100%' }) }">
    <template #carousel-before>
      <strong>Reading list</strong>
    </template>
    <WfCarouselItem
      v-for="topic in ['Typography', 'Color', 'Spacing']"
      :key="topic"
      :css="{ root: slide }"
    >
      {{ topic }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselNavigation :css="{ root: css.raw({ display: 'flex', gap: 'sm' }) }">
        <template #action-prev="{ handlePrev, disabled }">
          <WfButton
            label="Back"
            icon="arrow-left"
            :disabled="disabled"
            @click="handlePrev"
          />
        </template>
        <template #action-next="{ handleNext, disabled }">
          <WfButton
            label="Next"
            icon="arrow-right"
            order="inverse"
            :disabled="disabled"
            @click="handleNext"
          />
        </template>
      </WfCarouselNavigation>
    </template>
  </WfCarouselRoot>
</template>
