<script setup lang="ts">
/**
 * @component FlyoutRoot
 * @description Dropdown panel built on UI SDK Popover. Opens on mouse hover and on click.
 * Escape and an outside click close it. A click while it is hover-open pins it open.
 *
 * @slot trigger - Replaces the trigger button. Bind `triggerProps` to a single button.
 * Slot props: `{ open, toggle, triggerProps }`.
 * @slot trigger-label - Replaces the label inside the default trigger.
 * @slot trigger-icon - Appended inside the default trigger. Slot props: `{ open }`.
 * @slot dropdown - Replaces the default `Flyout.Dropdown`. Keep the panel inside a
 * `Flyout.Dropdown` so Escape, outside clicks, and positioning still work.
 * @slot default - Panel content.
 */
import type { ChangeDetails } from '@ui-sdk/core'
import { Popover, PopoverTrigger, type PopoverOpenChangeReason } from '@ui-sdk/vue/popover'
import { provide, shallowRef, toRef } from 'vue'
import { flyoutStyles } from './styles'
import { withCss } from '../../internal/css'
import FlyoutDropdown from './FlyoutDropdown.vue'
import { FlyoutContextKey, type FlyoutRootCss } from './types'

export interface Props {
  /** Icon class(es) rendered before the label, e.g. `icon icon-caret-down`. */
  icon?: string
  label?: string
  ariaLabel?: string
  /** Side the panel aligns to. @default 'left' */
  direction?: 'left' | 'right'
  /** Open while a mouse hovers the flyout. @default true */
  openOnHover?: boolean
  css?: FlyoutRootCss
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'left',
  openOnHover: true,
})

const open = shallowRef(false)
const toggle = () => {
  open.value = !open.value
}

provide(FlyoutContextKey, { direction: toRef(props, 'direction') })

// The SDK ignores touch hover but also opens for a hovering pen.
function onOpenChange(next: boolean, details: ChangeDetails<PopoverOpenChangeReason>) {
  if (next && details.reason === 'trigger-hover' && details.event?.pointerType !== 'mouse') {
    details.cancel()
  }
}

const styles = flyoutStyles.raw()
</script>

<template>
  <Popover
    v-model:open="open"
    :open-on-hover="props.openOnHover"
    :delay="0"
    :close-delay="150"
    :modal="false"
    presentation="popover"
    @open-change="onOpenChange"
  >
    <div :class="withCss(styles.root, props.css?.root)">
      <PopoverTrigger v-if="$slots.trigger">
        <template #render="{ props: triggerProps }">
          <slot
            name="trigger"
            :open="open"
            :toggle="toggle"
            :trigger-props="triggerProps"
          />
        </template>
      </PopoverTrigger>
      <PopoverTrigger
        v-else
        :class="[withCss(styles.trigger, props.css?.trigger), open ? 'active' : null]"
        :aria-label="ariaLabel || label"
      >
        <span
          v-if="props.icon"
          :class="props.icon"
          aria-hidden="true"
        />
        <slot name="trigger-label">
          <span v-html="label" />
        </slot>
        <slot
          name="trigger-icon"
          :open="open"
        />
      </PopoverTrigger>

      <slot
        name="dropdown"
        :open="open"
      >
        <FlyoutDropdown :css="{ root: props.css?.content }">
          <slot />
        </FlyoutDropdown>
      </slot>
    </div>
  </Popover>
</template>
