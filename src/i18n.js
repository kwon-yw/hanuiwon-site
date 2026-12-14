import ko from './content/ko.json'
import zh from './content/zh.json'
import ja from './content/ja.json'

export const LOCALES = { ko: 'ko-KR', zh: 'zh-CN', ja: 'ja-JP' }

export const CONTENT = { ko, zh, ja }

export function detectLang(pathname) {
  if (pathname.startsWith('/zh')) return 'zh'
  if (pathname.startsWith('/ja')) return 'ja'
  return 'ko'
}

export function fmtDate(iso, lang) {
  if (!iso) return ''
  return new Intl.DateTimeFormat(LOCALES[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso + 'T00:00:00'))
}
