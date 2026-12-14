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
