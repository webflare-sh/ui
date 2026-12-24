import { sva } from 'styled-system/css'

export const progressStyles = sva({
  slots: ['root', 'track', 'indicator', 'value'],
  base: {
    root: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'xs',
      width: '100%',
    },
    track: {
      position: 'relative',
      overflow: 'hidden',
      width: '100%',
      borderRadius: 'pill',
      bgColor: 'grey.700',
    },
    indicator: {
      'position': 'absolute',
      'insetBlock': '0',
      'borderRadius': 'pill',
      'transition': 'width 300ms ease',
      '&[data-indeterminate]': {
        width: '40%',
        animationStyle: 'progressIndeterminate',
      },
    },
    value: {
      fontWeight: '600',
      lineHeight: '1.2',
      color: 'text.muted',
    },
  },
  variants: {
    size: {
      sm: {
        track: {
          height: '3px',
        },
        value: {
          paddingInline: '2xs',
          fontSize: 'sm',
        },
      },
      md: {
        track: {
          height: '6px',
        },
        value: {
          paddingInline: '2xs',
          fontSize: 'sm',
        },
      },
      lg: {
        track: {
          height: '12px',
        },
        value: {
          paddingInline: '2xs',
          fontSize: 'md',
        },
      },
    },
    color: {
      primary: {
        indicator: {
          bgColor: 'primary',
        },
      },
      success: {
        indicator: {
          bgColor: 'success.subtle',
        },
      },
      danger: {
        indicator: {
          bgColor: 'danger.subtle',
        },
      },
      info: {
        indicator: {
          bgColor: 'info.subtle',
        },
      },
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'primary',
  },
})
