<script setup lang="ts">
import { css } from 'styled-system/css'
import type { Props } from '~/api/types'

defineProps<{ rows: Props, title: string, column?: string }>()
</script>

<template>
  <div :class="css({ overflowX: 'auto', borderWidth: '1px', borderColor: 'border.card', borderRadius: 'lg', my: 'md' })">
    <table
      :aria-label="title"
      :class="css({
        'width': '100%',
        'minW': '570px',
        'fontSize': 'sm',
        'textAlign': 'left',
        '& th, & td': { p: 'sm', verticalAlign: 'top', textAlign: 'left' },
        '& td': { borderTopWidth: '1px', borderColor: 'border.subtle' },
        '& thead': { bg: 'surface-muted' },
        '& code': { fontSize: 'xs' },
      })"
    >
      <thead><tr><th>{{ column || 'Prop' }}</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
      <tbody>
        <tr
          v-for="([type, value, description, required], name) in rows"
          :key="name"
        >
          <td><code>{{ name }}</code> <strong v-if="required">Required</strong></td>
          <td><code>{{ type }}</code></td>
          <td><code>{{ value }}</code></td>
          <td>{{ description }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
