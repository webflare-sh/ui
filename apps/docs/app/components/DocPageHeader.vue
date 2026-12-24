<script setup lang="ts">
import { css } from 'styled-system/css'
import type { Page } from '~/navigation'

defineProps<{ page: Page }>()
</script>

<template>
  <header>
    <div :class="css({ fontSize: 'sm', fontWeight: 'semibold', display: 'flex', alignItems: 'center', gap: 'xs' })">
      <span :class="css({ width: '20px', height: '3px', bg: 'primary' })" />
      {{ page.group }}
    </div>
    <h1 :class="css({ fontSize: { base: '3xl', md: '4xl' }, fontWeight: 'bold', letterSpacing: 'tighter', lineHeight: 'heading', my: 'sm' })">
      {{ page.title === 'Overview' ? 'Components' : page.title }}
    </h1>
    <p :class="css({ fontSize: 'lg', color: 'text.muted', maxW: 'prose' })">
      {{ page.description }}
    </p>
  </header>
</template>
