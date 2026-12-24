<script setup lang="ts">
import { withCss } from '../../internal/css'
import type { FieldPartCss } from './types'
import { defaultFieldStyles as styles } from './styles'

const props = defineProps<{ css?: FieldPartCss }>()
</script>

<template>
  <span
    :class="withCss(styles.required, props.css?.root)"
    aria-hidden="true"
  >*</span>
</template>
