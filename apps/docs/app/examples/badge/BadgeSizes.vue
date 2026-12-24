<script setup lang="ts">
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <WfBadgeRoot
    v-for="size in sizes"
    :key="size"
    :size="size"
    color="primary"
    label="Featured"
  />
</template>
