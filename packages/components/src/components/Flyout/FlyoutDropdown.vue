<script setup lang="ts">
/**
 * @component FlyoutDropdown
 * @description The flyout panel (UI SDK PopoverContent). Use it inside `Flyout.Root`,
 * usually through the root's `dropdown` slot.
 */
import { computed, inject } from 'vue'
import { PopoverContent } from '@ui-sdk/vue/popover'
import { flyoutStyles } from './styles'
import { withCss } from '../../internal/css'
import { FlyoutContextKey, type FlyoutDropdownCss } from './types'

const props = defineProps<{
  /** Side the panel aligns to. Defaults to the root's `direction`. */
  direction?: 'left' | 'right'
  css?: FlyoutDropdownCss
}>()

const flyout = inject(FlyoutContextKey, null)

const align = computed(() => (props.direction ?? flyout?.direction.value ?? 'left') === 'left' ? 'start' : 'end')

const styles = flyoutStyles.raw()
</script>

<template>
  <PopoverContent
    side="bottom"
    :align="align"
    :side-offset="0"
    :class="withCss(styles.content, props.css?.root)"
  >
    <slot />
  </PopoverContent>
</template>
