import { useEffect, useState } from 'react'
import { pickActivePopup, scrollToSelector } from '../utils.js'

function PopupCard({ p, onClose }) {
  const [imgOk, setImgOk] = useState(true)
  const isSection = typeof p.link === 'string' && p.link.startsWith('#')
  return (
    <div className="popup-card">
      <button className="popup-close" type="button" aria-label="닫기" onClick={onClose}>
        &times;
      </button>
      <a
        href={p.link || '#'}
        {...(!isSection && p.link ? { target: '_blank', rel: 'noopener' } : {})}
        onClick={(e) => {
          if (isSection) {
            e.preventDefault()
            scrollToSelector(p.link)
          }
        }}
      >
        {p.image && imgOk ? (
          <img src={p.image} alt={p.title || ''} onError={() => setImgOk(false)} />
        ) : (
          <span>{p.title}</span>
        )}
      </a>
    </div>
  )
}

export default function Popup({ popups }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const now = new Date()
    const p = pickActivePopup(popups, now)
    if (!p) return undefined
    try {
      const hiddenUntil = Number(localStorage.getItem('popup-hidden:' + p.id) || 0)
      if (hiddenUntil > now.getTime()) return undefined
    } catch (e) { /* localStorage 차단 */ }
    const timer = setTimeout(() => setActive(p), 800)
    return () => clearTimeout(timer)
  }, [popups])

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  if (!active) return null

  const hide = () => {
    setActive(null)
    try {
      const days = active.hideDays != null ? active.hideDays : 3
      localStorage.setItem('popup-hidden:' + active.id, String(Date.now() + days * 86400000))
    } catch (e) { /* ignore */ }
  }

  return (
    <div
      className="popup-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) hide()
      }}
    >
      <PopupCard key={active.id} p={active} onClose={hide} />
    </div>
  )
}
