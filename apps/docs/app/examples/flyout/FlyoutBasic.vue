<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfFlyoutRoot
    label="Project access"
    :css="{ trigger: css.raw({ display: 'flex', alignItems: 'center', gap: 'xs' }) }"
    icon="icon icon-lock-simple-bold"
  >
    <WfCardRoot>
      <WfCardBody>Invite only</WfCardBody>
    </WfCardRoot>
  </WfFlyoutRoot>
</template>
