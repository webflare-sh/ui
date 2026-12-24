<script setup lang="ts">
import { CarouselNext, CarouselPrevious, type CarouselController } from '@ui-sdk/vue/carousel'
import { withCss } from '../../internal/css'
import { carouselStyles } from './styles'
import type { CarouselNavigationCss } from './types'

const props = withDefaults(defineProps<{
  controller?: CarouselController
  prevLabel?: string
  nextLabel?: string
  css?: CarouselNavigationCss
}>(), {
  prevLabel: 'Prev',
  nextLabel: 'Next',
})

const styles = carouselStyles.raw()
</script>

<template>
  <div :class="withCss(styles.navigation, props.css?.root)">
    <CarouselPrevious
      v-slot="{ state }"
      :controller="props.controller"
      :aria-label="prevLabel"
      :class="withCss(styles.button, props.css?.button)"
    >
      <slot
        name="action-prev"
        :disabled="state.disabled"
      >
        {{ prevLabel }}
      </slot>
    </CarouselPrevious>
    <CarouselNext
      v-slot="{ state }"
      :controller="props.controller"
      :aria-label="nextLabel"
      :class="withCss(styles.button, props.css?.button)"
    >
      <slot
        name="action-next"
        :disabled="state.disabled"
      >
        {{ nextLabel }}
      </slot>
    </CarouselNext>
  </div>
</template>
