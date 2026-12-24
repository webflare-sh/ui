import { writeFile } from 'node:fs/promises'
import { icons } from '@iconify-json/ph'
import { getIconsCSS } from '@iconify/utils'

/** Phosphor icons bundled into `@webflare/ui/style.css`. */
const names = [
  'arrow-left',
  'arrow-left-bold',
  'arrow-right',
  'arrow-right-bold',
  'arrow-up',
  'arrow-up-bold',
  'arrow-down',
  'arrow-down-bold',
  'caret-down',
  'caret-down-bold',
  'caret-up',
  'caret-up-bold',
  'caret-left',
  'caret-left-bold',
  'caret-right',
  'caret-right-bold',
  'check-bold',
  'check-circle',
  'check-circle-bold',
  'circle-wavy-warning',
  'circle-wavy-warning-bold',
  'info',
  'info-bold',
  'warning',
  'warning-bold',
  'x',
  'x-bold',
  'lock-simple-bold',
  'lock-simple-open-bold',
  'envelope-simple-bold',
  'package-bold',
  'puzzle-piece-bold',
  'shopping-cart-simple-bold',
  'storefront-bold',
  'wrench-bold',
]

export function generateIconCss() {
  return getIconsCSS(icons, names, {
    iconSelector: '.icon-{name}',
    commonSelector: '.icon',
  })
}

if (import.meta.main) {
  const css = generateIconCss()
  await writeFile(new URL('./src/styles/icons.css', import.meta.url), css)
  console.log(`Saved ${Buffer.byteLength(css)} bytes to src/styles/icons.css`)
}
