import assert from 'node:assert/strict'
import { test } from 'node:test'
import { writeFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'
import manifest from '../component/component.json' with {type:'json'}
import page from '../component/views/photos.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import fixtures from './fixtures/contracts.json' with {type:'json'}
import { legacyManifest, project } from './tools.mjs'

const runtime = new URL('../component/', import.meta.url)
const ref = {id:'$state.id', version:'$state.version'}
const actions = {
  pick: ['pick', {source:'photos'}],
  file: ['pick', {source:'file'}],
  list: ['list', {from:'$state.from',to:'$state.to',offset:'$state.offset'}],
  preview: ['get', {...ref,mode:'preview'}],
  classify: ['get', {...ref,mode:'classify'}],
  import: ['import', ref],
  createalbum: ['createalbum', {name:'$state.albumName'}],
  addtoalbum: ['addtoalbum', ref],
  removefromalbum: ['removefromalbum', ref],
  export: ['export', {...ref,name:'$state.filename'}]
}

test('Only explicit actions map to the native panel and its transient selection', () => {
  assert.deepEqual(manifest.views.slice(0,1), [{id:'photos',name:'Photos',entry:'views/photos.json',requires:['connector:photos']}])
  assert.equal(page.presentationVersion, 4)
  assert.deepEqual(page.dataSources, [])
  assert.equal(page.configuration, undefined)
  assert.equal(page.refresh, undefined)
  assert.deepEqual(page.layout[0], {type:'binding',title:'@l10n:connector.photos.name'})
  assert.deepEqual(page.state, {from:'',to:'',offset:0,id:'',version:'',filename:'',albumName:''})
  assert.deepEqual(page.actions, Object.entries(actions).map(([id,[operation,input]]) =>
    ({id,operation,input,name:'@l10n:ui.photos.'+id})))
  assert.doesNotMatch(JSON.stringify(page.layout), /"(?:preview|labels|id|version)"(?=,|\])/)
})

