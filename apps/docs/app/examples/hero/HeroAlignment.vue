<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <div :class="css({ display: 'grid', gap: '2xl', width: '100%' })">
    <WfHeroLead
      size="lg"
      align-items="center"
      align-self="center"
      gap="lg"
      headline-tag="h3"
      headline="Design tokens"
      description="Explore colors, spacing and type."
    >
      <template #actions>
        <WfButton
          label="Browse tokens"
          href="/docs/tokens"
        />
      </template>
    </WfHeroLead>
    <WfHeroLead
      size="sm"
      align-items="end"
      gap="sm"
      headline-tag="h3"
      headline="Need a different look?"
      description="Customize individual components with CSS maps."
      :css="{ root: css.raw({ width: '100%' }) }"
    />
  </div>
</template>
