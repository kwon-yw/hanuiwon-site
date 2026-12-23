export function dayEnd(iso) {
  const d = new Date(iso + 'T00:00:00')
  d.setHours(23, 59, 59, 999)
  return d
}

/** 팝업/이벤트 항목의 현재 상태: active | upcoming | ended */
export function statusOf(p, now) {
  if (p.start && now < new Date(p.start + 'T00:00:00')) return 'upcoming'
  if (p.end && now > dayEnd(p.end)) return 'ended'
  return 'active'
}

/** 팝업 목록 중 지금 띄울 것 하나 (진행 중 + priority 최고) */
export function pickActivePopup(popups, now = new Date()) {
  return popups
    .filter((p) => statusOf(p, now) === 'active')
    .sort((a, b) => (b.priority || 0) - (a.priority || 0))[0]
}

/** '#섹션id' 스타일 링크용 부드러운 스크롤 */
export function scrollToSelector(selector) {
  const el = document.querySelector(selector)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

/** 언어별 값: 문자열이면 그대로, {ko,en,zh,ja} 객체면 해당 언어(없으면 ko) */
export function pickLang(v, lang) {
  if (v == null) return ''
  if (typeof v === 'string') return v
  return v[lang] ?? v.ko ?? ''
}
