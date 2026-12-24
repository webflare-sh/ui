import { execFileSync } from 'node:child_process'
import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { inject } from 'vitest'

export function installConsumer(fixture: string, consumer: string, optionalPeers: string[] = []) {
  const { peerDependencies, peerDependenciesMeta } = JSON.parse(readFileSync(
    new URL('../../../package.json', import.meta.url), 'utf8',
  )) as {
    peerDependencies: Record<string, string>
    peerDependenciesMeta: Record<string, { optional?: boolean }>
  }
  const peers = Object.fromEntries(
    Object.entries(peerDependencies).filter(([name]) => !peerDependenciesMeta[name]?.optional || optionalPeers.includes(name)),
  )
  cpSync(fixture, consumer, { recursive: true })
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({
    name: 'webflare-ui-consumer',
    private: true,
    type: 'module',
    dependencies: { ...peers, '@webflare/ui': inject('tarball'), 'typescript': '5.9.3' },
  }))
  execFileSync('bun', ['install', '--ignore-scripts'], { cwd: consumer })
}
