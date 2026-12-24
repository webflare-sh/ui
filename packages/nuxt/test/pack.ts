import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import type { TestProject } from 'vitest/node'

declare module 'vitest' {
  interface ProvidedContext {
    tarball: string
  }
}

export default function setup(project: TestProject) {
  const dir = mkdtempSync(join(tmpdir(), 'webflare-ui-pack-'))
  const tarball = join(dir, 'ui.tgz')
  function pack() {
    execFileSync('bun', ['pm', 'pack', '--ignore-scripts', '--filename', tarball], {
      cwd: resolve(import.meta.dirname, '../../..'),
    })
  }
  pack()
  project.provide('tarball', tarball)
  project.onTestsRerun(pack)
  return () => rmSync(dir, { recursive: true, force: true })
}
