// Türkçe sayfaları, eşitlendiğimiz İngilizce sürümle karşılaştırır.
//   node .github/scripts/ceviri.mjs durum          hangi sayfa ne kadar çevrildi
//   node .github/scripts/ceviri.mjs durum --yaz    translation/ listesindeki kutuları da günceller
//   node .github/scripts/ceviri.mjs kontrol [dosya]  bozulan yapıyı ve kodu bulur, terim uyarısı verir
//   node .github/scripts/ceviri.mjs kalan <dosya>    İngilizce kalan satırlar
//   node .github/scripts/ceviri.mjs asil <dosya>     sayfanın İngilizce aslı
//   node .github/scripts/ceviri.mjs kod <dosya>      kodda ekrana yazılan metinleri translation/kod-metinleri.json'a göre çevirir
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { deflateSync, inflateSync } from 'node:zlib'

const LISTE = 'translation/TR-CEVIRI-DOSYA-SIRASI.md'

/** Yapısı İngilizce sayfadan bilerek farklı olanlar. */
const ISTISNALAR = {
  'src/guide/quick-start.md':
    'Orijinalde kapanmamış bir kod bloğu var, burada kapatıldı',
  'src/translations/index.md': 'Türkçe çevirinin bağlantısı eklendi'
}

/** İngilizce asıldaki işaretleme hataları. Karşılaştırmadan önce düzeltilir, kaynakta düzelince etkisiz kalır. */
const KAYNAK_HATALARI = {
  // Kod bloğunun açılış satırı unutulmuş
  'src/guide/typescript/composition-api.md': [
    '\n\n<script setup lang="ts">\nconst props = defineProps<{ tier: number }>()',
    '\n\n```vue\n<script setup lang="ts">\nconst props = defineProps<{ tier: number }>()'
  ]
}
export const kaynakDuzelt = (dosya, en) =>
  KAYNAK_HATALARI[dosya] ? en.replace(...KAYNAK_HATALARI[dosya]) : en

const lf = (text) => text.replaceAll('\r\n', '\n')

