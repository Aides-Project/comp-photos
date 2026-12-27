import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import connector from '../component/connectors/photos.json' with {type:'json'}
import fixtures from './fixtures/contracts.json' with {type:'json'}
import { cli, legacyManifest, project } from './tools.mjs'

const runtime = new URL('../component/', import.meta.url)
const operations = Object.fromEntries(connector.operations.map(op => [op.id, op]))

test('All eight Photos routes require user interaction and an Apple resource', () => {
  const matrix = JSON.parse(readFileSync(join(dirname(cli), '../specifications/v1/apple-routes.json')))
  const routes = matrix.filter(route => route.profile === 'apple.photos')
  assert.equal(routes.length, 8)
  assert.deepEqual(Object.keys(connector).sort(), ['operations', 'resources'])
  assert.deepEqual(connector.resources, [{id:'apple',type:'resource'}])
  assert.deepEqual(Object.keys(operations).sort(), routes.map(route => route.operation).sort())
  for (const {operation, action, effects, profile} of routes) {
    const op = operations[operation]
    assert.deepEqual(op.execution, {adapter:'host',version:1,capability:'apple',profile:{id:profile},action})
    assert.deepEqual(op.availability, ['view'])
    assert.deepEqual(op.effects, effects)
    assert.deepEqual(op.resources, ['apple'])
    assert.equal(op.input.additionalProperties, false)
    assert.equal(op.output.additionalProperties, false)
    assert.deepEqual(op.input.required, Object.keys(op.input.properties))
    for (const caller of ['agent', 'script', 'widget', 'automation', 'view']) {
      const expect = caller === 'view' ? 'accept' : 'deny'
      assert.ok(fixtures.some(c => c.operation === operation && c.caller === caller && c.expect === expect))
    }
  }
})

test('Metadata stays minimal and only explicit reads can return a preview or local labels', () => {
  const item = ['date','height','id','source','status','version','vision','width']
  const page = operations.list.output.properties.items
  assert.equal(page.maxItems, 20)
  assert.equal(page.items.additionalProperties, false)
  assert.deepEqual(page.items.properties.source.enum, ['album'])
  assert.deepEqual(Object.keys(page.items.properties).sort(), item)
  assert.deepEqual(Object.keys(operations.pick.output.properties).sort(), item.filter(key => key !== 'date'))
  assert.deepEqual(operations.pick.input.properties.source.enum, ['photos', 'file'])
  const get = operations.get
  assert.deepEqual(Object.keys(get.output.properties).sort(), [...item, 'labels', 'preview'].sort())
  assert.deepEqual(get.input.properties.mode.enum, ['preview','classify'])
  assert.equal(get.output.properties.labels.maxItems, 5)
  assert.equal(get.output.properties.labels.items.additionalProperties, false)
  assert.equal(get.output.properties.preview.maxLength, 262144)
  for (const id of ['import','addtoalbum','removefromalbum','export','get']) {
    for (const key of ['id','version']) assert.equal(operations[id].input.properties[key].format, 'uuid')
  }
  assert.deepEqual(operations.import.output.properties, {status:{type:'string',enum:['submitted']}})
})

test('Reject old hosts, caller expansion, device overrides, altered effects and open inputs', t => {
  const {dir, run} = project(t, runtime)
  const path = join(dir, 'component/connectors/photos.json')
  for (const change of [
    ops => ops.list.availability.push('agent'),
    ops => ops.get.availability.push('automation'),
    ops => ops.export.input.properties.path = {type:'string'},
    ops => ops.import.input.properties.targetDeviceID = {type:'string'},
    ops => ops.addtoalbum.effects.pop(),
    ops => ops.removefromalbum.execution.action = 'read',
    ops => ops.pick.input.additionalProperties = true
  ]) {
    const copy = structuredClone(connector)
    change(Object.fromEntries(copy.operations.map(op => [op.id, op])))
    writeFileSync(path, JSON.stringify(copy))
    assert.match(run(['package'], 1).field, /^connectors\/photos.json#\/operations\//)
  }
  writeFileSync(path, JSON.stringify(connector))
  const manifest = join(dir,'component/component.json')
  const current = JSON.parse(readFileSync(manifest))
  writeFileSync(manifest, JSON.stringify({...current, minAidesVersion:'0.8.5'}))
  assert.equal(run(['package'], 1).code, 'version')
  writeFileSync(manifest, JSON.stringify(legacyManifest(dir, current, '0.8.0')))
  assert.equal(run(['inspect'], 1).code, 'version')
})
