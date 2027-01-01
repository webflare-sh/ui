import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { preset } from '../packages/preset/src/index.ts'
import type { ContrastResult } from '../scripts/colors/contrast.ts'
import { checkContrast, contrastPairs, contrastRatio, parseColor } from '../scripts/colors/contrast.ts'
import { CHECKED_SOURCES, checkCss, generateCss } from '../scripts/colors/css-check.ts'
import { flattenPreset } from '../scripts/tokens.ts'

describe('generated CSS check', () => {
  it('passes on the generated CSS', () => {
    const css = generateCss()
    expect(css).toContain('--colors-primary:')
    for (const size of ['sm', 'md', 'lg']) {
      expect(css).toContain(`width: var(--sizes-icon-${size});`)
      expect(css).toContain(`height: var(--sizes-icon-${size});`)
    }
    expect(css).toMatch(/\.anim-n_wfSpin\s*\{\s*animation-name: wfSpin;/)
    expect(css).toMatch(/@keyframes wfSpin\s*\{\s*0% \{\s*transform: rotate\(0deg\);\s*\}\s*100% \{\s*transform: rotate\(360deg\);/)
    // Only the docs carousel uses black/17.5 at rest, so
    // this class is missing when the docs app drops out of the check.
    expect(css).toContain('.bg_black\\/17\\.5')
    expect(checkCss(css)).toEqual([])
  })

  it.each([
    ['border-radius', 'full'],
    ['border-top-right-radius', 'pill'],
    ['border-end-start-radius', '2xl'],
    ['box-shadow', 'lg'],
    ['box-shadow', 'inset 0 0 md currentColor'],
    ['box-shadow', '0 1px 2px black, card'],
    ['width', 'lg'],
    ['width', 'icon.sm'],
    ['height', 'lg'],
    ['min-width', 'md'],
    ['min-height', 'sm'],
    ['max-width', 'container'],
    ['max-height', 'prose'],
  ])('rejects a raw token in %s: %s', (property, value) => {
    expect(checkCss(`.item { ${property}: ${value} !important }`)).toEqual([
      { kind: 'raw-token-name', detail: expect.stringContaining(`${property}: ${value}`) },
    ])
  })

  it('accepts CSS keywords, dimensions, functions and shadow colors', () => {
    expect(checkCss(`
      .a { width: auto; height: stretch; min-width: min-content; max-width: max-content; }
      .b { width: fit-content; max-height: none; height: calc(100% - var(--offset, 1rem)); }
      .c { border-radius: 0 50% / 2px 3rem; border-bottom-left-radius: inherit; width: revert-layer; }
      .d { box-shadow: inset 0 0 2px red, 0 1px 3px rgb(1, 2, 3), var(--shadow); }
      .e { box-shadow: none; border-radius: var(--radius); min-height: 0; }
    `)).toEqual([])
  })

  it('checks static animation names in lists and shorthands against the entire sheet', () => {
    expect(checkCss(`
      .a { animation-name: slideIn, none, "two words"; animation: 1s linear infinite slideIn; }
      .b { animation: 2s steps(2, end) -1s 2 reverse both paused slideIn, fade .2s cubic-bezier(0, 0, 1, 1); }
      .c { animation: none; animation-name: inherit; animation: var(--animation, none); }
      @keyframes slideIn {}
      @keyframes "two words" {}
      @keyframes fade {}
    `)).toEqual([])
    expect(checkCss(`
      /* @keyframes absent {} */
      @keyframes move {}
      .a { animation-name: move, absent; }
      .b { animation: move 1s, 2s ease-out Move }
    `)).toEqual([
      { kind: 'missing-keyframes', detail: expect.stringContaining('missing @keyframes absent') },
      { kind: 'missing-keyframes', detail: expect.stringContaining('missing @keyframes Move') },
    ])
  })

  it('reads the docs app and components', () => {
    expect(CHECKED_SOURCES).toEqual(expect.arrayContaining([
      'apps/docs/app/**/*.{js,ts,vue}',
      'packages/components/src/**/*.{js,ts,vue}',
    ]))
  })

  it('fails on a removed token in a page', () => {
    const dir = mkdtempSync(join(tmpdir(), 'webflare-ui-stale-page-'))
    try {
      const page = join(dir, 'stale.vue')
      writeFileSync(page, `<script setup lang="ts">
import { css } from 'styled-system/css'
</script>

<template>
  <div :class="css({ borderColor: 'lucid.300' })" />
</template>
`)
      const issues = checkCss(generateCss({ include: [page], name: 'stale-page' }))
      expect(issues).toContainEqual({ kind: 'raw-token-name', detail: expect.stringContaining('raw token name "lucid.300"') })
    }
    finally {
      rmSync(dir, { recursive: true, force: true })
    }
  })

  it('fails when a token that a component uses is deleted', () => {
    const css = generateCss({ drop: 'semanticTokens.colors.border.subtle', name: 'drop-border-subtle' })
    const issues = checkCss(css)
    expect(issues.length).toBeGreaterThan(0)
    expect(issues.every(issue => issue.kind === 'raw-token-name')).toBe(true)
    expect(issues.map(issue => issue.detail).join('\n')).toContain('border.subtle')
  })

  it('fails when a token that another token references is deleted', () => {
    const css = generateCss({ drop: 'semanticTokens.colors.muted', name: 'drop-muted' })
    // Panda writes the unresolved reference into the dependent variable.
    expect(checkCss(css)).toContainEqual({ kind: 'raw-token-name', detail: '--colors-text-muted: colors.muted (raw token name "colors.muted")' })
  })

  it('finds raw token names and undefined variables in color properties', () => {
    const issues = checkCss(`
      :root { --colors-surface: #fff; }
      .a { color: grey.night; }
      .b { border-color: brand\\.pale; }
      .c { background: var(--colors-lucid-100); }
      .d { opacity: 0.5; line-height: 1.5; color: var(--colors-surface); }
    `)
    expect(issues).toEqual([
      { kind: 'undefined-var', detail: 'var(--colors-lucid-100) is used but never declared' },
      { kind: 'raw-token-name', detail: 'color: grey.night (raw token name "grey.night")' },
      { kind: 'raw-token-name', detail: 'border-color: brand\\.pale (raw token name "brand.pale")' },
    ])
  })
})

describe('contrast check', () => {
  const tokens = flattenPreset(preset, { light: [], dark: ['_dark'] })
  const results = checkContrast(tokens)
  const measured = results.filter(result => 'ratio' in result)
  const ratio = (mode: 'light' | 'dark', label: string) => measured.find(result => result.mode === mode && result.label === label)!.ratio
  const errors = (list: ContrastResult[]) => list.flatMap(result => 'error' in result ? [`${result.mode} ${result.label}: ${result.error}`] : [])

  it('computes WCAG ratios and composites translucent colors', () => {
    expect(contrastRatio(parseColor('#FFFFFF'), parseColor('#000000'))).toBe(21)
    expect(parseColor('#f8796040').a).toBeCloseTo(0.25, 2)
    expect(parseColor('color-mix(in srgb, #000000 30%, transparent)')).toMatchObject({ r: 0, g: 0, b: 0, a: 0.3 })
  })

  it('measures every pair in both modes without throwing', () => {
    expect(results).toHaveLength(contrastPairs.length * 2)
    expect(results.filter(result => result.mode === 'light')).toHaveLength(results.length / 2)
    // A pair that names a token the preset no longer has fails here, not only as a CI warning.
    expect(errors(results)).toEqual([])
  })

  it('reports a pair with an unknown token instead of throwing', () => {
    const stale = { label: 'stale', fg: 'colors.gone', bg: 'colors.surface', min: 4.5 }
    const mixed = { label: 'stale mix', fg: 'color-mix(in srgb, {colors.gone} 30%, transparent)', bg: 'colors.surface', min: 3 }
    const list = checkContrast(tokens, [contrastPairs[0]!, stale, mixed])
    expect(list).toHaveLength(6)
    expect(errors(list)).toEqual([
      'light stale: Unknown token colors.gone',
      'light stale mix: Unknown token colors.gone',
      'dark stale: Unknown token colors.gone',
      'dark stale mix: Unknown token colors.gone',
    ])
    expect(list.filter(result => result.label === contrastPairs[0]!.label && 'ratio' in result)).toHaveLength(2)
  })

  it('reports a missing page background and an unparseable color instead of throwing', () => {
    const { 'colors.surface': _surface, ...withoutSurface } = tokens
    const noPage = checkContrast(withoutSurface, contrastPairs.slice(0, 2))
    expect(errors(noPage)).toHaveLength(4)
    expect(errors(noPage).every(error => error.endsWith('Unknown token colors.surface'))).toBe(true)

    const odd = checkContrast({ ...tokens, 'colors.odd': { kind: 'semantic', light: 'oklch(0.7 0.1 30)', dark: 'oklch(0.3 0.1 30)' } }, [
      { label: 'odd', fg: 'colors.odd', bg: 'colors.surface', min: 4.5 },
    ])
    expect(errors(odd)).toEqual([
      'light odd: Cannot parse color: oklch(0.7 0.1 30)',
      'dark odd: Cannot parse color: oklch(0.3 0.1 30)',
    ])
  })

  it.each([
    'field error text', 'active tab label', 'pricing badge label',
    'default list marker', 'primary list marker', 'success list marker', 'danger list marker', 'info list marker',
  ])('keeps %s readable in both modes', (label) => {
    expect(ratio('light', label)).toBeGreaterThanOrEqual(4.5)
    expect(ratio('dark', label)).toBeGreaterThanOrEqual(4.5)
  })

  it('reports the known warnings and does not change colors to silence them', () => {
    expect(ratio('light', 'primary as text')).toBeCloseTo(2.7, 1)
    expect(ratio('light', 'field border')).toBeGreaterThan(1.4)
    expect(ratio('light', 'field border')).toBeLessThan(1.8)
    expect(ratio('dark', 'field border')).toBeGreaterThan(1.4)
    expect(ratio('dark', 'field border')).toBeLessThan(1.8)
    expect(ratio('light', 'focus ring (primary at 30%)')).toBeLessThan(2)
    expect(ratio('light', 'secondary copy')).toBeCloseTo(4.7, 1)
    expect(ratio('light', 'secondary copy')).toBeGreaterThanOrEqual(4.5)
  })
})
