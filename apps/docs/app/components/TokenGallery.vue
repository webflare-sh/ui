<script setup lang="ts">
import { css } from 'styled-system/css'
import tokens from '../../.generated/tokens.json'

const props = defineProps<{ categories: string[], palette: boolean, query: string }>()
const entries = Object.entries(tokens).map(([path, token]) => ({ path, category: path.split('.')[0]!, ...token }))
const matches = computed(() => {
  const search = props.query.trim().toLowerCase()
  return props.categories.flatMap(category => entries
    .filter(item => item.category === category && item.path.toLowerCase().includes(search)
      && (category !== 'colors' || props.palette === (item.kind === 'token')))
    .sort((a, b) => Number.parseFloat(a.light) - Number.parseFloat(b.light)
      || a.path.localeCompare(b.path, 'en', { numeric: true })))
})
const specimens: Record<string, string> = {
  colors: css({ bg: 'var(--sample)', borderWidth: '1px', borderColor: 'border.card' }),
  opacity: css({ bg: 'primary', opacity: 'var(--sample)' }),
  fonts: css({ fontFamily: 'var(--sample)' }),
  fontSizes: css({ fontSize: 'var(--sample)', lineHeight: 'heading' }),
  fontWeights: css({ fontWeight: 'var(--sample)', fontSize: 'xl' }),
  lineHeights: css({ lineHeight: 'var(--sample)', whiteSpace: 'pre-line' }),
  letterSpacings: css({ letterSpacing: 'var(--sample)', fontSize: 'lg' }),
  spacing: css({ width: 'var(--sample)', bg: 'primary' }),
  radii: css({ borderRadius: 'var(--sample)', bg: 'primary', width: '96px' }),
  shadows: css({ boxShadow: 'var(--sample)', bg: 'surface.raised', width: '75%' }),
  durations: css({ transitionDuration: 'var(--sample)' }),
  easings: css({ transitionTimingFunction: 'var(--sample)' }),
}
const samples: Record<string, string> = {
  fonts: 'The quick brown fox', fontSizes: 'Ag', fontWeights: 'Webflare',
  lineHeights: 'Line one\nLine two', letterSpacings: 'Webflare',
}
</script>

<template>
  <p v-if="!matches.length">
    No matching tokens in this group.
  </p>
  <div :class="css({ display: 'grid', gap: 'sm', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))' })">
    <div
      v-for="item in matches"
      :key="item.path"
      :class="css({
        'minWidth': 0,
        'borderWidth': '1px',
        'borderColor': 'border.card',
        'borderRadius': 'lg',
        'p': 'md',
        'overflowWrap': 'anywhere',
        'display': 'flex',
        'flexDirection': 'column',
        'gap': 'xs',
        'fontSize': 'sm',
        '--sample': { base: 'var(--day)', _dark: 'var(--night)', _osDark: 'var(--night)' },
      })"
      :style="{ '--day': item.light, '--night': item.dark }"
    >
      <div
        v-if="item.category === 'durations' || item.category === 'easings'"
        :class="css({ py: 'sm' })"
      >
        <button
          type="button"
          :class="[css({
            'px': 'sm',
            'py': 'xs',
            'bg': 'primary',
            'color': 'grey.800',
            'borderRadius': 'md',
            'transitionProperty': 'transform',
            '&:hover, &:focus': { transform: 'translateX(56px)' },
            '_motionReduce': { transition: 'none' },
          }), specimens[item.category]]"
          :style="{ transitionDuration: item.category === 'easings' ? '600ms' : undefined }"
        >
          Try motion
        </button>
      </div>
      <div
        v-else-if="specimens[item.category]"
        aria-hidden="true"
        :class="[css({ minH: '52px', display: 'grid', placeItems: 'center', my: 'xs' }), specimens[item.category]]"
      >
        {{ samples[item.category] }}
      </div>
      <code :class="css({ fontWeight: 'semibold' })">{{ item.path }}</code>
      <div :class="css({ color: 'text.muted' })">
        <template v-if="item.kind === 'semantic'">
          <div>Light · {{ item.light }}</div>
          <div>Dark · {{ item.dark }}</div>
        </template>
        <template v-else>
          {{ item.light }}
        </template>
      </div>
      <DocCopyButton
        :text="item.path"
        :label="'Copy ' + item.path"
        :class="css({ alignSelf: 'end', mt: 'auto' })"
      />
    </div>
  </div>
</template>
