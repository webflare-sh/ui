# Agent Instructions for @webflare/ui

Monorepo for the Webflare design system. Publish **one** npm package: `@webflare/ui`.

Workspace packages (private, not published):
- `@webflare/design-preset` - Panda CSS preset (`@webflare/ui/design-preset`)
- `@webflare/ui-components` - Vue 3 UI components (`@webflare/ui`)
- `@webflare/ui-nuxt` - Nuxt module (`@webflare/ui/nuxt`)

Development requires Bun >= 1.4.0. Use the `packageManager` pin (`bun@1.4.4`) in `package.json` for installs, scripts and consumer package checks. The published package is ESM-only and consumers can use other ESM runtimes.

First-party agent skills live in `.agents/skills/<name>/SKILL.md`. A consumer app that is still on Panda CSS 1.x, still lists `panda.buildinfo.json` in `include`, or still adds the preset by hand instead of setting `designSystem: '@webflare/ui'` should follow [`.agents/skills/panda-v2-migration/SKILL.md`](.agents/skills/panda-v2-migration/SKILL.md). A Vue app that still calls `app.use(WfUI)` (removed: the library registers nothing globally) should follow [`.agents/skills/wfui-plugin-removal/SKILL.md`](.agents/skills/wfui-plugin-removal/SKILL.md). For the 0.2.x to 1.0.0 upgrade, start with [`.agents/skills/ui-sdk-migration/SKILL.md`](.agents/skills/ui-sdk-migration/SKILL.md). For the public API freeze, follow the [1.0 migration guide](.agents/skills/webflare-ui-1.0-migration/SKILL.md). Every breaking change to the public API needs a matching section in a migration skill.

## Package Structure

```
packages/
├── preset/              # @webflare/design-preset - Panda CSS Preset
│   └── src/
│       ├── index.ts           # Token preset (`@webflare/ui/design-preset`)
│       └── tokens/            # One file per kind of base token, plus semantic-tokens.ts
│           ├── colors.ts, spacing.ts, radii.ts, sizes.ts, breakpoints.ts
│           ├── typography.ts      # fonts, font sizes and weights, line heights, letter spacings
│           ├── motion.ts          # durations, easings
│           └── semantic-tokens.ts # roles, modes, opacity, shadows
├── components/          # @webflare/ui-components - Vue 3 UI Components
└── nuxt/               # @webflare/ui-nuxt - Nuxt Module
    ├── src/runtime/         # Module runtime
    └── test/             # E2E tests
```

## Build Commands

```bash
bun run build              # Clean, link, build all three workspaces, assemble once, then run panda:lib
bun run build:preset       # Typecheck and build only the preset
bun run build:components   # Generate entries and Panda code, build Vue ESM and check declarations
bun run build:nuxt         # Prepare and build only the module (run link:package first for version lookup)
bun run panda:lib          # Generate the Panda runtime and manifest in an assembled dist, sync exports
bun run link:package       # Symlink the root package at node_modules/@webflare/ui
bun run watch:preset       # Watch and rebuild the workspace preset
bun run dev:components     # Generate local Panda code and Vue entries, then serve the library with Vite
bun run dev:nuxt           # Build the package, prepare the playground, then start Nuxt
bun run dev:nuxt:prepare   # Build the package and generate playground Nuxt types and Panda code
bun run dev:nuxt:build     # Run dev:nuxt:prepare and build the playground
bun run dev:docs           # Start docs after bun run build
bun run typecheck          # Check preset and components without building dist
bun run typecheck:scripts  # Check root TypeScript scripts
bun run clean              # Remove root and workspace dist directories
bun run changelog          # Add the CHANGELOG entry for the package.json version (from the previous X.Y.Z tag)
```

Only `bun run build` assembles root `dist/`. Repeat it after workspace-only builds to refresh package consumers. Nuxt module preparation loads the module before assembly, so warnings about missing icons, entries and the Panda manifest are expected during prepack. The playground loads the module source directly and uses the built package for components and styles.

