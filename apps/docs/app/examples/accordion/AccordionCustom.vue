<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfAccordionRoot
    orientation="horizontal"
    :items="[
      { id: 'card', title: 'Card', content: 'Group related details.' },
      { id: 'list', title: 'List', content: 'Show a sequence of items.' },
    ]"
    :css="{ item: css.raw({ flex: '1 1 12rem' }), trigger: css.raw({ bg: 'surface-muted' }) }"
  >
    <template #icon="{ item }">
      <span
        class="icon"
        :class="item.id === 'card' ? 'icon-package-bold' : 'icon-check-bold'"
        aria-hidden="true"
      />
    </template>
    <template #title="{ item }">
      {{ item.title }}
    </template>
    <template #content="{ item }">
      <div>
        <p>{{ item.content }}</p>
        <WfButton
          :href="'/components/' + item.id"
          :label="'Explore ' + item.title"
          size="sm"
        />
      </div>
    </template>
  </WfAccordionRoot>
</template>
