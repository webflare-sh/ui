<script setup lang="ts">
import { shallowRef } from 'vue'
import { css } from 'styled-system/css'

const title = shallowRef('')
const saved = shallowRef('')
</script>

<template>
  <form
    :class="css({ display: 'grid', gap: 'sm' })"
    @submit.prevent="saved = title"
    @reset="title = ''; saved = ''"
  >
    <WfFieldInput
      v-model="title"
      label="Draft title"
      required
    />
    <WfButton
      label="Save"
      type="submit"
      color="primary"
      full-width
      :disabled="!title"
    />
    <WfButton
      label="Reset"
      type="reset"
      color="transparent"
    />
    <output v-if="saved">Saved “{{ saved }}”</output>
  </form>
</template>
