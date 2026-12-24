<script setup lang="ts">
/**
 * @component FieldMessage
 * @description Helper text. Reads the Field.Base context when `message` is omitted.
 * Rendered as HTML.
 */
import { useFeedback, type FeedbackProps } from './useFeedback'

const props = defineProps<FeedbackProps>()
const { id, message, classes } = useFeedback(props, 'message')
</script>

<template>
  <span
    v-if="message || $slots.default"
    :id="id"
    :class="[classes, props.class]"
  >
    <slot><span v-html="message" /></slot>
  </span>
</template>
