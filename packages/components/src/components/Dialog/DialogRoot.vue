<script setup lang="ts">
/**
 * @component DialogRoot
 * @description Modal dialog built on UI SDK Dialog.
 *
 * @prop {boolean} [open=false] - Controlled open state (`v-model:open`).
 * @prop {string} [title] - Trusted HTML for the dialog title.
 * @prop {string} [description] - Trusted HTML for the dialog description.
 * @prop {string} [closeLabel='Close'] - Accessible label for the close button.
 * @prop {DialogCss} [css] - Style overrides per slot. Wrap values in `css.raw()`.
 *
 * @slot default - Dialog body content.
 * @slot title - Content inside the dialog title.
 * @slot description - Content inside the dialog description.
 * @slot close-icon - Override the close button icon.
 * @slot header - Supply a DialogTitle or an explicit accessible name and a visible DialogClose.
 */
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@ui-sdk/vue/dialog'
import { dialogStyles } from './styles'
import { withCss, type CssMap } from '../../internal/css'

export type DialogCss = CssMap<'overlay' | 'content' | 'header' | 'titleWrap' | 'title' | 'description' | 'close' | 'body'>

const open = defineModel<boolean>('open', { default: false })

const props = withDefaults(defineProps<{
  ariaLabel?: string
  ariaLabelledby?: string
  title?: string
  description?: string
  closeLabel?: string
  css?: DialogCss
}>(), {
  closeLabel: 'Close',
})

// The SDK links a DialogTitle in either the built-in or a custom header.
// Supplying a name suppresses its speculative title reference during SSR.
const styles = dialogStyles.raw()
</script>

<template>
  <Dialog
    v-model:open="open"
    modal
    presentation="dialog"
    close-on-outside-press
  >
    <DialogBackdrop :class="withCss(styles.overlay, props.css?.overlay)" />
    <DialogContent
      :aria-label="ariaLabel || (ariaLabelledby || title || $slots.title || $slots.header ? undefined : 'Dialog')"
      :aria-labelledby="ariaLabelledby"
      :class="withCss(styles.content, props.css?.content)"
    >
      <slot name="header">
        <div :class="withCss(styles.header, props.css?.header)">
          <div :class="withCss(styles.titleWrap, props.css?.titleWrap)">
            <DialogTitle
              v-if="props.title || $slots.title"
              :class="withCss(styles.title, props.css?.title)"
            >
              <slot name="title">
                <span v-html="props.title" />
              </slot>
            </DialogTitle>
            <DialogDescription
              v-if="props.description || $slots.description"
              :class="withCss(styles.description, props.css?.description)"
            >
              <slot name="description">
                <span v-html="props.description" />
              </slot>
            </DialogDescription>
          </div>
          <DialogClose
            type="button"
            :aria-label="props.closeLabel"
            :class="withCss(styles.close, props.css?.close)"
          >
            <slot name="close-icon">
              <span
                class="icon icon-x-bold"
                aria-hidden="true"
              />
            </slot>
          </DialogClose>
        </div>
      </slot>
      <div :class="withCss(styles.body, props.css?.body)">
        <slot />
      </div>
    </DialogContent>
  </Dialog>
</template>
