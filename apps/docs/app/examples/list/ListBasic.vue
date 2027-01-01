<script setup lang="ts">
import type { ListItemProps } from '@webflare/ui'
import { css } from 'styled-system/css'

const items: ListItemProps[] = [
  { content: '<strong>12</strong> projects imported' },
  { content: 'Permissions copied' },
  { content: 'Two invitations are waiting for approval from a workspace admin.', state: 'info' },
]
</script>

<template>
  <WfListRoot
    :items="items"
    :css="{ root: css.raw({ width: 'min(36ch, 100%)' }) }"
    state="success"
  />
</template>