The Cursor bootstrap in `.cursor/install.sh` runs the frozen install and `dev:nuxt:prepare`. To start the prepared playground without rebuilding, run `cd packages/nuxt/playground && bun run dev`.

## Lint Commands

```bash
bun run lint               # ESLint on sources, tests, and build scripts
bun run lint:fix            # Auto-fix lint issues
bun run --filter='@webflare/ui-nuxt' lint   # Lint specific package
```

## Test Commands

`@webflare/ui-components` has Vitest unit/SSR tests. `@webflare/ui-nuxt` has Vitest tests with `@nuxt/test-utils` (needs a prior `bun run build` for dist + `panda lib` artifacts).

```bash
bun run test                              # After build, run component and Nuxt tests including strict consumer declarations
bun run --filter='@webflare/ui-components' test   # Component unit + SSR tests
bun run --filter='@webflare/ui-nuxt' test    # Nuxt package tests after build
bun run --filter='@webflare/ui-nuxt' test:watch   # Watch mode
bun run --filter='@webflare/ui-nuxt' test -- basic.test.ts   # Single file
bun run --filter='@webflare/ui-nuxt' test -t "test name"    # By name
bun run --filter='@webflare/ui-nuxt' typecheck   # Check module and tests after build
bun run --filter='@webflare/ui-nuxt' test:types  # Check module, tests and playground after dev:nuxt:prepare
```

`bun run check:colors` runs the color checks (CI runs it after the tests):

- **CSS check** (blocks a merge) generates CSS from the components, docs and playground with `panda cssgen` into `node_modules/.cache/color-checks/`. It requires every `var(--colors-*)` to be declared, rejects raw token names in colors, widths and heights (including min/max), border radii and box shadows, and requires matching `@keyframes` for static animation names.
- **strictTokens** (blocks on color properties): codegen with `packages/components/panda.strict-tokens.config.ts`, then `vue-tsc -p tsconfig.strict-tokens.json`. Findings on other properties are listed, not fixed.
- **Contrast** (warning only): text 4.5:1, borders and focus 3:1, in both modes, measured over the real background. A pair that names an unknown token or a color the check cannot parse is reported as a warning, never an error; `packages/nuxt/test/color-checks.test.ts` still fails on it so a stale pair gets fixed.

## Code Style Guidelines

### TypeScript

- `strict: true` - Enable all strict type checking
- `noImplicitOverride` - Always use `override` keyword for inherited methods
- `noUncheckedIndexedAccess` - Array indices return `T | undefined`
- `verbatimModuleSyntax` - Use `import type` explicitly for type-only imports
- `moduleResolution: bundler` - Modern import behavior
- `noUnusedLocals: true`, `noUnusedParameters: true`

Use relative imports for workspace source access. Keep the root configuration free of source aliases so consumer checks resolve the built package exports. Only the component configurations map `@webflare/ui/types` and `styled-system/*` to their respective local Panda output.

### Import Conventions

- Use type-only imports for types: `import type { Foo } from '...'`
- ESLint errors on unused imports - remove them or prefix with `_`
- Group imports: external packages, then workspace packages
- Example:
  ```typescript
  import type { Component } from 'vue'
  import { useSlots } from 'vue'
  import type { ButtonProps } from '@webflare/ui-components'
  ```

### Naming

- PascalCase for components, types, interfaces, enums
- camelCase for variables, functions, file names (except Vue components)
- Prefix unused args with `_`: `_event`, `_props`
- Prefix unused imports with `_`: `import type { _UnusedType }`

### Vue Components

- Use `<script setup lang="ts">`
- Import UI SDK primitives directly from `@ui-sdk/vue` subpaths. Button uses `@ui-sdk/vue/button`. Progress and Carousel use SDK parts and their calculated inline styles. Keep their SSR style assertions scoped to the specific SDK elements.
- Use the private `NativeTag` helper for dynamic native elements. A string `<component :is>` can resolve an app's global components and recurse (#24).
- Use Panda CSS for styling
- Follow patterns in `packages/components/src/`

