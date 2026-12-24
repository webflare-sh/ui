<script setup lang="ts">
import { CarouselPlayToggle as SdkCarouselPlayToggle, type CarouselController } from '@ui-sdk/vue/carousel'
import { withCss } from '../../internal/css'
import { rawCarouselStyles as styles } from './styles'
import type { CarouselPlayToggleCss } from './types'

const props = defineProps<{
  controller?: CarouselController
  css?: CarouselPlayToggleCss
}>()
</script>

<template>
  <SdkCarouselPlayToggle
    v-slot="{ state }"
    :controller="props.controller"
    :class="withCss(styles.button, props.css?.root)"
  >
    <slot
      :playing="state.playing"
      :paused="state.paused"
    >
      {{ state.playing ? 'Pause' : 'Play' }}
    </slot>
  </SdkCarouselPlayToggle>
</template>
