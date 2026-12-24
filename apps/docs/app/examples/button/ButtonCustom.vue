<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfButton
    label="Continue"
    icon="arrow-right"
    order="inverse"
    color="primary"
    :css="{ root: css.raw({ borderRadius: 'pill', paddingInline: { base: 'md', md: '3xl' } }) }"
  />
</template>
