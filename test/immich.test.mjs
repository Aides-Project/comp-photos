import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import connector from '../component/connectors/immich.json' with {type:'json'}
import manifest from '../component/component.json' with {type:'json'}
import album from '../component/views/immich.json' with {type:'json'}
import copies from '../component/views/transfer.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import {project} from './tools.mjs'
import {join} from 'node:path'
import {writeFileSync} from 'node:fs'

const ops=Object.fromEntries(connector.operations.map(o=>[o.id,o]))
test('Optional Immich does not extend Apple authority or expose thumbnails to chat or widgets',()=>{
  assert.equal(manifest.id,'photos')
  assert.equal(manifest.version,'1.2.0')
  assert.deepEqual(manifest.connectors.map(e=>e.id),['photos','immich'])
  assert.deepEqual(manifest.views.map(v=>v.requires),[['connector:photos'],['connector:immich'],['connector:immich']])
  assert.deepEqual(connector.connections,[{id:'immich',origin:'https://immich.invalid'}])
  assert.deepEqual(connector.resources,[{id:'album',type:'directory'}])
  for(const o of connector.operations){
    assert.deepEqual(o.availability,[o.id==='metadata'?'agent':'view'])
    assert.equal(o.input.additionalProperties,false)
    assert.equal(o.output.additionalProperties,false)
    assert.deepEqual(o.resources,['album'])
    if(o.connection) {
      assert.equal(o.connection,'immich')
      assert.deepEqual(o.effects,[o.execution.action,'outbound'])
      assert.equal(o.execution.profile.id,'immich')
      assert.equal(o.execution.version,1)
      assert.equal(o.execution.capability,'service')
    } else assert.equal(o.execution.capability,'file')
    assert.notEqual(o.execution.action,'delete')
  }
  assert.deepEqual(Object.keys(ops.metadata.output.properties.items.items.properties),['day'])
  assert.equal(ops.metadata.output.properties.items.maxItems,12)
  assert.equal(ops.remove.execution.action,'update')
  assert.equal(ops.download.execution.action,'create')
  assert.equal(manifest.widgets,undefined)
  assert.match(readFileSync(new URL('../component/skills/find/SKILL.md',import.meta.url),'utf8'),/local model approval/)
})
test('Only manual controls request bytes or writes, with selected row and reviewed file',()=>{
  for (const page of [album,copies]){
    assert.equal(page.chat,undefined)
    assert.equal(page.layout[0].type,'binding')
    for(const source of page.dataSources) assert.ok(['list','browse'].includes(source.operation))
    for(const a of page.actions) {
      assert.deepEqual(Object.keys(a.input).sort(),[...ops[a.operation].input.required].sort())
      if(a.input.id) assert.deepEqual([a.input.id,a.input.version],['$row.id','$row.version'])
      if(a.input.resource) assert.equal(a.input.resource,'$data.browse.resource')
      assert.ok(en[a.name.slice(6)] && zh[a.name.slice(6)])
    }
  }
  const entries=Object.fromEntries(copies.actions.map(a=>[a.id,a.input]))
  assert.equal(entries.download.directory,'$data.list.directory')
  assert.equal(entries.upload.digest,'$result.digest')
  assert.equal(entries.upload.handle,'$result.handle')
})
test('Admissions and refusal fixtures cover each actual action',t=>{
  const {dir,run}=project(t,new URL('../component/',import.meta.url))
  const cases=JSON.parse(readFileSync(new URL('./fixtures/immich.json',import.meta.url)))
  const file=join(dir,'immich.json')
  writeFileSync(file,JSON.stringify(cases))
  assert.equal(run(['test','component',file]).cases,cases.length)
  for(const operation of Object.keys(ops)) for(const expect of ['accept','deny']) {
    assert.ok(cases.some(c=>c.operation===operation&&c.expect===expect))
  }
})
