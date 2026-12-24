<script setup lang="ts">
import { css } from 'styled-system/css'
import type { Sections } from '~/navigation'

defineProps<{ sections: Sections }>()
</script>

<template>
  <nav
    aria-label="On this page"
    :class="css({ fontSize: 'sm', p: '2xs' })"
  >
    <a
      v-for="(label, id) in sections"
      :key="id"
      :href="'#' + id"
      :class="css({ display: 'block', py: '2xs', color: 'text.muted', _hover: { color: 'neutral', textDecoration: 'underline' } })"
    >{{ label }}</a>
  </nav>
</template>
