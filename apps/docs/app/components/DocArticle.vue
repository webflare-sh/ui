<script setup lang="ts">
import { css } from 'styled-system/css'
import { pages, type Sections } from '~/navigation'

defineProps<{ sections?: Sections }>()
const route = useRoute()
const page = pages.find(item => item.path === route.path.replace(/\/$/, ''))!
useSeoMeta({ title: page.title, description: page.description })

const rail = css({
  position: 'sticky', top: '100px', maxH: 'calc(100dvh - 120px)', overflowY: 'auto', p: 'xs',
})
</script>

<template>
  <div
    :class="css({
      display: 'grid',
      alignItems: 'start',
      justifyContent: 'center',
      maxW: '1440px',
      mx: 'auto',
      gridTemplateColumns: { base: 'minmax(0, 840px)', lg: '224px minmax(0, 1fr)' },
      px: { base: 'md', md: '2xl' },
      py: { base: 'xl', md: '3xl' },
      gap: '3xl',
    })"
  >
    <aside :class="[rail, css({ display: { base: 'none', lg: 'block' } })]">
      <DocSidebar />
    </aside>
    <div :class="css({ display: 'flex', gap: '3xl', alignItems: 'start', justifyContent: 'space-between' })">
      <article :class="css({ minW: 0, w: '100%', pb: '3xl' })">
        <DocPageHeader :page="page" />
        <details
          v-if="sections"
          :class="css({ display: { xl: 'none' }, mt: 'lg', fontSize: 'sm' })"
        >
          <summary :class="css({ fontWeight: 'bold' })">
            On this page
          </summary>
          <DocToc :sections="sections" />
        </details>
        <slot />
        <section
          v-for="(title, id) in sections"
          :key="id"
          :class="css({
            'mt': '3xl',
            '& > p': { maxW: 'prose', lineHeight: 'relaxed', my: 'md' },
            '& > p a': { fontWeight: 'semibold', textDecoration: 'underline' },
            '& > p code': { bg: 'neutral.subtle', px: '2xs', borderRadius: 'sm', overflowWrap: 'anywhere' },
          })"
        >
          <h2
            :id="String(id)"
            :class="css({ fontSize: 'xl', fontWeight: 'bold', letterSpacing: 'tight', mb: 'md' })"
          >
            {{ title }}
          </h2>
          <slot :name="id" />
        </section>
        <DocPager :page="page" />
      </article>
      <aside
        v-if="sections"
        :class="[rail, css({ display: { base: 'none', xl: 'block' }, flex: '0 0 196px', fontSize: 'sm' })]"
      >
        <p :class="css({ fontWeight: 'bold', mb: 'xs' })">
          On this page
        </p>
        <DocToc :sections="sections" />
      </aside>
    </div>
  </div>
</template>
