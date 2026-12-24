<script setup lang="ts">
import { shallowRef } from 'vue'

const open = shallowRef(false)
</script>

<template>
  <WfButton
    label="Open dialog"
    color="primary"
    @click="open = true"
  />
  <WfDialogRoot
    v-model:open="open"
    title="Draft saved"
    description="Your changes are ready to review."
  >
    <WfButton
      label="Done"
      color="primary"
      @click="open = false"
    />
  </WfDialogRoot>
</template>
