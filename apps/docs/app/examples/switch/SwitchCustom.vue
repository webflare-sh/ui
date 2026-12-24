<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const sync = shallowRef(true)
const track = css.raw({
  '&[data-state="checked"]': {
    bgColor: { base: 'green.700', _dark: 'green.600', _osDark: 'green.600' },
  },
})
</script>

<template>
  <WfSwitchRoot
    v-model="sync"
    label="Sync changes"
    :css="{ track }"
  />
</template>
