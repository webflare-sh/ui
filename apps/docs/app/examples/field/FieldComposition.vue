<script setup lang="ts">
import { defineComponent, h } from 'vue'
import { useField } from '@webflare/ui'
import { css } from 'styled-system/css'

const ColorInput = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs }) {
    const { controlAttrs } = useField()
    return () => h('input', { ...controlAttrs(attrs), type: 'color' })
  },
})
</script>

<template>
  <WfFieldBase message="Choose a highlight color.">
    <WfFieldLabel label="Accent" />
    <ColorInput
      name="accent"
      :class="css({ width: '100%' })"
    />
    <WfFieldMessage />
    <WfFieldError />
  </WfFieldBase>
</template>
