<script setup lang="ts">
import { css } from 'styled-system/css'
import { families } from '~/navigation'

const cardLink = css({ _after: { content: '""', position: 'absolute', inset: 0 } })
</script>

<template>
  <DocArticle>
    <div :class="css({ mt: '2xl', display: 'grid', gap: 'md', gridTemplateColumns: { md: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(3, minmax(0, 1fr))' } })">
      <section
        v-for="family in families"
        :key="family.path"
        :class="css({ position: 'relative', borderWidth: '1px', borderColor: 'border.card', borderRadius: 'xl', minW: 0, p: 'md', _hover: { borderColor: 'border.hover', boxShadow: 'card' } })"
      >
        <div
          inert
          aria-hidden="true"
          :class="css({ bg: 'surface-muted', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 'xs', p: 'md', h: '150px', borderRadius: 'lg', mb: 'md' })"
        >
          <ComponentPreview :title="family.title" />
        </div>
        <h2 :class="css({ fontSize: 'lg', fontWeight: 'bold' })">
          <NuxtLink
            :to="family.path"
            :class="cardLink"
          >{{ family.title }} →</NuxtLink>
        </h2>
        <p :class="css({ color: 'text.muted', fontSize: 'sm', mt: 'xs' })">
          {{ family.description }}
        </p>
      </section>
    </div>
  </DocArticle>
</template>
