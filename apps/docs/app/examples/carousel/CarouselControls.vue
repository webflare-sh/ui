<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'
import { useCarousel } from '@webflare/ui'

const steps = ['Choose a template', 'Add content', 'Preview the page']
const viewport = shallowRef<HTMLElement | null>(null)
const { handleNext, handlePrev, currentCarouselItemIndex: index } = useCarousel({ scrollMode: 'item' }, viewport)
</script>

<template>
  <div :class="css({ width: '100%' })">
    <ol
      ref="viewport"
      :class="css({ display: 'flex', position: 'relative', overflowX: 'auto', gap: 'sm', mb: 'md' })"
    >
      <li
        v-for="step in steps"
        :key="step"
        :class="css({ flex: '0 0 100%', p: 'lg', bg: 'surface-muted' })"
      >
        {{ step }}
      </li>
    </ol>
    <WfButton
      label="Back"
      :disabled="index === 0"
      @click="handlePrev"
    />
    <WfButton
      label="Next"
      :disabled="index === steps.length - 1"
      @click="handleNext"
    />
  </div>
</template>