### Component Styling (CVA/SVA)

Component styles are `cva` (one element) or `sva` (several slots) definitions in the component's folder. Panda extracts them from the published JS and generates every variant.

**1. Component folder** (e.g. `packages/components/src/components/Badge/`):
```
Badge/
├── BadgeRoot.vue
├── styles.ts
└── index.ts
```
Standalone exceptions (`Button`, `Loader`) keep those public names (not `ButtonRoot` / `LoaderRoot`) but still use a folder + `styles.ts`. Internal controls keep their styles next to them in `src/internal/controls/` (`controlStyles.ts`, `choiceStyles.ts`, …).

**2. styles.ts** — a static object literal. Panda reads it at build time, so do not build variants with loops, spreads of shared constants, or `Object.fromEntries`; write them out.
```typescript
import { sva } from 'styled-system/css'

export const badgeStyles = sva({
  slots: ['root', 'icon'],
  base: { root: { ... } },
  variants: { size: { sm: { root: { ... } } } },
  defaultVariants: { size: 'md' },
})
```

**3. Component** — every component takes a `css` prop typed `CssMap<…>`; `root` targets the outermost rendered element. Dialog uses separate `overlay` and `content` surfaces. Tab uses `list` for the tablist. Field Switch and Url use `group` for their inner wrappers. For each slot that accepts an override, take the style object with `.raw()` and merge the override with `withCss`:
```vue
<script setup lang="ts">
import { computed } from 'vue'
import { withCss, type CssMap } from '../../internal/css'
import { badgeStyles } from './styles'

export type BadgeCss = CssMap<'root' | 'icon'>

const props = defineProps<{ size?: 'sm' | 'md' | 'lg', css?: BadgeCss }>()
const styles = computed(() => badgeStyles.raw({ size: props.size }))
</script>

<template>
  <span :class="withCss(styles.root, props.css?.root)">…</span>
</template>
```

- `withCss(style, override)` removes conflicting background aliases before Panda merges equivalent properties such as `px` and `paddingInline`. The override wins. Never append an override class to a finished class string; both atomic classes would stay on the element and stylesheet order would decide.
- Parts without an override (internal chrome) may call the definition directly: `fieldStyles().footer`.
- Share style objects between parts through a typed `createInjectionKey` context (see `Card/types.ts`), never string keys.
- Calling `.raw()` with runtime variants in another file triggers Panda's `imported_recipe_raw_dynamic` warning. It is expected: the definition itself still generates every variant.
- Color modes: light is the base. Dark applies under `.dark` and when the OS prefers dark, so every dark value is written under both `_dark` and `_osDark` with the same value. The preset's `dark` and `light` conditions (`.dark &, .dark&`, `.light &, .light&`) match the element that carries the class as well as its descendants, like the token block does; keep both selectors.
- Prefer semantic tokens (`surface`, `border`, `text.muted`, `neutral`) over mode conditions. Where a mode condition is needed, put it inside the property (`bg: { base, _dark, _osDark }`), never a `_dark: { … }` / `_osDark: { … }` block: `withCss` merges by key, so a block's dark values survive a consumer's override of the same property and win in dark mode. Inside a state (`_hover`, `&[data-checked]`, …) write the mode conditions too, even when the value is the same in both modes, so the state beats the dark resting color on specificity (see `switchStyles.ts`). The `webflare/no-mode-block` lint rule (`scripts/eslint/no-mode-block.mjs`) reports blocks in linted files. `_dark` and `_osDark` on one object must be the same value, and the rule reports a missing or different twin. `packages/nuxt/test/no-mode-block.test.ts` runs it on the playground as well.
- Use only published colors: the brand / red / green / blue / yellow / grey shades, `white`, `black`, `transparent`, the roles, and the status colors. Use the opacity modifier (`black/10`) for transparency, not raw `rgba()`. Removed tokens and their replacements are listed in `packages/nuxt/test/fixtures/tokens/removed-colors.json`.

