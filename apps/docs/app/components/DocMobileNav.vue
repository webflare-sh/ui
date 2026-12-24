<script setup lang="ts">
import { css } from 'styled-system/css'
import { repository } from '~/navigation'

const open = shallowRef(false)
const trigger = useTemplateRef('trigger')
watch(open, (value) => {
  if (!value) nextTick(() => trigger.value?.focus())
})
</script>

<template>
  <button
    ref="trigger"
    type="button"
    aria-label="Menu"
    aria-haspopup="dialog"
    :aria-expanded="open"
    :class="css({ display: { lg: 'none' }, p: 'xs' })"
    @click="open = true"
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      aria-hidden="true"
    >
      <path d="M1 4h18M1 10h18M1 16h18" />
    </svg>
  </button>
  <WfDialogRoot
    v-model:open="open"
    title="Navigation"
    description="Webflare UI documentation"
    :css="{
      content: css.raw({ left: 0, top: 0, transform: 'none', width: 'min(88vw, 320px)', height: '100dvh', maxHeight: '100dvh', borderRadius: '0' }),
      body: css.raw({ p: 'lg' }),
    }"
  >
    <DocSidebar @select="open = false" />
    <a
      :href="repository"
      :class="css({ display: 'block', mt: 'xl', fontWeight: 'semibold' })"
    >GitHub</a>
  </WfDialogRoot>
</template>
