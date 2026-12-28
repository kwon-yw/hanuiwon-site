// events.json 검증 (빌드 시 실행) — 이벤트 문구/가격/이미지/날짜 수정 실수 방지
// 실패 시 빌드가 중단되어 깨진 상태가 배포되지 않는다.
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const LANGS = ['ko', 'en', 'zh', 'ja']
const errors = []

function checkValue(name, v) {
  if (typeof v === 'string') return
  if (v && typeof v === 'object') {
    for (const l of LANGS) {
      if (typeof v[l] !== 'string') errors.push(`${name}: ${l} 값이 문자열이 아닙니다`)
    }
    return
  }
  errors.push(`${name}: 문자열 또는 {ko,en,zh,ja} 객체여야 합니다`)
}

const FILES = ['src/data/events.json', 'src/data/events-lifting.json']
let failures = 0
for (const file of FILES) {
  checkFile(file)
}
if (failures) process.exit(1)
console.log('✓ 이벤트 데이터 OK — ' + FILES.length + '개 파일')

function checkFile(file) {
let data
try {
  data = JSON.parse(readFileSync(path.join(root, file), 'utf8'))
} catch (e) {
  console.error('❌ ' + file + ' 파싱 실패:', e.message)
  failures = 1
  return
}

for (const k of ['kicker', 'title', 'note', 'moreLabel', 'popupDone', 'hideLabel']) {
  if (!(k in data)) errors.push(`상위 필드 "${k}" 누락`)
  else checkValue(k, data[k])
}

if (!Array.isArray(data.cards)) {
  errors.push('cards: 배열이어야 합니다')
} else {
  data.cards.forEach((c, i) => {
    for (const k of ['badge', 'title', 'sub', 'price', 'unit']) {
      if (!(k in c)) errors.push(`cards[${i}]: "${k}" 누락`)
      else checkValue(`cards[${i}].${k}`, c[k])
    }
    if (typeof c.image !== 'string') {
      errors.push(`cards[${i}].image: 문자열 경로여야 합니다`)
    } else if (!existsSync(path.join(root, 'public', c.image))) {
      errors.push(`cards[${i}].image: 파일 없음 → public/${c.image}`)
    }
    if (c.wasPrice !== undefined) checkValue(`cards[${i}].wasPrice`, c.wasPrice)
    for (const k of ['start', 'end']) {
      if (c[k] === undefined || c[k] === '') continue
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[k])) {
        errors.push(`cards[${i}].${k}: YYYY-MM-DD 형식 또는 비어 있어야 합니다`)
      } else if (Number.isNaN(Date.parse(c[k]))) {
        errors.push(`cards[${i}].${k}: 유효하지 않은 날짜`)
      }
    }
    if (c.start && c.end && c.start > c.end) {
      errors.push(`cards[${i}]: start(${c.start})가 end(${c.end})보다 늦습니다`)
    }
  })
}

if (errors.length) {
  console.error('❌ ' + file + ' 검증 실패:')
  for (const e of errors) console.error('  - ' + e)
  failures = 1
} else {
  console.log('  ✓ ' + file + ' — 카드 ' + data.cards.length + '개, 언어 ' + LANGS.join('/'))
}
}
