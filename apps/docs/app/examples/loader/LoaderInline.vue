<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <WfCardRoot>
    <WfCardBody :css="{ root: css.raw({ display: 'flex', gap: 'sm', alignItems: 'center' }) }">
      <WfLoader
        :size="20"
        label="Checking files"
      />
      <span aria-hidden="true">Checking files…</span>
    </WfCardBody>
  </WfCardRoot>
</template>
