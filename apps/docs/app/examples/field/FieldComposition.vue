<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfFieldBase
    id="accent"
    message="Choose a highlight color."
  >
    <WfFieldLabel label="Accent" />
    <input
      id="accent"
      type="color"
      aria-describedby="accent-message"
      :class="css({ width: '100%' })"
    >
    <WfFieldMessage />
  </WfFieldBase>
</template>
