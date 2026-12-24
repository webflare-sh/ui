<script setup lang="ts">
const tasks = [
  { name: 'Indexing', value: 42, color: 'primary', size: 'sm' },
  { name: 'Copying', value: 72, color: 'info', size: 'md' },
  { name: 'Complete', value: 100, color: 'success', size: 'lg' },
  { name: 'Interrupted', value: 18, color: 'danger', size: 'md' },
] as const
</script>

<template>
  <WfProgressRoot
    v-for="task in tasks"
    :key="task.name"
    :model-value="task.value"
    :color="task.color"
    :size="task.size"
    :get-value-label="() => task.name"
    show-value
  >
    <template #value="{ percentage }">
      {{ task.name }} · {{ percentage }}%
    </template>
  </WfProgressRoot>
</template>
