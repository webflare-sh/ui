<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const open = shallowRef(false)
const archived = shallowRef(false)
</script>

<template>
  <WfButton
    :label="archived ? 'Undo archive' : 'Archive draft'"
    @click="archived ? archived = false : open = true"
  />
  <WfDialogRoot
    v-model:open="open"
    :css="{ content: css.raw({ maxWidth: '420px' }), body: css.raw({ display: 'flex', justifyContent: 'end', gap: 'sm' }) }"
  >
    <template #title>
      Archive draft?
    </template>
    <template #description>
      You can <strong>restore</strong> this draft later.
    </template>
    <template #close-icon>
      <span
        class="icon icon-x"
        aria-hidden="true"
      />
    </template>
    <WfButton
      label="Cancel"
      @click="open = false"
    />
    <WfButton
      label="Archive"
      color="primary"
      @click="archived = true; open = false"
    />
  </WfDialogRoot>
</template>
