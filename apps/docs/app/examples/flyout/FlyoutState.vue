<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useFlyout } from '@webflare/ui'

const area = useTemplateRef<HTMLElement>('area')
const { open, openedBy, pin, toggle, setOpen } = useFlyout({ el: area, closeDelay: 250 })
</script>

<template>
  <div
    ref="area"
    @keydown.esc="setOpen(false)"
  >
    <WfButton
      label="Show hint"
      :aria-expanded="open"
      @click="openedBy === 'hover' ? pin() : toggle()"
    />
    <p v-if="open">
      Use a short project name.
    </p>
  </div>
</template>
