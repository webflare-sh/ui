import { sva } from 'styled-system/css'

export const listStyles = sva({
  slots: ['list', 'item', 'marker'],
  base: {
    list: {
      display: 'flex',
      flexDirection: 'column',
      flexWrap: 'wrap',
      gap: 'xs',
    },
    item: {
      display: 'inline-flex',
      gap: 'sm',
    },
    marker: {
      display: 'inline-flex',
      alignSelf: 'flex-start',
      translate: '0 calc(0.5lh - 50%)',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '5xl',
      flexShrink: 0,
    },
  },
  variants: {
    size: {
      sm: {
        item: {
          fontSize: 'sm',
        },
        marker: {
          'width': 'icon.sm',
          'height': 'icon.sm',
          '& .icon': {
            fontSize: '2xs',
          },
        },
      },
      md: {
        item: {
          fontSize: 'md',
        },
        marker: {
          'width': 'icon.md',
          'height': 'icon.md',
          '& .icon': {
            fontSize: 'xs',
          },
        },
      },
      lg: {
        item: {
          fontSize: 'lg',
        },
        marker: {
          'width': 'icon.lg',
          'height': 'icon.lg',
          '& .icon': {
            fontSize: 'md',
          },
        },
      },
    },
    state: {
      default: {
        marker: {
          color: 'neutral',
          backgroundColor: 'neutral/15',
        },
      },
      primary: {
        marker: {
          color: { base: 'brand.900', _dark: 'brand.300', _osDark: 'brand.300' },
          backgroundColor: 'accent-border',
        },
      },
      success: {
        marker: {
          color: { base: 'success.text', _dark: 'green.300', _osDark: 'green.300' },
          backgroundColor: 'success.subtle',
        },
      },
      danger: {
        marker: {
          color: { base: 'danger.text', _dark: 'red.300', _osDark: 'red.300' },
          backgroundColor: 'danger.subtle',
        },
      },
      info: {
        marker: {
          color: { base: 'info.text', _dark: 'blue.300', _osDark: 'blue.300' },
          backgroundColor: 'info.subtle',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
    state: 'default',
  },
})
