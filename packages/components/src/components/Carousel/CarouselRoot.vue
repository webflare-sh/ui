<script setup lang="ts">
import type { ChangeDetails } from '@ui-sdk/core'
import {
  Carousel,
  CarouselContent,
  CarouselViewport,
  type CarouselAlign,
  type CarouselController,
  type CarouselOrientation,
  type CarouselPageChangeReason,
  type CarouselPlayingChangeReason,
  type CarouselSlidesPerPage,
} from '@ui-sdk/vue/carousel'
import { withCss } from '../../internal/css'
import { carouselStyles } from './styles'
import type { CarouselRootCss } from './types'

const props = withDefaults(defineProps<{
  page?: number
  defaultPage?: number
  playing?: boolean
  defaultPlaying?: boolean
  interval?: number
  orientation?: CarouselOrientation
  align?: CarouselAlign
  slidesPerPage?: CarouselSlidesPerPage
  loop?: boolean
  skipSnaps?: boolean
  dragFree?: boolean
  drag?: boolean
  disabled?: boolean
  controller?: CarouselController
  css?: CarouselRootCss
}>(), {
  // Leave autoplay uncontrolled unless the caller supplies playing.
  playing: undefined,
  drag: true,
})

const emit = defineEmits<{
  'update:page': [page: number]
  'update:playing': [playing: boolean]
  'page-change': [page: number, details: ChangeDetails<CarouselPageChangeReason>]
  'page-change-complete': [page: number]
  'playing-change': [playing: boolean, details: ChangeDetails<CarouselPlayingChangeReason>]
}>()

const styles = carouselStyles.raw()
</script>

<template>
  <Carousel
    aria-label="Slides"
    :page="props.page"
    :default-page="props.defaultPage"
    :playing="props.playing"
    :default-playing="props.defaultPlaying"
    :interval="props.interval"
    :orientation="props.orientation"
    :align="props.align"
    :slides-per-page="props.slidesPerPage"
    :loop="props.loop"
    :skip-snaps="props.skipSnaps"
    :drag-free="props.dragFree"
    :drag="props.drag"
    :disabled="props.disabled"
    :controller="props.controller"
    :class="withCss(styles.root, props.css?.root)"
    @update:page="emit('update:page', $event)"
    @update:playing="emit('update:playing', $event)"
    @page-change="(page, details) => emit('page-change', page, details)"
    @page-change-complete="emit('page-change-complete', $event)"
    @playing-change="(playing, details) => emit('playing-change', playing, details)"
  >
    <slot name="carousel-before" />
    <CarouselViewport :class="withCss(styles.viewport, props.css?.viewport)">
      <CarouselContent :class="withCss(styles.content, props.css?.content)">
        <slot />
      </CarouselContent>
    </CarouselViewport>
    <slot name="carousel-after" />
  </Carousel>
</template>
