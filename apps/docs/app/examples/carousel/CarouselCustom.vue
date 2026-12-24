<script setup lang="ts">
import { css } from 'styled-system/css'

const books = ['The Odyssey', 'Pride and Prejudice', 'Little Women', 'Treasure Island']
const slide = css.raw({
  justifyContent: 'center',
  p: '2xl',
  borderRadius: 'xl',
  bg: { base: 'black/17.5', _dark: 'white/10', _osDark: 'white/10' },
})
</script>

<template>
  <WfCarouselRoot
    aria-label="Reading list"
    loop
  >
    <WfCarouselItem
      v-for="book in books"
      :key="book"
      :css="{ root: slide }"
    >
      {{ book }}
    </WfCarouselItem>
    <template #carousel-after>
      <WfCarouselIndicators aria-label="Choose a book">
        <WfCarouselIndicator
          v-for="(book, index) in books"
          :key="book"
          :page="index + 1"
          :aria-label="book"
        />
      </WfCarouselIndicators>
      <WfCarouselNavigation
        prev-label="Previous book"
        next-label="Next book"
      >
        <template #action-prev>
          <span
            class="icon icon-arrow-left"
            aria-hidden="true"
          />
        </template>
        <template #action-next>
          <span
            class="icon icon-arrow-right"
            aria-hidden="true"
          />
        </template>
      </WfCarouselNavigation>
    </template>
  </WfCarouselRoot>
</template>
