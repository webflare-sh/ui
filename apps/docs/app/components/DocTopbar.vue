<script setup lang="ts">
import { css } from 'styled-system/css'
import { repository } from '~/navigation'

const { version } = useRuntimeConfig().public
const route = useRoute()
const { dark, select } = useDocsTheme()
const links = [
  { title: 'Docs', path: '/docs/introduction' },
  { title: 'Components', path: '/components' },
  { title: 'Tokens', path: '/docs/tokens' },
]
const active = computed(() => route.path.startsWith('/components') ? 'Components' : route.path.startsWith('/docs/tokens') ? 'Tokens' : route.path.startsWith('/docs/') ? 'Docs' : '')
</script>

<template>
  <header :class="css({ position: 'sticky', top: 0, zIndex: 50, bg: 'surface', borderBottomWidth: '1px', borderColor: 'border.subtle' })">
    <a
      href="#main"
      :class="css({ srOnly: true, _focus: { srOnly: false, position: 'absolute', bg: 'surface', p: 'sm' } })"
    >Skip to content</a>
    <div :class="css({ maxW: '1440px', mx: 'auto', h: '64px', display: 'flex', alignItems: 'center', gap: { base: 'xs', md: 'lg' }, px: { base: 'md', md: '2xl' } })">
      <NuxtLink
        to="/"
        :class="css({ fontWeight: 'extrabold', fontSize: 'lg', letterSpacing: 'tighter', whiteSpace: 'nowrap' })"
      >
        Webflare <span :class="css({ bg: 'primary', color: 'grey.800', px: '2xs', borderRadius: 'sm' })">UI</span>
      </NuxtLink>
      <WfBadgeRoot
        :label="'v' + version"
        size="sm"
        :css="{ root: css.raw({ display: { 'base': 'none', '2xs': 'inline-flex' } }) }"
      />
      <nav
        aria-label="Primary"
        :class="css({ display: { base: 'none', lg: 'flex' }, gap: 'xl', ml: 'xl', fontWeight: 'semibold', fontSize: 'sm' })"
      >
        <NuxtLink
          v-for="link in links"
          :key="link.path"
          :to="link.path"
          :data-active="active === link.title"
          :class="css({ 'py': 'lg', 'borderBottomWidth': '2px', 'borderColor': 'transparent', '&[data-active=true], &:hover': { borderColor: 'primary' } })"
        >
          {{ link.title }}
        </NuxtLink>
      </nav>
      <a
        :href="repository"
        :class="css({ ml: 'auto', display: { base: 'none', sm: 'block' }, fontSize: 'sm', fontWeight: 'semibold', _hover: { textDecoration: 'underline' } })"
      >GitHub</a>
      <div :class="css({ display: 'flex', ml: { base: 'auto', sm: '0' } })">
        <WfSwitchRoot
          label="Dark mode"
          size="sm"
          :model-value="dark"
          @update:model-value="select"
        />
      </div>
      <DocMobileNav />
    </div>
  </header>
</template>
