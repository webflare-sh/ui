<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfAlertRoot
    :css="{ icon: css.raw({ color: 'neutral' }), description: css.raw({ color: 'neutral' }) }"
    variant="success"
    :messages="[{ description: 'Your draft was saved.' }]"
  />
</template>
