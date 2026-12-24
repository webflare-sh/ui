<script setup lang="ts">
import { css } from 'styled-system/css'

const props = defineProps<{ text: string, label?: string }>()
const feedback = shallowRef('')
let timer: ReturnType<typeof setTimeout>

async function copy() {
  try {
    await navigator.clipboard.writeText(props.text)
    feedback.value = 'Copied'
  }
  catch {
    feedback.value = 'Copy failed'
  }
  clearTimeout(timer)
  timer = setTimeout(() => feedback.value = '', 2000)
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <button
    type="button"
    :aria-label="label || 'Copy'"
    :class="css({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'xs', fontSize: 'sm', fontWeight: 'semibold', borderRadius: 'md', minW: '5.5rem', py: 'xs', _hover: { bg: 'neutral.subtle' } })"
    @click="copy"
  >
    <svg
      v-if="!feedback"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      stroke="currentColor"
      fill="none"
      stroke-width="1.4"
      aria-hidden="true"
    >
      <rect
        x="5"
        y="5"
        width="10"
        height="10"
        rx="2"
      /><path d="M11 3a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2" />
    </svg>
    <span aria-live="polite">{{ feedback || 'Copy' }}</span>
  </button>
</template>
