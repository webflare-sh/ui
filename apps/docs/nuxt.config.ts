import { fileURLToPath } from 'node:url'
import { version } from '@webflare/ui/package.json'
import { highlight } from './scripts/highlight'

const workspace = process.env.WF_UI_DOCS_DEV === '1'

export default defineNuxtConfig({
  modules: [workspace ? './scripts/workspace' : '@webflare/ui/nuxt'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', href: '/favicon.svg' }],
      titleTemplate: '%s · Webflare UI',
      script: [{
        key: 'docs-theme-init',
        tagPosition: 'head',
        tagPriority: 'critical',
        innerHTML: `(() => {
          const root = document.documentElement
          let mode
          try { mode = localStorage.getItem('webflare-ui-docs-theme') } catch {}
          if (mode === 'light' || mode === 'dark') root.dataset.theme = mode
          else mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
          root.classList.add(mode)
        })()`,
      }],
    },
  },
  css: ['~/assets/css/global.css'],
  runtimeConfig: { public: { version } },
  alias: { 'styled-system': fileURLToPath(new URL('./styled-system', import.meta.url)) },
  experimental: { prerenderErrorPages: [404] },
  compatibilityDate: '2026-01-01',
  nitro: { prerender: { crawlLinks: true, failOnError: true } },
  vite: {
    plugins: [highlight],
    optimizeDeps: { include: workspace ? ['@ui-sdk/vue/*'] : [] },
  },
  typescript: {
    strict: true,
    tsConfig: { compilerOptions: { noUncheckedIndexedAccess: true, noUnusedLocals: true, noUnusedParameters: true } },
  },
  postcss: { plugins: { '@pandacss/dev/postcss': workspace ? { configPath: 'panda.dev.config.ts' } : {} } },
  telemetry: false,
})
