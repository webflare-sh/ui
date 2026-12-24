<script setup lang="ts">
import { shallowRef } from 'vue'

const website = shallowRef('https://example.com')
</script>

<template>
  <WfFieldUrl
    v-model="website"
    name="website"
    label="Website"
    placeholder="example.com"
  />
  <output>{{ website }}</output>
</template>
