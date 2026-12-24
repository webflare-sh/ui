import { sva } from 'styled-system/css'

export const flyoutStyles = sva({
  slots: ['root', 'trigger', 'content'],
  base: {
    root: {
      position: 'relative',
      zIndex: 20,
    },
    trigger: {
      cursor: 'pointer',
      fontFamily: 'inherit',
    },
    content: {
      'zIndex': 50,
      // Keep the gap on the trigger side, including when the panel flips above it.
      'paddingTop': 'sm',
      '&[data-side="top"]': {
        paddingTop: '0',
        paddingBottom: 'sm',
      },
      'outline': 'none',
      '&[data-open]': {
        animationName: 'flyoutIn',
        animationDuration: '200ms',
      },
      '&[data-ending-style]': {
        animationName: 'flyoutOut',
        animationDuration: '200ms',
      },
    },
  },
})

export const rawFlyoutStyles = flyoutStyles.raw()
