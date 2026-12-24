<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'md' })">
    <WfSwitchRoot
      size="sm"
      label="Line numbers"
    />
    <WfSwitchRoot label="Word wrap" />
    <WfSwitchRoot
      size="lg"
      label="Read only"
      disabled
      :model-value="true"
    />
  </div>
</template>
