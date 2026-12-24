/**
 * Declaration and keyframe checks on the generated Panda CSS.
 *
 * The package ships no compiled CSS, so the CSS is generated first with
 * `panda cssgen` from a throwaway config that loads the preset, the
 * component sources, docs and playground pages. Then:
 *
 * - every `var(--colors-*)` must be declared somewhere in that CSS;
 * - colors, dimensions, radii and shadows must not contain raw token names;
 * - static animation names must have matching keyframes.
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { radii } from '../../packages/preset/src/tokens/radii'
import { shadows } from '../../packages/preset/src/tokens/semantic-tokens'
import { sizes } from '../../packages/preset/src/tokens/sizes'
import { spacing } from '../../packages/preset/src/tokens/spacing'
import { fontSizes } from '../../packages/preset/src/tokens/typography'

export const rootDir = fileURLToPath(new URL('../..', import.meta.url))

export interface CssIssue {
  kind: 'undefined-var' | 'raw-token-name' | 'missing-keyframes'
  detail: string
}

/**
 * Sources the check extracts styles from, relative to the repository root:
 * the components, docs and playground, which `bun run lint` and the build do
 * not check for stale tokens.
 */
export const CHECKED_SOURCES = [
  'packages/components/src/**/*.{js,ts,vue}',
  'packages/nuxt/playground/app.vue',
  'packages/nuxt/playground/{components,pages}/**/*.{js,ts,vue}',
  'apps/docs/app/**/*.{js,ts,vue}',
]

/** Generated and third-party folders that must never be extracted. */
export const EXCLUDED_SOURCES = [
  'packages/components/src/vue/**',
  'packages/nuxt/playground/{.nuxt,.output,node_modules,styled-system}/**',
  'apps/docs/{.nuxt,.output,.generated,node_modules,styled-system}/**',
]

export interface GenerateOptions {
  /** Dotted path under the preset `theme` to delete first, e.g. `semanticTokens.colors.border.subtle`. */
  drop?: string
  /** Name of the work folder under `node_modules/.cache/color-checks`. */
  name?: string
  /** Absolute paths or globs to extract instead of `CHECKED_SOURCES`. */
  include?: string[]
}

