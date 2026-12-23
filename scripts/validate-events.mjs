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

let data
try {
  data = JSON.parse(readFileSync(path.join(root, 'src/data/events.json'), 'utf8'))
} catch (e) {
  console.error('❌ events.json 파싱 실패:', e.message)
  process.exit(1)
}

for (const k of ['kicker', 'title', 'note', 'moreLabel', 'popupDone']) {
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
  console.error('❌ events.json 검증 실패:')
  for (const e of errors) console.error('  - ' + e)
  process.exit(1)
}
console.log(`✓ events.json OK — 카드 ${data.cards.length}개, 언어 ${LANGS.join('/')}`)
