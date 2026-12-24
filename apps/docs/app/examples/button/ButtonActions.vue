<script setup lang="ts">
import { shallowRef } from 'vue'

const status = shallowRef('')
</script>

<template>
  <WfButton
    label="Save draft"
    @click="status = 'Draft saved'"
  />
  <WfButton
    label="Publish"
    color="primary"
    @click="status = 'Published'"
  />
  <span role="status">{{ status }}</span>
</template>