**4. Content.** Content props (labels, titles, descriptions, item content, field message / error) render with `v-html`, as documented in the README. Sanitizing untrusted strings is the consuming app's job, not the library's; `vue/no-v-html` is off for that reason. Always offer a slot for the same content so apps can pass escaped text or their own nodes. Attributes, accessible names, form values and placeholders stay plain text.

**Public contracts.** Use Button `href` and preserve forwarded asynchronous click returns. Use Alert `borderRadius` and `dismissLabel` with parent-owned dismissal, logical Flyout `align` and bare icon names. List items show a state icon unless disabled. Use `before` and `after` on Hero, PricingCardHeader and Carousel. Progress and both slots expose normalized `value` and `max`. Tab respects controlled selection and reports optional direction in DOM order. FormPrompt allows native submission and emits the SubmitEvent. The public composables are `useField`, `useFormData` (getValues/FormValues and getFormData) and `useCarousel` (SDK controller with Webflare event contracts). Keep injection keys internal.

**5. index.ts** — named parts plus default namespace `{ Root, … }`, and export the component's `*Css` types:
```typescript
import BadgeRoot from './BadgeRoot.vue'
export { BadgeRoot }
export type { BadgeCss } from './BadgeRoot.vue'
const Badge: { Root: typeof BadgeRoot } = { Root: BadgeRoot }
export default Badge
```

Register the entry in `vue-entries.ts` (`vueLibEntries`; `nuxtComponents` is derived) and the named export in `vue-components.ts`. `Button` / `Loader` export the SFC by those names and do not use a `{ Root }` namespace.

Do not export `Control*` from `@webflare/ui`. Bare controls stay under `src/internal/controls/` and share `useFieldControl()` (id, ARIA links, validity from the Field context). Public form API is `Field.*` / `WfField*`; composed fields use `FieldSharedProps` and `FieldFooter`. Re-export `FieldOption` from Field.

### Panda CSS

- Use semantic tokens: `colors.primary`, `colors.neutral`
- Use responsive props: `{ base: ..., md: ..., lg: ... }`
- Mobile-first: define base styles, then add breakpoints
- Breakpoints: `3xs` (360px), `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`, `4xl`

### Error Handling

- Use proper TypeScript types - avoid `any`
- Handle async with proper error types
- Use Vitest with `@nuxt/test-utils`

### ESLint

- Uses `@nuxt/eslint-config` with stylistic rules
- Unused imports = error (fix with `bun run lint:fix`)
- Unused variables = warning (prefix with `_` to silence)
- `@typescript-eslint/no-unused-vars` disabled; uses unused-imports plugin

### Release Process (maintainers)

Publish the root `@webflare/ui` package with `.github/workflows/publish.yml`. The Action authenticates with npm trusted publishing (OIDC) in the `npm-publish` environment. Do not add `NPM_TOKEN` or a bypass-2FA granular token.

Agents never tag, create a GitHub Release, or publish. Each of those needs the maintainer's explicit approval.

`publish.yml` runs on a published GitHub Release and on a manual start. Both must run from the tag `<version>` that matches `package.json`, with no `v` prefix. The first step fails on a branch, on a `v` prefix, or on any other tag. Keep `packages/nuxt/test/consumer-contract.test.ts` in sync with the workflow.

1. Bump the version in the root, components, Nuxt and preset manifests. Run `bun install` to refresh the workspace versions in `bun.lock`.
2. Run `bun run changelog` (or preview with `bun run changelog --dry`) in a full clone with release tags. Review the changes since the previous `X.Y.Z` tag and document all breaking changes.
3. Verify the package with `bun pm pack --dry-run`. Only `dist/`, `LICENSE`, `README.md` and `package.json` belong in the tarball.
4. Merge through a pull request. Maintainers tag the release commit on `master` with `<version>` and publish a GitHub Release for that tag. After npm publication with provenance succeeds, the release workflow calls `deploy-docs.yml` on the same commit. Manual docs deployment remains available.

