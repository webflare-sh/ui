<script setup lang="ts">
import { css } from 'styled-system/css'

const colors = ['primary', 'secondary', 'transparent'] as const
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'md' })">
    <div
      v-for="color in colors"
      :key="color"
      :class="css({ display: 'flex', flexWrap: 'wrap', gap: 'sm', alignItems: 'center' })"
    >
      <WfButton
        v-for="size in sizes"
        :key="size"
        :label="size"
        :size="size"
        :color="color"
      />
    </div>
  </div>
</template>
