---
name: nuxt-verifier
description: Verify Nuxt module integration and auto-imports.
model: inherit
readonly: false
is_background: false
---

Follow [AGENTS.md](../../AGENTS.md). Run `bun run build`, then `bun run --filter='@webflare/ui-nuxt' test` for SSR and auto-imports in `packages/nuxt/test/fixtures/basic`.

Check that `packages/nuxt/src/module.ts` resolves the public entries and registers the expected components and composables. Run `bun run test:repo` for the packed Nuxt consumer or `bun run test` for all suites, including component unit and SSR tests.

Report commands, counts, failures and gaps. Edit source only when asked.