/** Kod bloklarını çıkarır. `acik`, kapanmamış blok kaldıysa true olur. */
export function ayir(text) {
  const metin = []
  const kodlar = []
  let blok = null
  let sayi = 0
  for (const line of lf(text).split('\n')) {
    const cit = /^\s*(`{3,}|~{3,})(.*)$/.exec(line)
    if (blok) {
      if (cit && cit[1].startsWith(blok) && !cit[2].trim()) blok = null
      else kodlar.at(-1).push(line)
    } else if (cit) {
      blok = cit[1]
      kodlar.push([cit[2].trim()])
      sayi++
    } else metin.push(line)
  }
  return { metin, kodlar, sayi, acik: blok !== null }
}

const hepsi = (metin, re, al) => [...metin.join('\n').matchAll(re)].map(al)
const eksik = (a, b) => a.filter((x) => !b.includes(x))

const { metinler: METINLER, haric: HARIC } = JSON.parse(
  readFileSync(new URL('../../translation/kod-metinleri.json', import.meta.url), 'utf8')
)
const kacir = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** İçinde kod işareti olan anahtarlar aynen, tek kelimeler yalnızca etiketler arasında, diğerleri tam ifade olarak aranır. */
const desen = (x) =>
  /[<>'"`={}]|^\s|\s$/.test(x.replace(/(?<=\p{L})'(?=\p{L})/gu, ''))
    ? kacir(x)
    : x.includes(' ')
      ? `(?<![\\p{L}\\p{N}_$])${kacir(x)}(?![\\p{L}\\p{N}_$])`
      : `(?<=^\\s*|(?<![=-])>\\s*)${kacir(x)}(?=\\s*(?:<|\\{\\{|\uE000|$))`
const ANAHTARLAR = Object.keys(METINLER)
  .sort((a, b) => b.length - a.length)
  .map((x) => [x, new RegExp(desen(x), 'gu')])

/** Kodda ekrana yazılan metinleri translation/kod-metinleri.json tablosuna göre çevirir. */
export const kodCevir = (kod, dosya) =>
  kod
    .split('\n')
    .map((satir) => {
      // Çevrilen parça bir daha aranmasın diye yer tutucuyla saklanır
      const biten = []
      for (const [x, re] of ANAHTARLAR)
        if (!HARIC[dosya]?.includes(x))
          satir = satir.replace(re, () => `\uE000${biten.push(METINLER[x]) - 1}\uE001`)
      return satir.replace(/\uE000(\d+)\uE001/g, (_, i) => biten[i])
    })
    .join('\n')

const PLAY = /(https:\/\/play\.vuejs\.org\/#(?:__[A-Z]+__)*)(eN[\w+/=-]+)/g
const oku = (veri) => JSON.parse(inflateSync(Buffer.from(veri, 'base64')).toString())
/** Playground bağlantılarının taşıdığı kodu çevirir. */
const playCevir = (satir, dosya) =>
  satir.replace(PLAY, (hepsi, bas, veri) => {
    const eski = oku(veri)
    const yeni = Object.fromEntries(
      Object.entries(eski).map(([ad, kod]) => [
        ad,
        ad.endsWith('.json') ? kod : kodCevir(kod, dosya)
      ])
    )
    if (JSON.stringify(yeni) === JSON.stringify(eski)) return hepsi
    return bas + deflateSync(JSON.stringify(yeni), { level: 9 }).toString('base64')
  })
/** Sıkıştırma farkı sorun sayılmasın diye bağlantının içindeki kodu açar. */
const playAc = (link) =>
  link.replace(PLAY, (_, bas, veri) => bas + JSON.stringify(oku(veri)))

/** Bir Markdown sayfasında yalnızca kod bloklarını, canlı örnekleri ve Playground bağlantılarını çevirir. */
export function sayfaKoduCevir(text, dosya) {
  let cit = null
  let demo = null
  return text
    .split('\n')
    .map((satir) => {
      const c = /^\s*(`{3,}|~{3,})(.*)$/.exec(satir)
      if (cit) {
        if (c && c[1].startsWith(cit) && !c[2].trim()) cit = null
        else return kodCevir(satir, dosya)
      } else if (demo) {
        if (demo.test(satir)) demo = null
        else return kodCevir(satir, dosya)
      } else if (c) cit = c[1]
      else if (satir.includes('play.vuejs.org')) return playCevir(satir, dosya)
      else if (/^<script/.test(satir)) demo = /^<\/script>/
      else if (/^<div class="demo/.test(satir) && !/<\/div>\s*$/.test(satir)) demo = /^<\/div>/
      return satir
    })
    .join('\n')
}

/** Yorumlar ve tablodaki metinler çevrilebilir, kodun geri kalanı aynı kalmalı. */
const yorumsuz = (satirlar) =>
  satirlar
    .join('\n')
    .replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
    .replace(/^\s*#(?!\w+[ ,{:.]).*$/gm, '')
    .replace(/\s+/g, ' ')
    .trim()

/** Çeviride korunması gereken yapıyı karşılaştırır, sorunları döndürür. */
export function karsilastir(en, tr, dosya) {
  const a = ayir(en)
  const b = ayir(tr)
  const sorunlar = []
  if (b.acik) sorunlar.push('kapanmamış bir kod bloğu var')
  if (a.sayi !== b.sayi)
    sorunlar.push(`kod bloğu sayısı farklı: ${a.sayi} yerine ${b.sayi}`)

  else
    a.kodlar.forEach((kod, i) => {
      const beklenen = kod.map((x) => kodCevir(x, dosya))
      if (yorumsuz(beklenen) !== yorumsuz(b.kodlar[i]))
        sorunlar.push(
          `${i + 1}. kod bloğunda yorumlar ve kod-metinleri.json dışında değişiklik var: ${(
            b.kodlar[i].find((x) => x.trim() && !beklenen.includes(x)) ?? ''
          ).trim()}`
        )
    })

  const baslik = (m) =>
    hepsi(m, /^(#+) .*?((?:\s?\\\*)*)\s*\{(#[^}]+)\}/gm, (x) =>
      `${x[1]} ${x[2].replaceAll(' ', '')}{${x[3]}}`
    )
  const link = (m) => hepsi(m, /\]\(([^)\s]+)/g, (x) => playAc(x[1]))
  a.metin = a.metin.map((x) => playCevir(x, dosya))
  for (const x of eksik(baslik(a.metin), baslik(b.metin)))
    sorunlar.push(`başlık seviyesi, \\* işareti veya anchor değişmiş: ${x}`)
  for (const x of new Set(eksik(link(a.metin), link(b.metin))))
    sorunlar.push(`link eksik veya değişmiş: ${x}`)

  const kutu = (m) => m.filter((x) => /^\s*:::/.test(x)).length
  if (kutu(a.metin) !== kutu(b.metin))
    sorunlar.push(
      `::: satırı sayısı farklı: ${kutu(a.metin)} yerine ${kutu(b.metin)}`
    )
  return sorunlar
}


/** Sözlükteki ilk tablo: [ingilizce, türkçe] */
function terimler() {
  const tablo = lf(readFileSync('GLOSSARY.md', 'utf8')).split('\n## ')[1]
  return [...tablo.matchAll(/^\| ([^|]+?) \| ([^|]+?) \|/gm)]
    .slice(1)
    .filter((x) => !x[1].startsWith(':'))
    .map((x) => [x[1], x[2]])
}

const YASAK = [
  [/(?<![\p{L}])(direktif|ebeveyn|yuva|çerçeve|reaktif|reaktiv|öznitelik)/giu, 'sözlükteki karşılığı değil'],
  [/(?<![\p{L}])(ön uç|arka uç)/giu, 'frontend / backend yazılır'],
  [/(?<![\p{L}])(kolayca|basitçe)(?![\p{L}])/giu, 'zorluğu küçümseyen kelime'],
  [/(?<![\p{L}])tip(i|ler|leri|lerin|in|ini|inde)?(?![\p{L}])/gu, '"type" için "tür" yazılır']
]

/** Düzeltilmesi okuyana kalan terim uyarıları. */
export function uyarilar(en, tr, liste) {
  const temizle = (x) =>
    ayir(x)
      .metin.filter((y) => !/^\s*(#|:::)/.test(y))
      .join('\n')
      .replace(/`[^`\n]*`|\]\([^)]*\)|<[^>]*>|\{#[^}]*\}/g, ' ')
  const a = temizle(en)
  const b = temizle(tr)
  const cikan = []
  for (const [re, neden] of YASAK)
    for (const x of new Set([...b.matchAll(re)].map((m) => m[0])))
      cikan.push(`"${x}": ${neden}`)
  for (const [ing, turkce] of liste) {
    const re = new RegExp(`\\(${kacir(ing)}(s|es)?[),]`, 'giu')
    const say = [...b.matchAll(re)].length
    if (say > 1) cikan.push(`"(${ing})" ${say} kez açıklanmış, yalnızca ilki kalmalı`)
    const kok = turkce.split(' (')[0].replace(/[ıiuü]$/u, '')
    if (
      say === 0 &&
      new RegExp(`(?<![\\p{L}-])${kacir(ing)}(s|es)?(?![\\p{L}-])`, 'iu').test(a) &&
      b.toLocaleLowerCase('tr').includes(kok.toLocaleLowerCase('tr'))
    )
      cikan.push(`"${turkce}" ilk geçişte "(${ing})" ile açıklanmamış`)
  }
  return cikan
}

/** Çevrilecek metin satırları: en az dört kelimelik düz yazı. */
const cumleler = (text) =>
  ayir(lf(text).replace(/^<script[\s\S]*?^<\/script>/gm, ''))
    .metin.map((x) => x.trim())
    .filter((x) => {
      if (/^(<|import |const |\/\/)/.test(x)) return false
      // Yalnızca ad taşıyan link satırı (ör. bülten adı) çevrilmez
      if (/^[-*] \[[^\]]*\]\(http[^)]*\)$/.test(x)) return false
      const sade = x.replace(/`[^`]*`|\]\([^)]*\)|<[^>]*>|\{#[^}]*\}/g, ' ')
      return (sade.match(/\p{L}{2,}/gu) ?? []).length >= 4
    })

/** Çevrilen cümle oranı (0-100). Çevrilecek metin yoksa null. */
export function oran(en, tr) {
  const kaynak = cumleler(en)
  if (!kaynak.length) return null
  const kalan = new Set(cumleler(tr))
  const cevrilen = kaynak.filter((x) => !kalan.has(x)).length
  return Math.floor((cevrilen / kaynak.length) * 100)
}

const git = (...args) =>
  execFileSync('git', args, {
    encoding: 'utf8',
    maxBuffer: 1 << 28,
    stdio: ['ignore', 'pipe', 'pipe']
  })

function sayfalar(dosyalar = []) {
  let taban
  try {
    taban = git('merge-base', 'HEAD', 'refs/remotes/upstream/main').trim()
  } catch {
    console.error(
      'İngilizce kaynak bulunamadı. Önce şunları çalıştırın:\n' +
        '  git remote add upstream https://github.com/vuejs/docs.git\n' +
        '  git fetch upstream main'
    )
    process.exit(2)
  }
  const kaynakta = new Set(
    git('ls-tree', '-r', '-z', '--name-only', taban, 'src').split('\0')
  )
  return git('ls-files', '-z', 'src')
    .split('\0')
    .filter((f) => f.endsWith('.md') && kaynakta.has(f))
    .filter((f) => !dosyalar.length || dosyalar.includes(f))
    .map((f) => ({
      f,
      en: kaynakDuzelt(f, lf(git('show', `${taban}:${f}`))),
      tr: lf(readFileSync(f, 'utf8'))
    }))
}

function durum(yaz) {
  const satirlar = sayfalar()
    .map(({ f, en, tr }) => ({ f, yuzde: oran(en, tr) }))
    .filter((x) => x.yuzde !== null)
  const tamam = satirlar.filter((x) => x.yuzde >= 90)
  const kismen = satirlar.filter((x) => x.yuzde > 0 && x.yuzde < 90)
  const bekleyen = satirlar.filter((x) => x.yuzde === 0)
  const metin = [
    `## Çeviri durumu: ${tamam.length}/${satirlar.length} sayfa (%${Math.round(
      (tamam.length / satirlar.length) * 100
    )})`,
    '',
    `### Tamamlanan (${tamam.length})`,
    ...tamam.map((x) => `- [x] ${x.f}${x.yuzde < 100 ? ` (%${x.yuzde})` : ''}`),
    '',
    `### Yarım kalan (${kismen.length})`,
    ...kismen.map((x) => `- [ ] ${x.f} (%${x.yuzde})`),
    '',
    `### Bekleyen (${bekleyen.length})`,
    ...bekleyen.map((x) => `- [ ] ${x.f}`),
    ''
  ].join('\n')
  console.log(metin)
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, metin)
  if (yaz) {
    const bitti = new Set(tamam.map((x) => x.f))
    const eski = readFileSync(LISTE, 'utf8')
    const yeni = eski.replace(
      /^- \[[ x]\] (src\/\S+\.md)/gm,
      (_, f) => `- [${bitti.has(f) ? 'x' : ' '}] ${f}`
    )
    if (yeni !== eski) writeFileSync(LISTE, yeni)
  }
}

function kontrol(dosyalar) {
  let hata = 0
  const liste = terimler()
  for (const { f, en, tr } of sayfalar(dosyalar)) {
    if (en === tr) continue
    if (dosyalar.length)
      for (const uyari of uyarilar(en, tr, liste)) console.log(`uyarı: ${uyari}`)
    if (ISTISNALAR[f]) continue
    for (const sorun of karsilastir(en, tr, f)) {
      hata++
      console.log(
        process.env.GITHUB_ACTIONS
          ? `::error file=${f}::${sorun}`
          : `${f}: ${sorun}`
      )
    }
  }
  console.log(hata ? `\n${hata} sorun bulundu.` : 'Çevirilerin yapısı sağlam.')
  if (hata) process.exitCode = 1
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [komut, ...kalani] = process.argv.slice(2)
  const dosyalar = kalani.map((x) => x.replaceAll('\\', '/'))
  if (komut === 'durum') durum(kalani.includes('--yaz'))
  else if (komut === 'kontrol') kontrol(dosyalar)
  else if (komut === 'kod' && dosyalar.length)
    for (const f of dosyalar) {
      const eski = readFileSync(f, 'utf8')
      const son = eski.includes('\r\n') ? '\r\n' : '\n'
      const yeni = (f.endsWith('.md') ? sayfaKoduCevir : kodCevir)(lf(eski), f)
      if (yeni !== lf(eski)) {
        writeFileSync(f, yeni.replaceAll('\n', son))
        console.log(f)
      }
    }
  else if (komut === 'kalan' && dosyalar.length)
    for (const { en, tr } of sayfalar(dosyalar)) {
      const kaynak = new Set(cumleler(en))
      for (const x of cumleler(tr)) if (kaynak.has(x)) console.log(x)
    }
  else if (komut === 'asil' && dosyalar.length)
    for (const { en } of sayfalar(dosyalar)) process.stdout.write(en)
  else {
    console.error(
      'Kullanım: ceviri.mjs durum [--yaz] | kontrol [dosya] | kod <dosya> | kalan <dosya> | asil <dosya>'
    )
    process.exitCode = 2
  }
}
