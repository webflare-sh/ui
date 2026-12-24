<script setup lang="ts">
import { css } from 'styled-system/css'

const query = shallowRef('')
const sections = {
  colors: 'Color roles', palettes: 'Palettes', typography: 'Typography', spacing: 'Spacing and sizes',
  radii: 'Radii', shadows: 'Shadows', motion: 'Motion', breakpoints: 'Breakpoints', containers: 'Container queries',
}
const categories = {
  colors: ['colors', 'opacity'], palettes: ['colors'],
  typography: ['fonts', 'fontSizes', 'fontWeights', 'lineHeights', 'letterSpacings'],
  spacing: ['spacing', 'sizes'], radii: ['radii'], shadows: ['shadows'],
  motion: ['durations', 'easings'], breakpoints: ['breakpoints'], containers: ['containers'],
}
</script>

<template>
  <DocArticle :sections="sections">
    <label :class="css({ display: 'grid', gap: 'xs', mt: 'xl', fontWeight: 'semibold' })">
      Filter tokens
      <input
        v-model="query"
        type="search"
        placeholder="Try surface or spacing"
        :class="css({ borderWidth: '1px', borderColor: 'border', p: 'sm', borderRadius: 'lg', fontWeight: 'normal' })"
      >
    </label>
    <template
      v-for="(kinds, section) in categories"
      :key="section"
      #[section]
    >
      <TokenGallery
        :categories="kinds"
        :palette="section === 'palettes'"
        :query="query"
      />
    </template>
  </DocArticle>
</template>
