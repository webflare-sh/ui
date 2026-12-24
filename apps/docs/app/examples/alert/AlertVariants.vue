<script setup lang="ts">
import { css } from 'styled-system/css'

const text = css.raw({ color: 'neutral' })
const overrides = { icon: text, title: text, description: text }
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'md', width: '100%' })">
    <WfAlertRoot
      :css="overrides"
      spacing="md"
      text-size="md"
      icon-size="md"
      :messages="[{ description: 'Drafts save automatically.' }]"
    />
    <WfAlertRoot
      :css="overrides"
      variant="warning"
      border-radius="xl"
      :messages="[{ description: 'Your session expires in five minutes.' }]"
    />
    <WfAlertRoot
      :css="overrides"
      variant="danger"
      :messages="[
        { title: 'Could not publish', description: 'Enter a page title.' },
        { description: 'Choose a category.' },
      ]"
    />
  </div>
</template>
