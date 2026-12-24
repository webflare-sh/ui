<script setup lang="ts">
import { css } from 'styled-system/css'

defineProps<{ code: Snippet }>()
</script>

<template>
  <div :class="css({ borderWidth: '1px', borderColor: 'border.card', borderRadius: 'lg', bg: 'surface.raised' })">
    <div :class="css({ 'display': 'flex', 'gap': 'md', 'justifyContent': 'center', 'alignItems': 'center', 'flexWrap': 'wrap', 'p': { base: 'md', md: '2xl' }, 'minH': '150px', '& > :not([popover])': { maxWidth: '100%' } })">
      <slot />
    </div>
    <DocCodeBlock
      :code="code"
      expandable
    />
  </div>
</template>
