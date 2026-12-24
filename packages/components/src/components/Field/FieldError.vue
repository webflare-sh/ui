<script setup lang="ts">
/**
 * @component FieldError
 * @description Error text. Reads the Field.Base context when `message` is omitted.
 * Rendered as HTML.
 */
import { useFeedback, type FeedbackProps } from './useFeedback'

const props = defineProps<FeedbackProps>()
const { id, message, classes } = useFeedback(props, 'error')
</script>

<template>
  <span
    v-if="message || $slots.default"
    :id="id"
    :class="[classes, props.class]"
    role="alert"
  >
    <slot><span v-html="message" /></slot>
  </span>
</template>
