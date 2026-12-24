<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue'

const busy = shallowRef(false)
const done = shallowRef(false)
let timer: ReturnType<typeof setTimeout>

function refresh() {
  busy.value = true
  timer = setTimeout(() => {
    busy.value = false
    done.value = true
  }, 1500)
}

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <WfButton
    :disabled="busy"
    label="Refresh"
    @click="refresh"
  />
  <WfLoader
    v-if="busy"
    label="Refreshing"
    :size="24"
  />
  <output v-else-if="done">Up to date</output>
</template>
