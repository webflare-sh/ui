<script setup lang="ts">
/**
 * @component Button
 * @description Renders a `<button>`, or an `<a>` when `href` is set.
 *
 * @slot default - Replaces the visible label and keeps the optional icon.
 * @prop {string|null} [label] - Button text, rendered as HTML. Sanitize untrusted strings before passing them.
 * @prop {string|null} [icon] - Icon name, rendered as `icon icon-<name>`.
 * @prop {string|null} [href] - Renders an anchor with this `href`.
 * @prop {'button'|'submit'|'reset'|null} [type] - Button type. Defaults to `button`. Ignored for links.
 * @prop {'secondary'|'primary'|'transparent'} [color='secondary'] - Color scheme.
 * @prop {'sm'|'md'|'lg'} [size='md'] - Size.
 * @prop {'regular'|'inverse'} [order='regular'] - Icon before or after the label.
 * @prop {boolean} [fullWidth=false] - Stretch to the container width.
 * @prop {boolean} [external=false] - For links: open in a new tab with `rel="noopener noreferrer"`.
 * @prop {boolean} [disabled=false] - Disable the button. A disabled link loses its `href` and gets `aria-disabled`.
 * @prop {ButtonCss} [css] - Style overrides (`root`). Wrap values in `css.raw()`.
 *
 * @example
 * <Button label="Click me" />
 * <Button label="Visit Site" href="https://example.com" external />
 * <Button color="primary" size="lg" label="Large Primary Button" />
 */
import { computed } from 'vue'
import { Button as SdkButton } from '@ui-sdk/vue/button'
import { contentText } from '../../internal/content'
import { buttonStyles } from './styles'
import { withCss, type CssMap } from '../../internal/css'

export type ButtonCss = CssMap<'root'>

defineOptions({ name: 'WfButton' })

const props = withDefaults(defineProps<{
  label?: string | null
  icon?: string | null
  href?: string | null
  type?: 'button' | 'submit' | 'reset' | null
  color?: 'secondary' | 'primary' | 'transparent'
  size?: 'sm' | 'md' | 'lg'
  fullWidth?: boolean
  order?: 'regular' | 'inverse'
  external?: boolean
  disabled?: boolean
  css?: ButtonCss
}>(), {
  label: null,
  icon: null,
  href: null,
  type: null,
  color: 'secondary',
  size: 'md',
  order: 'regular',
})

/** `title` is an attribute, so an HTML label is reduced to its text. */
const title = computed(() => props.label ? contentText(props.label) : undefined)

const linkAttrs = computed(() => {
  // The SDK assumes a button until it binds to the element after SSR.
  const attrs = { type: undefined, disabled: undefined }
  if (props.disabled) {
    return { ...attrs, href: undefined, role: 'link' }
  }
  const href = props.href ?? undefined
  return props.external
    ? { ...attrs, href, target: '_blank', rel: 'noopener noreferrer' }
    : { ...attrs, href }
})

const buttonClass = computed(() => withCss(
  buttonStyles.raw({
    color: props.color,
    size: props.size,
    order: props.order,
    fullWidth: props.fullWidth,
  }),
  props.css?.root,
))
</script>

<template>
  <SdkButton
    :type="props.type ?? 'button'"
    :disabled="props.disabled"
    :class="['btn', buttonClass]"
    :title="title"
  >
    <template
      v-if="props.href"
      #render="{ props: link, children }"
    >
      <a v-bind="{ ...link, ...linkAttrs }">
        <component :is="children" />
      </a>
    </template>

    <span
      v-if="props.icon"
      :class="[
        'btn-icon',
        'icon',
        `icon-${props.icon}`,
      ]"
      aria-hidden="true"
    />

    <slot>
      <span
        v-if="props.label"
        class="btn-label"
        v-html="props.label"
      />
    </slot>
  </SdkButton>
</template>
