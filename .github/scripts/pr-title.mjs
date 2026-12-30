// PR'lar squash ile birleştirilir ve PR başlığı main'deki commit mesajı olur.
// Bu betik başlığı kontrol eder. Yazma izni varsa eksik emojiyi ve etiketleri de ekler.
// Kurallar: .github/CONTRIBUTING.md, "Commit mesajları". Copy Any UI'daki sistemden uyarlandı.
import { appendFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

export const types = {
  i18n: { emoji: '🌐', label: 'translation' },
  fix: { emoji: '🐛', label: 'bug' },
  feat: { emoji: '✨', label: 'enhancement' },
  docs: { emoji: '📝', label: 'documentation' },
  style: { emoji: '💄' },
  refactor: { emoji: '♻️' },
  test: { emoji: '✅' },
  ci: { emoji: '👷' },
  chore: { emoji: '🔨' }
}
/** Kendi emojisi ve etiketi olan kapsamlar. */
const scopes = {
  sync: { emoji: '🔄', label: 'sync' },
  deps: { emoji: '⬆️', label: 'dependencies' }
}
/** Başlıktan türetilen etiketler. PR'daki diğer etiketlere dokunulmaz. */
export const managed = [
  'translation',
  'bug',
  'enhancement',
  'documentation',
  'sync',
  'dependencies'
]

const shape =
  /^(?:(?:\p{Extended_Pictographic}\uFE0F?)+\s*)?([a-z][a-z0-9]*)(?:\(([a-z0-9][a-z0-9 ,./-]*)\))?:\s+(.+)$/u

export function read(title) {
  const match = shape.exec(title.trim())
  if (!match)
    return { error: 'Başlık `tür(kapsam): what changed` biçiminde değil.' }
  const [, type, scope, rest] = match
  if (!Object.hasOwn(types, type))
    return { error: `\`${type}\` geçerli türlerden biri değil.` }
  const own = Object.hasOwn(scopes, scope ?? '') ? scopes[scope] : {}
  const emoji = own.emoji ?? types[type].emoji
  const label = own.label ?? types[type].label
  return {
    title: `${emoji} ${type}${scope ? `(${scope})` : ''}: ${rest
      .trim()
      .replace(/\.$/, '')}`,
    labels: label ? [label] : []
  }
}

function help(error, title) {
  return [
    '### PR başlığında küçük bir düzeltme gerekiyor',
    '',
    error,
    '',
    `Şu an: \`${title.replaceAll('`', "'")}\``,
    'Örnek: `i18n(essentials): translate the computed page`',
    '',
    '| Emoji | Tür |',
    '| --- | --- |',
    ...Object.entries(types).map(([t, { emoji }]) => `| ${emoji} | \`${t}\` |`),
    '',
    'Başlık İngilizce yazılır. Emojiyi yazmanız gerekmez. Başlığı düzenlediğinizde kontrol yeniden çalışır.',
    ''
  ].join('\n')
}

async function main() {
  const {
    CAN_WRITE,
    GITHUB_TOKEN,
    GITHUB_REPOSITORY,
    PR_NUMBER,
    PR_TITLE = '',
    PR_LABELS = '[]',
    GITHUB_STEP_SUMMARY
  } = process.env
  const result = read(PR_TITLE)
  if (result.error) {
    const text = help(result.error, PR_TITLE)
    if (GITHUB_STEP_SUMMARY) appendFileSync(GITHUB_STEP_SUMMARY, text)
    console.log(text)
    process.exitCode = 1
    return
  }
  console.log(result.title)
  if (CAN_WRITE !== 'true') return
  const call = async (method, path, body) => {
    const answer = await fetch(
      `https://api.github.com/repos/${GITHUB_REPOSITORY}/${path}`,
      {
        method,
        headers: {
          authorization: `Bearer ${GITHUB_TOKEN}`,
          accept: 'application/vnd.github+json'
        },
        body: body && JSON.stringify(body)
      }
    )
    if (!answer.ok)
      throw new Error(
        `${method} ${path}: ${answer.status} ${await answer.text()}`
      )
  }
  if (result.title !== PR_TITLE)
    await call('PATCH', `pulls/${PR_NUMBER}`, { title: result.title })
  const now = JSON.parse(PR_LABELS)
  const add = result.labels.filter((label) => !now.includes(label))
  const drop = now.filter(
    (label) => managed.includes(label) && !result.labels.includes(label)
  )
  if (add.length)
    await call('POST', `issues/${PR_NUMBER}/labels`, { labels: add })
  for (const label of drop)
    await call(
      'DELETE',
      `issues/${PR_NUMBER}/labels/${encodeURIComponent(label)}`
    )
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await main()
