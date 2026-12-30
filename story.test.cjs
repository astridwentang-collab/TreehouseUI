const test = require('node:test')
const assert = require('node:assert/strict')
const {story, response, sources} = require('./story.js')

test('the initial reply exposes the older source, with a later correction available', () => {
  assert.deepEqual(sources('pending',true),[1])
  assert.match(story.pages[2][2],/改主意/)
})
test('one-time exceptions expire and both versions ask again', () => {
  assert.deepEqual(sources('skip', true),[])
  for(const i of [0,1]) assert.match(response('skip', i, true),/？/)
})
test('confirmed decisions share evidence but change the next reply', () => {
  for(const mode of ['quiet','wake']) assert.deepEqual(sources(mode,true),[1,2])
  for(const i of [0,1]) {
    assert.notEqual(response('quiet',i,true),response('wake',i,true))
    assert.match(response('wake',i,true),/叫醒|到点/)
  }
})
test('closing the history gate isolates the modelled answer in both branches', () => {
  for(const mode of Object.keys(story.modes)) {
    assert.deepEqual(sources(mode,false),[])
    for(const i of [0,1]) assert.equal(response(mode,i,false),response('pending',i,false))
    assert.notEqual(response(mode,0,true),response(mode,1,true))
  }
})
test('the map has six distinct destinations and all supporting images are packaged', () => {
  const fs=require('node:fs'), path=require('node:path')
  assert.equal(new Set(story.rooms.map(room=>room[0])).size,6)
  for(const name of ['day','night','tree','plaque','weather','welcome','couple',...story.rooms.map(r=>'room-'+r[3])])
    assert.ok(fs.statSync(path.join(__dirname,'art',name+'.webp')).size>1000)
})