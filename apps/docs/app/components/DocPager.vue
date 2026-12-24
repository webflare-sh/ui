<script setup lang="ts">
import { css } from 'styled-system/css'
import { pages, type Page } from '~/navigation'

const props = defineProps<{ page: Page }>()
const index = computed(() => pages.indexOf(props.page))
const prev = computed(() => pages[index.value - 1])
const next = computed(() => pages[index.value + 1])
</script>

<template>
  <footer :class="css({ mt: '5xl', pt: 'xl', borderTopWidth: '1px', borderColor: 'border.subtle' })">
    <nav
      aria-label="Adjacent pages"
      :class="css({ 'display': 'flex', 'gap': 'md', 'fontWeight': 'semibold', '& a:hover': { textDecoration: 'underline' } })"
    >
      <NuxtLink
        v-if="prev"
        :to="prev.path"
        rel="prev"
      >← {{ prev.title }}</NuxtLink>
      <NuxtLink
        v-if="next"
        :to="next.path"
        rel="next"
        :class="css({ ml: 'auto' })"
      >{{ next.title }} →</NuxtLink>
    </nav>
  </footer>
</template>
