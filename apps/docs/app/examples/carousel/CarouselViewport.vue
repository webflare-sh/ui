<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const wheel = shallowRef(false)
</script>

<template>
  <WfSwitchRoot
    v-model="wheel"
    label="Enable wheel navigation"
  />
  <WfCarouselRoot
    scroll-mode="viewport"
    :wheel-navigation="wheel"
    :css="{ root: css.raw({ width: '100%' }) }"
  >
    <WfCarouselItem
      v-for="week in 13"
      :key="week"
      :css="{ root: css.raw({ flex: '0 0 calc(50% - 8px)', bg: 'surface-muted', borderRadius: 'md', p: 'md' }) }"
    >
      Week {{ week }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselNavigation :css="{ root: css.raw({ display: 'flex', justifyContent: 'space-between' }), button: css.raw({ _disabled: { opacity: 0.5 } }) }" />
    </template>
  </WfCarouselRoot>
</template>
