<script setup lang="ts">
import { shallowRef } from 'vue'

const enabled = shallowRef(true)
</script>

<template>
  <WfSwitchRoot
    v-model="enabled"
    label="Autosave"
  />
  <output>{{ enabled ? 'Saving automatically' : 'Manual saves only' }}</output>
</template>
