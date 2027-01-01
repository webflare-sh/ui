import { defineConfig } from '@pandacss/dev'
import { preset } from '../../packages/preset/src/index'
import config from './panda.config'

const { designSystem: _designSystem, ...docs } = config

export default defineConfig({
  ...docs,
  presets: [preset],
  include: [...docs.include, '../../packages/components/src/**/*.{ts,vue}'],
  exclude: ['../../packages/components/src/{generated,vue}/**'],
})
