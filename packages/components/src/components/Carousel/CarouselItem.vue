<script setup lang="ts">
import { CarouselItem as SdkCarouselItem } from '@ui-sdk/vue/carousel'
import { rawCarouselStyles as styles } from './styles'
import { withCss } from '../../internal/css'
import type { CarouselItemCss } from './types'

const props = defineProps<{
  css?: CarouselItemCss
}>()
</script>

<template>
  <SdkCarouselItem :class="withCss(styles.item, props.css?.root)">
    <slot />
  </SdkCarouselItem>
</template>
