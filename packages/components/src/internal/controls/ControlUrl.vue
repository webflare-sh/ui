<script setup lang="ts">
/**
 * @component ControlUrl
 * @description URL input group with a clickable http(s) prefix and paste sanitization.
 */
import { computed, ref, watch } from 'vue'
import { Button } from '@ui-sdk/vue/button'
import { Input } from '@ui-sdk/vue/input'
import { urlStyles } from './urlStyles'
import { withCss } from '../css'
import { useFieldControl } from './useFieldControl'
import type { UrlCss, ControlSize, ControlValid } from './types'
import {
  type UrlProtocol,
  joinUrl,
  parseUrlValue,
  sanitizeHostPathInput,
} from './urlUtils'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<{
  id?: string
  name?: string
  placeholder?: string | null
  disabled?: boolean
  required?: boolean
  autocomplete?: string | null
  size?: ControlSize
  valid?: ControlValid
  defaultProtocol?: UrlProtocol
  css?: UrlCss
  class?: unknown
}>(), {
  autocomplete: 'url',
  size: 'md',
  valid: 'none',
  defaultProtocol: 'https',
})

const model = defineModel<string | null>()

const { valid, controlAttrs } = useFieldControl(props)

const protocol = ref<UrlProtocol>(props.defaultProtocol)
const hostPath = ref('')

watch(
  model,
  (value) => {
    if (!(value ?? '').trim()) {
      hostPath.value = ''
      return
    }
    const parsed = parseUrlValue(value, props.defaultProtocol)
    protocol.value = parsed.protocol
    hostPath.value = parsed.hostPath
  },
  { immediate: true },
)

const fullUrl = computed(() => joinUrl(protocol.value, hostPath.value))
const protocolLabel = computed(() => `${protocol.value}://`)
const isSecure = computed(() => protocol.value === 'https')

const styles = computed(() => urlStyles.raw({
  size: props.size,
  valid: valid.value,
  secure: isSecure.value,
}))

const emitJoined = () => {
  model.value = fullUrl.value
}

const toggleProtocol = () => {
  if (props.disabled) return
  protocol.value = protocol.value === 'https' ? 'http' : 'https'
  emitJoined()
}

const handleInput = (value: string) => {
  const sanitized = sanitizeHostPathInput(value)
  if (sanitized.protocol) {
    protocol.value = sanitized.protocol
  }
  hostPath.value = sanitized.hostPath
  emitJoined()
}
</script>

<template>
  <div :class="withCss(styles.root, props.css?.root)">
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="fullUrl"
      :disabled="disabled"
    >

    <Button
      type="button"
      :class="withCss(styles.protocol, props.css?.protocol)"
      :disabled="disabled"
      :aria-label="`Toggle protocol, currently ${protocolLabel}`"
      @click="toggleProtocol"
    >
      <span
        class="icon"
        :class="isSecure ? 'icon-lock-simple-bold' : 'icon-lock-simple-open-bold'"
        aria-hidden="true"
      />
      <span>{{ protocolLabel }}</span>
    </Button>

    <Input
      inputmode="url"
      v-bind="controlAttrs($attrs)"
      type="text"
      :class="[withCss(styles.input, props.css?.input), props.class]"
      :placeholder="placeholder || undefined"
      :value="hostPath"
      :disabled="disabled"
      :required="required"
      :autocomplete="autocomplete || undefined"
      @update:value="handleInput"
    />
  </div>
</template>
