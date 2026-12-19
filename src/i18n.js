import en from './content/en.json'
import ko from './content/ko.json'
import zh from './content/zh.json'
import ja from './content/ja.json'

export const LOCALES = { ko: 'ko-KR', en: 'en-US', zh: 'zh-CN', ja: 'ja-JP' }
export const LANG_CODES = { ko: 'KR', en: 'EN', zh: 'CN', ja: 'JP' }
export const LANG_NAMES = { ko: '한국어', en: 'English', zh: '中文', ja: '日本語' }

export const CONTENT = { ko, en, zh, ja }

export function detectLang(pathname) {
  const m = pathname.match(/^\/(ko|en|zh|ja)(\/|$)/)
  if (m) return m[1]
  return 'ko'
}

export function readLangCookie() {
  if (typeof document === 'undefined') return null
  const m = document.cookie.match(/(?:^|;\s*)lang=([a-z]{2})/)
  if (m && CONTENT[m[1]]) return m[1]
  return null
}

export function writeLangCookie(lang) {
  document.cookie = `lang=${lang}; path=/; max-age=31536000; samesite=lax`
}

export function initLang(pathname) {
  return readLangCookie() || detectLang(pathname)
}

export function fmtDate(iso, lang) {
  if (!iso) return ''
  return new Intl.DateTimeFormat(LOCALES[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(iso + 'T00:00:00'))
}
