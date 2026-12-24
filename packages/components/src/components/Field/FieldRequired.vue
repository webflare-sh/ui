<script setup lang="ts">
import { withCss } from '../../internal/css'
import type { FieldPartCss } from './types'
import { fieldStyles } from './styles'

const props = defineProps<{ css?: FieldPartCss }>()
const styles = fieldStyles.raw()
</script>

<template>
  <span
    :class="withCss(styles.required, props.css?.root)"
    aria-hidden="true"
  >*</span>
</template>
