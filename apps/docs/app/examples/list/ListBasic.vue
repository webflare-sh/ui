<script setup lang="ts">
import type { ListItemProps } from '@webflare/ui'

const items: ListItemProps[] = [
  { content: '<strong>12</strong> projects imported' },
  { content: 'Permissions copied' },
  { content: 'Two invitations pending', state: 'info' },
]
</script>

<template>
  <WfListRoot
    :items="items"
    state="success"
  />
</template>
