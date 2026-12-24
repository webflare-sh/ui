import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { families, pages } from '../app/navigation.ts'

const dir = fileURLToPath(new URL('../.output/public/', import.meta.url))
const read = (file: string) => readFileSync(join(dir, file), 'utf8')
const routes = ['/', ...pages.map(page => page.path)]
const documents = new Map(routes.map(route => [route, read(join(route, 'index.html'))]))
documents.set('/404.html', read('404.html'))
assert.match(documents.get('/404.html')!, /Page not found/)
assert.match(documents.get('/')!, /Webflare UI/)
assert.match(documents.get('/docs/tokens')!, /colors\.surface/)

const styles = readdirSync(dir, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('.css')).map(read)
for (const [route, html] of documents) {
  assert.match(html, /<h1\b/, route)
  assert.ok(html.split('</head>')[0]?.includes('webflare-ui-docs-theme'), route)
  for (const match of html.matchAll(/<style\b[^>]*>(.*?)<\/style>/gs)) styles.push(match[1]!)
  for (const [, href] of html.matchAll(/\s(?:href|src)="([/#][^"]*)"/g)) {
    const { pathname, hash } = new URL(href!, 'https://docs.example' + route)
    const target = documents.get(pathname)
    if (target) {
      if (hash) assert.ok(target.includes(`id="${hash.slice(1)}"`), `${route} → ${href}`)
    }
    else {
      assert.ok(pathname.includes('.') && existsSync(join(dir, pathname)), `${route} → ${href}`)
    }
  }
}

for (const family of families) {
  const html = documents.get(family.path)!
  assert.ok(html.includes('id="api"') && html.includes(family.title), family.path)
  assert.match(html, /<pre class="shiki /, family.path)
  assert.match(html, /--shiki-dark:/, family.path)
}
const css = styles.join('\n')
assert.match(css, /--colors-surface:/)
assert.match(css, /--colors-primary:/)
assert.doesNotMatch(css, /prefers-color-scheme\s*:\s*dark/i)
console.log(`Verified ${routes.length} pages, 404.html, links, styles and highlighted examples.`)
