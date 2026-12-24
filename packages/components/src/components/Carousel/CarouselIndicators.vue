<script setup lang="ts">
import { CarouselIndicatorGroup, type CarouselController } from '@ui-sdk/vue/carousel'
import { withCss } from '../../internal/css'
import CarouselIndicator from './CarouselIndicator.vue'
import { carouselStyles } from './styles'
import type { CarouselIndicatorsCss } from './types'

const props = defineProps<{
  controller?: CarouselController
  css?: CarouselIndicatorsCss
}>()

const styles = carouselStyles.raw()
</script>

<template>
  <CarouselIndicatorGroup
    v-slot="{ state }"
    aria-label="Choose a page"
    :controller="props.controller"
    :class="withCss(styles.indicators, props.css?.root)"
  >
    <slot
      :page="state.page"
      :page-count="state.pageCount"
    >
      <CarouselIndicator
        v-for="page in state.pageCount ?? 0"
        :key="page"
        :page="page"
        :css="{ root: props.css?.indicator }"
      />
    </slot>
  </CarouselIndicatorGroup>
</template>
