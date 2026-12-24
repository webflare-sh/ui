import type { Reference } from './types'

export const flyout: Reference = [
  {
    name: 'FlyoutRoot',
    description: 'Manages visibility internally. There is no open model.',
    props: {
      icon: ['string', '—', 'Icon name without the icon- prefix.'],
      label: ['string', '—', 'Trusted HTML for the trigger. Its visible text provides the default accessible name.'],
      ariaLabel: ['string', '—', 'Plain accessible name for the built-in trigger.'],
      align: ['\'start\' | \'end\'', 'start', 'Edge aligned with the trigger.'],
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
      align: ['\'start\' | \'end\'', 'context', 'Override the root alignment. Falls back to start.'],
      css: ['FlyoutDropdownCss', '—', 'Override the root styles.'],
    },
    slots: {
      default: 'Panel content.',
    },
    css: ['root'],
  },
]
