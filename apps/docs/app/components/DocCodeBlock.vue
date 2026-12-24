<script setup lang="ts">
import { css } from 'styled-system/css'

defineProps<{ code: Snippet, label?: string, expandable?: boolean, compact?: boolean }>()
const expanded = shallowRef(false)
const id = useId()
</script>

<template>
  <div
    :class="css({
      'bg': 'surface-muted',
      'borderColor': 'border.card',
      'borderWidth': '1px',
      'borderRadius': 'lg',
      'minW': 0,
      '&[data-demo=true]': { borderWidth: 0, borderTopWidth: '1px', borderTopRadius: 0 },
      '&[data-compact=true]': { display: 'flex', alignItems: 'center', justifyContent: 'space-between', pr: '2xs' },
      '&[data-compact=true] pre': { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' },
      '& pre': { overflowX: 'auto', p: 'md', lineHeight: 'relaxed' },
    })"
    :data-demo="expandable"
    :data-compact="compact"
  >
    <div
      v-if="!compact"
      :class="css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pl: 'md', pr: 'xs', py: '2xs', fontSize: 'sm', fontWeight: 'semibold' })"
    >
      <button
        v-if="expandable"
        type="button"
        :aria-expanded="expanded"
        :aria-controls="id"
        @click="expanded = !expanded"
      >
        {{ expanded ? 'Hide code' : 'View code' }}
        <span
          class="icon"
          :class="expanded ? 'icon-caret-up' : 'icon-caret-down'"
          aria-hidden="true"
        />
      </button>
      <span v-else>{{ label || code.lang }}</span>
      <DocCopyButton :text="code.source" />
    </div>
    <div
      v-show="!expandable || expanded"
      :id="id"
      :class="css({ minW: 0 })"
      v-html="code.html"
    />
    <DocCopyButton
      v-if="compact"
      :text="code.source"
    />
  </div>
</template>
