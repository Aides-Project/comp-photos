import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, renameSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const cli = process.env.AIDES_COMPONENT_CLI ?? fileURLToPath(new URL('../.aides-tools/cli/index.mts', import.meta.url))

// Only in a disposable copy, so old feature gates still run before the new directory version check.
export function legacyManifest(dir, manifest, minAidesVersion) {
  renameSync(join(dir, 'component/connectors'), join(dir, 'component/connector'))
  const connectors = manifest.connectors.map(item => ({...item, entry:['connector', item.id + '.json'].join('/')}))
  return {...manifest, minAidesVersion, connectors}
}

export function project(t, runtime) {
  const dir = mkdtempSync(join(tmpdir(), 'photos-'))
  t.after(() => rmSync(dir, {recursive: true, force: true}))
  cpSync(runtime, join(dir, 'component'), {recursive: true})
  function run(args, expectedStatus = 0) {
    const result = spawnSync(process.execPath, [cli, ...args, '--json'], {cwd: dir, encoding: 'utf8'})
    assert.equal(result.status, expectedStatus, result.stderr || result.stdout)
    return JSON.parse(expectedStatus ? result.stderr : result.stdout)
  }
  return {dir, run}
}