/** Generate the full CSS of the preset plus component, docs and playground styles. */
export function generateCss(options: GenerateOptions = {}): string {
  const workDir = join(rootDir, 'node_modules/.cache/color-checks', options.name ?? 'default')
  const include = options.include ?? CHECKED_SOURCES.map(source => join(rootDir, source))
  const exclude = EXCLUDED_SOURCES.map(source => join(rootDir, source))
  mkdirSync(workDir, { recursive: true })
  const configFile = join(workDir, 'panda.config.ts')
  const outfile = join(workDir, 'styles.css')

  writeFileSync(configFile, `import { defineConfig } from '@pandacss/dev'
import { preset } from ${JSON.stringify(join(rootDir, 'packages/preset/src/index.ts'))}

function without(node: any, path: string[]): any {
  if (path.length === 0) return node
  const [key, ...rest] = path
  if (rest.length === 0) {
    const { [key!]: _removed, ...kept } = node
    return kept
  }
  return { ...node, [key!]: without(node[key!], rest) }
}

const drop = ${JSON.stringify(options.drop ?? '')}

export default defineConfig({
  preflight: true,
  presets: [{ ...preset, theme: drop ? without(preset.theme, drop.split('.')) : preset.theme }],
  include: ${JSON.stringify(include)},
  exclude: ${JSON.stringify(exclude)},
  outdir: ${JSON.stringify(join(workDir, 'styled-system'))},
})
`)

  execFileSync(join(rootDir, 'node_modules/.bin/panda'), ['cssgen', '--config', configFile, '--outfile', outfile, '--log-level', 'error'], {
    cwd: rootDir,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  return readFileSync(outfile, 'utf8')
}

const COLOR_PROPERTY = /^(?:color|background(?:-color)?|border(?:-(?:top|right|bottom|left|block|inline|block-start|block-end|inline-start|inline-end))?-color|border(?:-(?:top|right|bottom|left))?|outline(?:-color)?|text-decoration(?:-color)?|caret-color|accent-color|fill|stroke|box-shadow|text-shadow|column-rule-color|--[\w-]*(?:color|bg|shadow)[\w-]*)$/

/** A dotted token path such as `brand.pale` or `grey.night` (not a number like `0.5`). */
const RAW_TOKEN = /(?<![\w.#-])[a-z][\w-]*\.[\w.-]*[a-z\d](?![\w(])/i

/** Every `property: value` declaration in the CSS. */
function declarations(css: string): { property: string, value: string }[] {
  const out: { property: string, value: string }[] = []
  for (const match of css.matchAll(/([-\w]+)\s*:([^;{}]+)(?=;|\})/g)) {
    out.push({ property: match[1]!, value: match[2]!.replace(/!\s*important\s*$/i, '').trim() })
  }
  return out
}

const CSS_WIDE = /^(?:inherit|initial|unset|revert|revert-layer)$/i
const LAYOUT_TOKENS = new Set(['full', ...[radii, shadows, sizes, spacing, fontSizes].flatMap(scale => Object.keys(scale))])
const DIMENSION = /^(?:(?:min|max)-)?(?:width|height)$/
const SIZE_KEYWORD = /^(?:auto|none|min-content|max-content|fit-content|stretch|contain|available|-webkit-fill-available|-moz-(?:available|fit-content|min-content|max-content))$/i
const RADIUS = /^border(?:-(?:(?:top|bottom)-(?:left|right)|(?:start|end)-(?:start|end)))?-radius$/
const ANIMATION_KEYWORD = /^(?:linear|ease|ease-in|ease-out|ease-in-out|step-start|step-end|infinite|normal|reverse|alternate|alternate-reverse|forwards|backwards|both|running|paused|auto)$/i

/** Keep commas and keywords inside nested functions out of the top-level value list. */
function topLevelValue(value: string): string {
  while (/\([^()]*\)/.test(value)) value = value.replace(/[\w-]*\([^()]*\)/g, '#')
  return value
}

function rawLayoutToken(property: string, value: string): string | undefined {
  const dimension = DIMENSION.test(property)
  const shadow = property === 'box-shadow'
  if (!dimension && !shadow && !RADIUS.test(property)) return

  for (const layer of topLevelValue(value).split(',')) {
    const words = layer.trim().split(/[\s/]+/)
    for (const word of words) {
      if (LAYOUT_TOKENS.has(word)) return word
      if (CSS_WIDE.test(word) || !/^[a-z_][\w-]*$/i.test(word)) continue
      if (dimension && SIZE_KEYWORD.test(word)) continue
      // Allow named colors alongside shadow offsets.
      if (shadow && (words.length > 1 || /^(?:none|inset)$/i.test(word))) continue
      return word
    }
  }
}

function animationNames(property: string, value: string): string[] {
  const names: string[] = []
  for (const [word] of topLevelValue(value).matchAll(/"[^"]*"|'[^']*'|[^\s,]+/g)) {
    if (word.startsWith('"') || word.startsWith('\'')) {
      names.push(word.slice(1, -1))
      continue
    }
    if (!/^(?:-?[a-z_]|--)[\w-]*$/i.test(word) || CSS_WIDE.test(word) || /^none$/i.test(word)) continue
    if (property === 'animation' && ANIMATION_KEYWORD.test(word)) continue
    names.push(word)
  }
  return names
}

export function checkCss(css: string): CssIssue[] {
  const issues: CssIssue[] = []
  css = css.replace(/\/\*[\s\S]*?\*\//g, ' ')

  const declared = new Set([...css.matchAll(/(--colors-[\w-]+)\s*:/g)].map(match => match[1]!))
  const used = new Set([...css.matchAll(/var\((--colors-[\w-]+)/g)].map(match => match[1]!))
  for (const name of [...used].sort()) {
    if (!declared.has(name)) {
      issues.push({ kind: 'undefined-var', detail: `var(${name}) is used but never declared` })
    }
  }

  const keyframes = new Set([...css.matchAll(/@keyframes\s+(?:"([^"]+)"|'([^']+)'|([\w-]+))\s*\{/gi)]
    .map(match => match[1] ?? match[2] ?? match[3]!))
  const seen = new Set<string>()
  for (const { property, value } of declarations(css)) {
    if (property === 'animation-name' || property === 'animation') {
      for (const name of animationNames(property, value)) {
        if (!keyframes.has(name)) {
          issues.push({ kind: 'missing-keyframes', detail: `${property}: ${value} (missing @keyframes ${name})` })
        }
      }
    }
    let raw = rawLayoutToken(property, value)
    if (!raw && COLOR_PROPERTY.test(property)) {
      // Panda escapes dotted names. Ignore urls, strings and var() names.
      const bare = value.replace(/\\/g, '').replace(/url\([^)]*\)|"[^"]*"|'[^']*'|var\(--[\w-]+/g, '')
      raw = RAW_TOKEN.exec(bare)?.[0]
    }
    if (raw) {
      const detail = `${property}: ${value} (raw token name "${raw}")`
      if (!seen.has(detail)) {
        seen.add(detail)
        issues.push({ kind: 'raw-token-name', detail })
      }
    }
  }
  return issues
}
