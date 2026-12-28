import { useEffect, useRef, useState } from 'react'

/** 이벤트 안내 캐러셀 팝업 — 새로고침마다 기본 표시, 「24시간 안보기」 체크 후 닫으면 하루 동안 숨김 (스와이프·도트·이전/다음 지원) */
export default function EventPopup({ event }) {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const [dontShow, setDontShow] = useState(false)
  const touchX = useRef(null)

  useEffect(() => {
    if (!event || !event.cards.length) return undefined
    let timer
    try {
      const hiddenUntil = Number(localStorage.getItem('event-popup-hidden') || 0)
      if (hiddenUntil > Date.now()) return undefined
    } catch (e) { /* localStorage 차단 */ }
    timer = setTimeout(() => setOpen(true), 900)
    return () => clearTimeout(timer)
  }, [event])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open || !event || !event.cards) return null

  const cards = event.cards
  const n = cards.length
  const last = idx === n - 1

  const close = () => {
    setOpen(false)
    try {
      if (dontShow) localStorage.setItem('event-popup-hidden', String(Date.now() + 86400000))
      else localStorage.removeItem('event-popup-hidden')
    } catch (e) { /* ignore */ }
  }
  const go = (i) => setIdx(Math.max(0, Math.min(n - 1, i)))
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (dx <= -40) go(idx + 1)
    else if (dx >= 40) go(idx - 1)
    touchX.current = null
  }

  return (
    <div className="ep-overlay" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="ep-modal" role="dialog" aria-modal="true" aria-label={event.title}>
        <button className="ep-close" type="button" aria-label="닫기" onClick={close}>&times;</button>
        <div className="ep-head">
          <p className="ep-kicker">{event.kicker}</p>
          <h2 className="ep-title">{event.title}</h2>
        </div>
        <div className="ep-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="ep-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
            {cards.map((c, i) => (
              <div className="ep-slide" key={i} aria-hidden={i !== idx}>
                <div className="ep-photo"><img src={c.image} alt={c.title} /></div>
                <p className="ep-badge">{c.badge}</p>
                <h3 className="ep-name">{c.title}</h3>
                <p className="ep-sub">{c.sub}</p>
                {c.wasPrice && (
                  <p className="ep-was">
                    <del>{c.wasPrice}</del>
                  </p>
                )}
                <p className="ep-price">{c.price}<span>{c.unit}</span></p>
              </div>
            ))}
          </div>
        </div>
        <label className="ep-hide">
          <input
            type="checkbox"
            checked={dontShow}
            onChange={(e) => setDontShow(e.target.checked)}
          />
          <span>{event.hideLabel}</span>
        </label>
        <div className="ep-foot">
          <button className="ep-nav-btn" type="button" aria-label="이전" onClick={() => go(idx - 1)} disabled={idx === 0}>
            ‹
          </button>
          <div className="ep-center">
            <div className="ep-dots">
              {cards.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`ep-dot${i === idx ? ' on' : ''}`}
                  aria-label={`${i + 1}/${n}`}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <p className="ep-page">{idx + 1} / {n}</p>
          </div>
          {last ? (
            <button className="ep-btn" type="button" onClick={close}>{event.popupDone}</button>
          ) : (
            <button className="ep-nav-btn" type="button" aria-label="다음" onClick={() => go(idx + 1)}>›</button>
          )}
        </div>
      </div>
    </div>
  )
}
