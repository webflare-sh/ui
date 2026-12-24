<script setup lang="ts">
import { computed, shallowRef } from 'vue'

const name = shallowRef('')
const error = computed(() => name.value && name.value.length < 3 ? 'Enter at least three characters.' : null)
</script>

<template>
  <WfFieldInput
    v-model="name"
    name="project"
    label="Project name"
    placeholder="Design system"
    message="Use 3 to 32 characters."
    maxlength="32"
    required
    :error="error"
  />
</template>
