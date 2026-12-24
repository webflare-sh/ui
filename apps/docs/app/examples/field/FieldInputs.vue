<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const quantity = shallowRef('2')
const date = shallowRef('')
const notes = shallowRef('')
</script>

<template>
  <div :class="css({ display: 'grid', gap: 'md', width: '360px' })">
    <WfFieldInput
      v-model="quantity"
      type="number"
      label="Quantity"
      size="sm"
      min="1"
    />
    <WfFieldInput
      v-model="date"
      type="date"
      label="Delivery date"
    />
    <WfFieldTextarea
      v-model="notes"
      label="Notes"
      :rows="3"
      placeholder="Delivery instructions"
      size="lg"
    />
  </div>
</template>
