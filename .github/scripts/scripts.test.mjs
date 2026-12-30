import assert from 'node:assert/strict'
import { test } from 'node:test'
import { kaynakDuzelt, karsilastir, oran, uyarilar } from './ceviri.mjs'
import { read } from './pr-title.mjs'

const title = (text) => read(text).title

test('eksik emojiyi ekler, yanlış olanı düzeltir', () => {
  assert.equal(
    title('ceviri(essentials): computed sayfasını çevir'),
    '🌐 ceviri(essentials): computed sayfasını çevir'
  )
  assert.equal(title('🎉 fix: kırık linki düzelt.'), '🐛 fix: kırık linki düzelt')
  assert.equal(title('♻️ refactor: betiği sadeleştir'), '♻️ refactor: betiği sadeleştir')
})
test('sync ve deps kapsamlarının kendi emojisi ve etiketi var', () => {
  assert.equal(title('chore(sync): vuejs/docs ile eşitle'), '🔄 chore(sync): vuejs/docs ile eşitle')
  assert.equal(title('⬆️ chore(deps): bump vue'), '⬆️ chore(deps): bump vue')
  assert.deepEqual(read('chore(sync): a').labels, ['sync'])
  assert.deepEqual(read('ceviri(api): a').labels, ['translation'])
  assert.deepEqual(read('chore: a').labels, [])
})
test('diğer başlıkları reddeder', () => {
  for (const bad of ['Update README', 'çeviri: a', 'feature: a', 'fix:', 'constructor: a', ''])
    assert.ok(read(bad).error, bad)
})

const en = '# Title \\* {#a}\n\nThis is a [long link](/guide/x) sentence here.\n\n```js\n// note\n```\n'
test('yapısı korunan çeviride sorun bulmaz', () => {
  const tr = '# Başlık \\* {#a}\n\nBu, [uzun linkli](/guide/x) bir cümledir.\n\n```js\n// not\n```\n'
  assert.deepEqual(karsilastir(en, tr), [])
  assert.equal(oran(en, tr), 100)
  assert.equal(oran(en, en), 0)
})
test('bozulan anchor, link, işaret ve kod bloğunu bulur', () => {
  assert.equal(karsilastir(en, en.replace('{#a}', '{#b}')).length, 1)
  assert.equal(karsilastir(en, en.replace(' \\*', '')).length, 1)
  assert.equal(karsilastir(en, en.replace('/guide/x', '/rehber/x')).length, 1)
  assert.equal(karsilastir(en, en.replace('note\n```', 'note\n')).length, 1)
})
test('bilinen kaynak hatasını düzeltir, düzelmiş kaynağa dokunmaz', () => {
  const f = 'src/guide/typescript/composition-api.md'
  const kod = '<script setup lang="ts">\nconst props = defineProps<{ tier: number }>()\n```\n'
  const dogru = 'a:\n\n```vue\n' + kod
  assert.equal(kaynakDuzelt(f, 'a:\n\n' + kod), dogru)
  assert.equal(kaynakDuzelt(f, dogru), dogru)
})
test('kodda yorum dışındaki değişikliği bulur', () => {
  const kod = '```js\n// note\nconst a = 1\n```\n'
  assert.deepEqual(karsilastir(kod, kod.replace('note', 'not')), [])
  assert.equal(karsilastir(kod, kod.replace('const a', 'const b')).length, 1)
})
test('terimin ilk geçişte bir kez açıklanmasını ister', () => {
  const liste = [['lifecycle', 'yaşam döngüsü']]
  const asil = 'The lifecycle of a component.'
  assert.equal(uyarilar(asil, 'Yaşam döngüsü böyledir.', liste).length, 1)
  assert.equal(uyarilar(asil, 'Yaşam döngüsü (lifecycle) böyledir.', liste).length, 0)
  assert.equal(uyarilar(asil, 'Yaşam döngüsü (lifecycle), döngü (lifecycle).', liste).length, 1)
  assert.equal(uyarilar(asil, 'Bir direktif.', liste).length, 1)
})
