<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <ul :class="css({ display: 'flex', flexWrap: 'wrap', gap: 'md' })">
    <WfCardRoot
      as="li"
      border-radius="sm"
      :border-size="2"
    >
      <WfCardBody>Outlined</WfCardBody>
    </WfCardRoot>
    <WfCardRoot
      as="li"
      color="primary"
      border-radius="xl"
      :border-size="0"
    >
      <WfCardBody>Highlighted</WfCardBody>
    </WfCardRoot>
  </ul>
</template>
