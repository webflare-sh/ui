<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <div
    v-for="size in [16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120]"
    :key="size"
    :class="css({ display: 'grid', justifyItems: 'center', gap: 'xs', fontSize: 'sm' })"
  >
    <WfLoader
      :size="size"
      :label="'Loading at ' + size + ' pixels'"
    />
    {{ size }} px
  </div>
</template>
