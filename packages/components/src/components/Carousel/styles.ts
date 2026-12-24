import { sva } from 'styled-system/css'

export const carouselStyles = sva({
  slots: ['root', 'viewport', 'content', 'item', 'navigation', 'button', 'indicators', 'indicator'],
  base: {
    root: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      minWidth: '0',
      gap: 'md',
    },
    viewport: {
      'scrollbarWidth': 'none',
      '&[data-dragging]': { cursor: 'grabbing' },
      '_focusVisible': { outlineOffset: '2px' },
    },
    content: {
      'gap': 'md',
      '&[data-orientation="vertical"]': { height: '100%' },
    },
    item: {
      display: 'flex',
      flex: '0 0 100%',
      minWidth: '0',
      minHeight: '0',
    },
    navigation: {
      display: 'flex',
      alignItems: 'center',
      gap: 'xs',
    },
    button: {
      fontFamily: 'inherit',
      fontSize: 'sm',
      fontWeight: 'semibold',
      color: 'neutral',
      bgColor: 'neutral.subtle',
      borderRadius: 'pill',
      paddingBlock: 'xs',
      paddingInline: 'md',
      cursor: 'pointer',
      _hover: { bgColor: 'border.hover' },
      _disabled: { opacity: 0.45, cursor: 'not-allowed' },
      _focusVisible: { outlineOffset: '2px' },
    },
    indicators: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      _hidden: { display: 'none' },
    },
    indicator: {
      padding: 'xs',
      color: 'text.muted',
      cursor: 'pointer',
      _after: {
        content: '""',
        display: 'block',
        width: '8px',
        height: '8px',
        borderRadius: 'pill',
        bgColor: 'currentColor',
      },
      _hover: { color: 'neutral' },
      _selected: {
        color: 'accent-text',
        _after: { transform: 'scale(1.5)' },
      },
    },
  },
})

export const rawCarouselStyles = carouselStyles.raw()
