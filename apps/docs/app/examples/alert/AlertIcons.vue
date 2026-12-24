<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfAlertRoot
    :css="{ description: css.raw({ color: 'neutral' }) }"
    :messages="[{ description: 'Only invited members have access.' }]"
  >
    <template #icon>
      <span
        class="icon icon-lock-simple-bold"
        aria-hidden="true"
      />
    </template>
  </WfAlertRoot>
  <WfAlertRoot
    :css="{ description: css.raw({ color: 'neutral' }) }"
    hide-icon
    :messages="[{ description: 'No pending invitations.' }]"
  />
</template>
