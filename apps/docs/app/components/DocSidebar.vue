<script setup lang="ts">
import { css } from 'styled-system/css'
import { groups } from '~/navigation'

const emit = defineEmits<{ select: [] }>()
</script>

<template>
  <nav
    aria-label="Documentation"
    :class="css({ display: 'grid', gap: 'xl', fontSize: 'sm' })"
  >
    <div
      v-for="group in groups"
      :key="group.title"
    >
      <p :class="css({ fontWeight: 'bold', px: 'sm', mb: 'xs' })">
        {{ group.title }}
      </p>
      <NuxtLink
        v-for="page in group.pages"
        :key="page.path"
        :to="page.path"
        :class="css({
          'display': 'block',
          'py': 'xs',
          'px': 'sm',
          'borderRadius': 'md',
          'fontWeight': 'medium',
          '_hover': { bg: 'surface-muted' },
          '&[aria-current=page]': { bg: 'accent-subtle', fontWeight: 'bold', boxShadow: 'inset 3px 0 token(colors.primary)' },
        })"
        @click="emit('select')"
      >{{ page.title }}</NuxtLink>
    </div>
  </nav>
</template>
