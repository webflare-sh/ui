<script setup lang="ts">
import { shallowRef } from 'vue'

const count = shallowRef(5)
</script>

<template>
  <label for="file-count">Files copied</label>
  <input
    id="file-count"
    v-model.number="count"
    type="range"
    min="0"
    max="12"
  >
  <WfProgressRoot
    :model-value="count"
    :max="12"
    show-value
    :get-value-label="() => 'Files copied'"
    :get-value-text="(value, max) => value + ' of ' + max + ' files'"
  >
    <template #value="{ modelValue, max, percentage }">
      {{ modelValue }} of {{ max }} files ({{ percentage }}%)
    </template>
  </WfProgressRoot>
</template>
