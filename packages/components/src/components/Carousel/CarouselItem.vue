<script setup lang="ts">
import { CarouselItem as SdkCarouselItem } from '@ui-sdk/vue/carousel'
import { carouselStyles } from './styles'
import { withCss } from '../../internal/css'
import type { CarouselItemCss } from './types'

const props = defineProps<{
  css?: CarouselItemCss
}>()

const styles = carouselStyles.raw()
</script>

<template>
  <SdkCarouselItem :class="withCss(styles.item, props.css?.root)">
    <slot />
  </SdkCarouselItem>
</template>
