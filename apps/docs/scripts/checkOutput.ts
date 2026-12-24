import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { families, pages } from '../app/navigation.ts'

const dir = fileURLToPath(new URL('../.output/public/', import.meta.url))
const read = (file: string) => readFileSync(join(dir, file), 'utf8')
const routes = ['/', ...pages.map(page => page.path)]
const documents = new Map(routes.map(route => [route, read(join(route, 'index.html'))]))
assert.equal(documents.size, routes.length, 'Duplicate navigation routes')
assert.equal(families.length, 17)
assert.equal(routes.length, 23)
documents.set('/404.html', read('404.html'))
assert.match(documents.get('/404.html')!, /Page not found/)
assert.match(documents.get('/')!, /Webflare UI/)
assert.match(documents.get('/docs/tokens')!, /colors\.surface/)

const styles = readdirSync(dir, { recursive: true, encoding: 'utf8' })
  .filter(file => file.endsWith('.css')).map(read)
for (const [route, html] of documents) {
  assert.equal(html.match(/<h1\b/g)?.length, 1, route)
  const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), match => match[1])
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs on ${route}`)
  for (const [, labels] of html.matchAll(/ aria-labelledby="([^"]+)"/g)) {
    for (const id of labels!.split(/\s+/)) assert.ok(ids.includes(id), `Missing label ${id} on ${route}`)
  }
  assert.ok(html.split('</head>')[0]?.includes('webflare-ui-docs-theme'), route)
  for (const match of html.matchAll(/<style\b[^>]*>(.*?)<\/style>/gs)) styles.push(match[1]!)
  for (const [, href] of html.matchAll(/\s(?:href|src|action)="([^"]*)"/g)) {
    const { origin, pathname, hash } = new URL(href!, 'https://docs.example' + route)
    if (origin !== 'https://docs.example') continue
    const target = documents.get(pathname.replace(/\/$/, '') || '/')
    if (target) {
      assert.ok(href && href !== '#', `Empty link on ${route}`)
      if (hash) assert.ok(target.includes(` id="${decodeURIComponent(hash.slice(1))}"`), `${route} → ${href}`)
    }
    else {
      assert.ok(pathname.includes('.') && existsSync(join(dir, pathname)), `${route} → ${href}`)
    }
  }
}

const overview = documents.get('/components')!
const cards = Array.from(overview.matchAll(/<h2\b[^>]*>\s*<a\b[^>]*\shref="([^"]+)"/g), match => match[1])
assert.deepEqual(cards, families.map(family => family.path))
for (const family of families) {
  const html = documents.get(family.path)!
  assert.equal(html.match(/<h1\b[^>]*>(.*?)<\/h1>/)?.[1], family.title, family.path)
  assert.match(html, /<h2 id="api"/, family.path)
  const demos = html.split('data-demo="true"').slice(1)
  assert.ok(demos.length > 0, family.path)
  for (const demo of demos) {
    assert.match(demo, /<pre class="shiki /, family.path)
    assert.match(demo, /--shiki-dark:/, family.path)
  }
}
const css = styles.join('\n')
assert.match(css, /--colors-surface:/)
assert.match(css, /--colors-primary:/)
assert.ok(css.includes('.bg_black\\/17\\.5'), 'Missing carousel background utility')
assert.doesNotMatch(css, /prefers-color-scheme\s*:\s*dark/i)
console.log(`Verified ${routes.length} pages, 404.html, links, styles and highlighted examples.`)
