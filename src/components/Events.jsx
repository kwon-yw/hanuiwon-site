import { useState } from 'react'
import { fmtDate } from '../i18n.js'
import { statusOf, scrollToSelector } from '../utils.js'

function EventMedia({ p }) {
  const [imgOk, setImgOk] = useState(true)
  const isSection = typeof p.link === 'string' && p.link.startsWith('#')
  return (
    <a
      className={`media${imgOk && p.image ? '' : ' noimg'}`}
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
        <img src={p.image} alt={p.title || ''} loading="lazy" onError={() => setImgOk(false)} />
      ) : (
        p.title
      )}
    </a>
  )
}

export default function Events({ t, lang, popups }) {
  if (!popups.length) return null
  const now = new Date()
  const list = [...popups].sort((a, b) => String(b.start || '').localeCompare(String(a.start || '')))
  return (
    <section className="section" id="events">
      <div className="wrap">
        <h2>{t.events.title}</h2>
        <p className="section-sub">{t.events.subtitle}</p>
        <div className="event-list">
          {list.map((p) => {
            const st = statusOf(p, now)
            const range = [p.start, p.end].filter(Boolean).map((d) => fmtDate(d, lang)).join(' ~ ')
            return (
              <article className={`event ${st}`} key={p.id}>
                <EventMedia p={p} />
                <div className="event-body">
                  <span className="event-status">{t.events.status[st]}</span>
                  <h3>{p.title || p.id}</h3>
                  <p>{range}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
