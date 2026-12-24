import { defineConfig } from '@pandacss/dev'

export default defineConfig({
  preflight: true,
  designSystem: '@webflare/ui',
  include: ['./app/**/*.{js,ts,vue}'],
  outdir: 'styled-system',
  conditions: {
    extend: { osDark: '.dark &, .dark&' },
  },
  globalCss: {
    'html': { fontFamily: 'sans', bg: 'surface', color: 'neutral', scrollPaddingTop: '6rem' },
    'code, pre': { fontFamily: 'mono', fontSize: 'sm' },
    'button, summary': { cursor: 'pointer' },
    'a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, summary:focus-visible': {
      outline: '2px solid token(colors.neutral) !important',
      outlineOffset: '3px',
    },
  },
})
