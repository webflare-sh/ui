<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const visible = shallowRef(true)
</script>

<template>
  <WfAlertRoot
    v-if="visible"
    :css="{ icon: css.raw({ color: 'neutral' }), description: css.raw({ color: 'neutral' }) }"
    dismissible
    dismiss-label="Hide announcement"
    :messages="[{ description: 'A new version is available.' }]"
    @dismiss="visible = false"
  />
  <WfButton
    v-else
    label="Show announcement"
    @click="visible = true"
  />
</template>
