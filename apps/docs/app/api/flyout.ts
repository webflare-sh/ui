import type { ComposableReference, Reference } from './types'

export const flyout: Reference = [
  {
    name: 'FlyoutRoot',
    description: 'Manages visibility internally. There is no open model.',
    props: {
      icon: ['string', '—', 'Full icon classes before the label.'],
      label: ['string', '—', 'Trusted HTML for the trigger. Its visible text provides the default accessible name.'],
      ariaLabel: ['string', '—', 'Plain accessible name for the built-in trigger.'],
      direction: ['\'left\' | \'right\'', 'left', 'Edge aligned with the trigger.'],
      openOnHover: ['boolean', 'true', 'Enable mouse hover in addition to click.'],
      css: ['FlyoutRootCss', '—', 'Override individual parts.'],
    },
    slots: {
      'trigger': '{ open, toggle, triggerProps } · Bind triggerProps to a single button. It already handles activation.',
      'trigger-label': 'Replaces the built-in label.',
      'trigger-icon': '{ open } · Trailing icon inside the button.',
      'dropdown': '{ open } · Replaces the default dropdown. Include FlyoutDropdown.',
      'default': 'Content inside the default dropdown.',
    },
    css: ['root', 'trigger', 'content'],
  },
  {
    name: 'FlyoutDropdown',
    description: 'Prefers the bottom edge of the trigger. The panel can flip or shift to stay in view.',
    props: {
      direction: ['\'left\' | \'right\'', 'context', 'Override the root alignment. Falls back to left.'],
      css: ['FlyoutDropdownCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Panel content.',
    },
    css: ['root'],
  },
]

export const composables = [{
  name: 'useFlyout',
  signature: 'useFlyout(options?)',
  description: 'Manages hover and click state for custom markup. Supply your own positioning, focus handling and dismissal.',
  parameters: {
    openOnHover: ['MaybeRefOrGetter<boolean>', 'true', 'Enable mouse hover with a value, ref or getter.'],
    closeDelay: ['number', '150', 'Milliseconds to wait after the mouse leaves.'],
    el: ['Ref<HTMLElement | null | undefined>', '—', 'Attach pointer listeners to this element on mount.'],
  },
  returns: {
    open: 'Readonly<Ref<boolean>> · Whether the panel is open.',
    openedBy: 'Readonly<Ref<\'hover\' | \'click\' | null>> · Opening reason, or null when closed.',
    setOpen: '(value: boolean, reason?: FlyoutOpenReason) => void · Cancel the timer and set visibility. Defaults to click.',
    toggle: '() => void · Invert visibility with the click reason.',
    pin: '() => void · Change a hover opening to a click opening.',
    onPointerEnter: '(event: PointerEvent | MouseEvent) => void · Cancel closing and open on mouse entry.',
    onPointerLeave: '(event: PointerEvent | MouseEvent) => void · Schedule a hover-opened panel to close.',
  },
}] satisfies ComposableReference
