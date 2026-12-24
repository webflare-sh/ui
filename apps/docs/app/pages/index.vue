<script setup lang="ts">
import { css } from 'styled-system/css'
import { snippet as install } from '~~/snippets/install.bash.txt?raw'
import { repository } from '~/navigation'

const { version } = useRuntimeConfig().public
useSeoMeta({ title: 'Vue components for Nuxt and Vite', description: 'Build Vue interfaces with Webflare UI components and Panda CSS design tokens.' })
const features = [
  { title: 'Vue components', icon: 'icon-puzzle-piece-bold', to: '/components', body: 'Try typed controls and copy the Vue files behind each example.' },
  { title: 'Design tokens', icon: 'icon-package-bold', to: '/docs/tokens', body: 'Inspect the colors, type and spacing your components use in each theme.' },
  { title: 'Panda CSS', icon: 'icon-wrench-bold', to: '/docs/theming', body: 'Style individual parts with the same tokens you use across your app.' },
  { title: 'Nuxt integration', icon: 'icon-check-circle-bold', to: '/docs/installation', body: 'Register one module to auto-import components and include their icons.' },
]
</script>

<template>
  <div :class="css({ maxW: 'container', mx: 'auto', px: { base: 'md', md: '2xl' } })">
    <div :class="css({ display: 'grid', gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' }, alignItems: 'center', gap: '3xl', py: { base: '3xl', lg: '8xl' } })">
      <WfHeroLead
        headline="Build consistent interfaces with <strong>Vue.</strong>"
        description="Webflare UI brings Vue 3 components, Panda CSS design tokens and Nuxt integration together in one package."
        align-self="center"
        gap="lg"
        :css="{ root: css.raw({ minW: 0, width: '100%' }), headline: css.raw({ fontSize: { base: '3xl', sm: '4xl', xl: '5xl' }, letterSpacing: 'tighter', lineHeight: 'heading' }) }"
      >
        <template #actions>
          <div :class="css({ display: 'flex', flexWrap: 'wrap', gap: 'sm' })">
            <WfButton
              href="/docs/introduction"
              label="Get started"
              icon="arrow-right-bold"
              order="inverse"
              color="primary"
            />
            <WfButton
              href="/components"
              label="Components"
            />
          </div>
        </template>
        <template #after>
          <DocCodeBlock
            compact
            :code="install"
            :class="css({ maxW: '100%' })"
          />
        </template>
      </WfHeroLead>
      <LandingShowcase />
    </div>
    <div :class="css({ display: 'grid', gridTemplateColumns: { sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: '2xl', py: '3xl', borderBlockWidth: '1px', borderColor: 'border.subtle' })">
      <NuxtLink
        v-for="feature in features"
        :key="feature.title"
        :to="feature.to"
        :class="css({ '&:hover h2': { textDecoration: 'underline' } })"
      >
        <span
          class="icon"
          :class="[feature.icon, css({ fontSize: 'xl', color: 'primary' })]"
          aria-hidden="true"
        />
        <h2 :class="css({ fontSize: 'lg', fontWeight: 'bold', my: 'xs' })">{{ feature.title }} →</h2>
        <p :class="css({ color: 'text.muted' })">{{ feature.body }}</p>
      </NuxtLink>
    </div>
    <footer :class="css({ 'display': 'flex', 'flexWrap': 'wrap', 'gap': 'md', 'py': '2xl', 'fontSize': 'sm', '& a:hover': { textDecoration: 'underline' } })">
      <span :class="css({ mr: 'auto' })">Webflare UI v{{ version }} · MIT</span>
      <NuxtLink to="/docs/introduction">Docs</NuxtLink>
      <NuxtLink to="/components">Components</NuxtLink>
      <NuxtLink to="/docs/tokens">Tokens</NuxtLink>
      <a :href="repository">GitHub</a>
    </footer>
  </div>
</template>