Optional hardening, at any time: require 2FA and a second owner for the npm organization, and require a reviewer for the `npm-publish` environment.

## Key Dependencies

| Category | Packages |
|----------|----------|
| Runtime | vue ^3.5.44, optional nuxt ^4.6.3, @pandacss/dev ^2.8.0, @ui-sdk/vue and @ui-sdk/core 0.1.0-beta.26 |
| Dev | Bun >= 1.4.0, vitest, @nuxt/test-utils, @nuxt/eslint-config, typescript ~6.0 (optional peer: ^5.9.3 \|\| ^6.0.0) |
| Build | tsup, vite, vue-tsc, @nuxt/module-builder |

## Design Tokens

- **Base Tokens**: Primitive values (colors, spacing, font sizes)
- **Semantic Tokens**: Context-aware with light/dark mode support
- **Responsive Breakpoints**: Mobile-first with named breakpoints

## Testing Guidelines

Vitest with `@nuxt/test-utils`. Test files in `packages/nuxt/test/*.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('ssr', async () => {
  await setup({ rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)) })
  it('renders the index page', async () => {
    const html = await $fetch('/')
    expect(html).toContain('<div>basic</div>')
  })
})
```

## Important Notes

1. Token changes: base tokens live in one file per kind under `packages/preset/src/tokens/` (`colors.ts`, `spacing.ts`, `radii.ts`, `typography.ts`, `sizes.ts`, `motion.ts`, `breakpoints.ts`); mode-dependent and alias tokens go in `semantic-tokens.ts`. Register a new category in `packages/preset/src/index.ts`
2. New packages: register in root `package.json` under `workspaces`
3. Build order: Nuxt module requires preset built first (automatic)
4. Peer dependencies: `vue` and `@pandacss/dev` are required. Pin both required peers `@ui-sdk/vue` and `@ui-sdk/core` to exactly `0.1.0-beta.26` and externalize all their subpaths. During the SDK beta, upgrade both pins together only in a dedicated dependency PR. Update all manifests, fixtures and the lockfile together. Verify the packed Vue, Panda and Nuxt consumers, strict declarations on both supported TypeScript lines, SSR, interactions, accessibility and generated CSS. `@pandacss/preset-base` is a published `dependency` (the design-system preset inlines the module; apps on `designSystem` do not install it). `nuxt` and `@nuxt/kit` are optional (only `@webflare/ui/nuxt`). Do not put `@nuxt/kit` in published `dependencies`.
5. No Prettier: ESLint used for formatting (stylistic rules)
6. Do not ship compiled Panda CSS (`panda cssgen`, `styles.css`, `panda.css`). Publish only the root `@webflare/ui` package. Consuming apps must depend on `@pandacss/dev`, keep their own `panda.config.ts`, and set `designSystem: '@webflare/ui'` (no Webflare preset, no `include` into the package). The library build runs `panda lib --outdir dist --files './**/*.{js,mjs}' --panda '^2.8.0'` after assembling `dist/`. That command owns `./panda/*`, `./css`, `./tokens`, `./types`, and other generated subpaths — do not hand-edit them. Custom exports (`./design-preset`, `./nuxt`, `./resolver`, `./vue/*`, `./style.css`) stay in `package.json`. Do not add a global `app.use()` plugin: plain Vue apps import components or use `@webflare/ui/resolver` (unplugin-vue-components, `Wf` prefix). Apps import `@ui-sdk/core/layer.css` before the Panda layer order in global CSS. Keep SDK styles out of the library stylesheet and use only `@webflare/ui/nuxt` for Nuxt integration. `@webflare/ui/style.css` is Iconify icons only: do not add `<style>` blocks to components. The root `panda.config.ts` sets `forceImportExtension: true` so the published runtime loads in plain Node. Pack root `dist/` only (assembled from workspace build outputs, including `dist/panda/` and `dist/styled-system/`) — do not include nested `packages/*/dist`.