test('Chat only opens the localized View and never grants picker, album or preview access', t => {
  const {dir,run} = project(t,runtime)
  const file = join(dir,'component/views/photos.json')
  assert.deepEqual(page.chat, [{mode:'entry'}])
  for (const dict of [en,zh]) {
    for (const key of [page.title, page.emptyState, page.errorState, page.accessibility]) {
      assert.ok(dict[key.replace(/^@l10n:/,'')]?.trim())
    }
    assert.match(dict['ui.photos.pickHint'], /chat|聊天/)
    assert.notEqual(dict['ui.photos.pick'], dict['ui.photos.list'])
  }
  const projectResult = (operation,field,mode) =>
    ({mode, connector:'photos', operation, layout:'text', fields:[field]})
  for (const chat of [
    [{mode:'entry', action:'pick'}],
    [{mode:'entry', fields:['preview']}],
    [{mode:'entry'},projectResult('list','items.date','summary')],
    [projectResult('pick','id','summary')],
    [projectResult('list','items.date','temporary')],
    [projectResult('get','preview','temporary')]
  ]) {
    writeFileSync(file, JSON.stringify({...page,chat}))
    assert.match(run(['package'],1).field, /^views\/photos\.json#\/chat\/0/)
  }
  writeFileSync(file, JSON.stringify(page))
  const previous = legacyManifest(dir, manifest, '0.8.2')
  writeFileSync(join(dir,'component/component.json'), JSON.stringify(previous))
  assert.equal(run(['validate'],1).code, 'version')
  // Reconstruct the old Apple-only deployment, including its original authorization graph.
  const mac = {...previous, connectors:previous.connectors.slice(0,1), views:previous.views.slice(0,1)}
  delete mac.skills
  writeFileSync(join(dir,'component/component.json'), JSON.stringify(mac))
  for (const path of [previous.connectors[1].entry,'views/immich.json','views/transfer.json','skills/find/SKILL.md'])
    unlinkSync(join(dir,'component',path))
  const {chat,...legacy} = page
  writeFileSync(file, JSON.stringify(legacy))
  assert.deepEqual(run(['inspect']).hostRequirements, {apple:1})
})

test('The issued selection, date and destination fields satisfy all ten host inputs', t => {
  const {dir,run} = project(t, runtime)
  const accepted = fixtures.filter(c => c.expect === 'accept')
  const pick = accepted.find(c => c.operation === 'pick').output
  const album = accepted.find(c => c.operation === 'list').output.items[0]
  const cases = page.actions.map(({id,operation,input}) => {
    const item = id.endsWith('album') ? album : pick
    const state = {id:item.id, version:item.version, from:'2024-01-01',to:'2024-12-31',
      offset:20,albumName:'Example',filename:'Slide.jpg'}
    const values = Object.entries(input).map(([key,value]) =>
      [key,value.startsWith('$state.') ? state[value.slice(7)] : value])
    return {connector:'photos',operation,caller:'view',input:Object.fromEntries(values),expect:'accept'}
  })
  writeFileSync(join(dir,'cases.json'), JSON.stringify(cases))
  assert.equal(run(['test','component','cases.json']).cases, 10)
})

test('The verified archive contains only audited pages, connectors, Skill, translations and manifest', t => {
  const {run} = project(t,runtime)
  const info = run(['inspect'])
  assert.equal(info.manifest.id, 'photos')
  assert.equal(info.manifest.minAidesVersion, '0.8.6')
  assert.deepEqual(info.chatPages, ['views/photos.json'])
  assert.deepEqual(info.hostRequirements, {apple:1, chatSummary:1, file:1, service:1, ecosystemServices:2})
  assert.deepEqual(run(['validate']).files.sort(), [
    'component.json','connectors/immich.json','connectors/photos.json','locales/en.json','locales/zh-Hans.json',
    'skills/find/SKILL.md','views/immich.json','views/photos.json','views/transfer.json'
  ])
  const pkg = run(['package'])
  const path = join('dist',pkg.filename)
  const result = run(['verify',path,path+'.sha256'])
  assert.equal(result.sha256, pkg.sha256)
  assert.equal(result.sha256, run(['test']).sha256)
  assert.equal(result.version, manifest.version)
})

test('English and Simplified Chinese cover the native panel including consent and recovery', t => {
  const {dir,run} = project(t,runtime)
  assert.equal(en['component.description'],manifest.description)
  assert.deepEqual(Object.keys(zh).sort(), Object.keys(en).sort())
  const panel = 'pickHint albumHint classifyHint importHint exportHint removeHint addHint createHint ' +
    'from to albumName filename previous next date width height status select selected clear local cloudOnly ' +
    'unknown verified submitted noLabels label confidence expired invalidDates invalidAlbumName ' +
    'invalidFilename previewAlt photosSource fileSource'
  for (const dict of [en,zh]) {
    for (const key of [...Object.keys(actions),...panel.split(' ')]) assert.ok(dict['ui.photos.'+key]?.trim(),key)
    assert.notEqual(dict['ui.photos.submitted'], dict['ui.photos.verified'])
    assert.match(dict['ui.photos.exportHint'], /Keynote/)
  }
  const locales = join(dir, 'component/locales')
  writeFileSync(join(locales,'fr.json'), JSON.stringify({'view.photos.name':'Images'}))
  const {coverage} = run(['locales']).locales
  assert.deepEqual(coverage.en.missing, [])
  assert.deepEqual(coverage['zh-Hans'].missing, [])
  assert.equal(coverage.fr.translated,1)
  assert.ok(coverage.fr.missing.includes('ui.photos.pick'))
  const partial = {...en}
  delete partial['ui.photos.preview']
  writeFileSync(join(locales,'en.json'), JSON.stringify(partial))
  assert.equal(run(['package'],1).code, 'localization')
})
