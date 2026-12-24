<script setup lang="ts">
import { CarouselIndicator as SdkCarouselIndicator } from '@ui-sdk/vue/carousel'
import { withCss } from '../../internal/css'
import { carouselStyles } from './styles'
import type { CarouselIndicatorCss } from './types'

const props = defineProps<{
  page: number
  css?: CarouselIndicatorCss
}>()

const styles = carouselStyles.raw()
</script>

<template>
  <SdkCarouselIndicator
    :page="props.page"
    :aria-label="`Page ${props.page}`"
    :class="withCss(styles.indicator, props.css?.root)"
  />
</template>
