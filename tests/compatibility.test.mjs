import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { satisfies } from 'semver'

test('plugin manifest accepts Desktop 0.17.0 and previous DSH runtimes', () => {
  const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
  const range = manifest.peerDependencies['@deepseek-ai/dsh-tools']
  for (const version of ['0.1.7-rc.1', '0.2.0-rc.1', '0.2.1', '0.3.0-rc.4']) {
    assert.ok(satisfies(version, range), version)
  }
  for (const version of ['0.1.6', '0.3.0-alpha.1', '0.4.0']) {
    assert.ok(!satisfies(version, range), version)
  }
})
