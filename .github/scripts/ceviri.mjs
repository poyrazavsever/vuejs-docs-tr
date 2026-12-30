// Türkçe sayfaları, eşitlendiğimiz İngilizce sürümle karşılaştırır.
//   node .github/scripts/ceviri.mjs durum          hangi sayfa ne kadar çevrildi
//   node .github/scripts/ceviri.mjs durum --yaz    translation/ listesindeki kutuları da günceller
//   node .github/scripts/ceviri.mjs kontrol        bozulan anchor, link ve kod bloklarını bulur
import { execFileSync } from 'node:child_process'
import { appendFileSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const LISTE = 'translation/TR-CEVIRI-DOSYA-SIRASI.md'

/** Yapısı İngilizce sayfadan bilerek farklı olanlar. */
const ISTISNALAR = {
  'src/guide/quick-start.md':
    'Orijinalde kapanmamış bir kod bloğu var, burada kapatıldı',
  'src/translations/index.md': 'Türkçe çevirinin bağlantısı eklendi'
}

const lf = (text) => text.replaceAll('\r\n', '\n')

/** Kod bloklarını çıkarır. `acik`, kapanmamış blok kaldıysa true olur. */
export function ayir(text) {
  const metin = []
  let blok = null
  let sayi = 0
  for (const line of lf(text).split('\n')) {
    const cit = /^\s*(`{3,}|~{3,})(.*)$/.exec(line)
    if (blok) {
      if (cit && cit[1].startsWith(blok) && !cit[2].trim()) blok = null
    } else if (cit) {
      blok = cit[1]
      sayi++
    } else metin.push(line)
  }
  return { metin, sayi, acik: blok !== null }
}

const hepsi = (metin, re, al) => [...metin.join('\n').matchAll(re)].map(al)
const eksik = (a, b) => a.filter((x) => !b.includes(x))

/** Çeviride korunması gereken yapıyı karşılaştırır, sorunları döndürür. */
export function karsilastir(en, tr) {
  const a = ayir(en)
  const b = ayir(tr)
  const sorunlar = []
  if (b.acik) sorunlar.push('kapanmamış bir kod bloğu var')
  if (a.sayi !== b.sayi)
    sorunlar.push(`kod bloğu sayısı farklı: ${a.sayi} yerine ${b.sayi}`)

  const baslik = (m) =>
    hepsi(m, /^(#+) .*?((?:\s?\\\*)*)\s*\{(#[^}]+)\}/gm, (x) =>
      `${x[1]} ${x[2].replaceAll(' ', '')}{${x[3]}}`
    )
  const link = (m) => hepsi(m, /\]\(([^)\s]+)/g, (x) => x[1])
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

/** Çevrilecek metin satırları: en az dört kelimelik düz yazı. */
const cumleler = (text) =>
  ayir(text)
    .metin.map((x) => x.trim())
    .filter((x) => {
      if (/^(<|import |const |\/\/)/.test(x)) return false
      const sade = x.replace(/`[^`]*`|\]\([^)]*\)|<[^>]*>/g, ' ')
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

function sayfalar() {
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
    .map((f) => ({
      f,
      en: lf(git('show', `${taban}:${f}`)),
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

function kontrol() {
  let hata = 0
  for (const { f, en, tr } of sayfalar()) {
    if (en === tr || ISTISNALAR[f]) continue
    for (const sorun of karsilastir(en, tr)) {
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
  const [komut, secenek] = process.argv.slice(2)
  if (komut === 'durum') durum(secenek === '--yaz')
  else if (komut === 'kontrol') kontrol()
  else {
    console.error('Kullanım: ceviri.mjs durum [--yaz] | kontrol')
    process.exitCode = 2
  }
}
