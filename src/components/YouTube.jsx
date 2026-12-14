import { useState } from 'react'
import { fmtDate } from '../i18n.js'

function Thumb({ src, alt }) {
  const [imgOk, setImgOk] = useState(Boolean(src))
  return (
    <div className="blog-thumb">
      {imgOk && <img src={src} alt={alt || ''} loading="lazy" onError={() => setImgOk(false)} />}
    </div>
  )
}

export default function YouTube({ t, lang, videos }) {
  return (
    <section className="section alt" id="youtube">
      <div className="wrap">
        <h2>{t.youtube.title}</h2>
        <p className="section-sub">{t.youtube.subtitle}</p>
        <div className="blog-grid">
          {videos.length === 0 && <p className="empty">{t.youtube.empty}</p>}
          {videos.map((v) => (
            <a className="blog-card" key={v.id} href={v.url || '#'} target="_blank" rel="noopener">
              <Thumb src={v.thumbnail} alt={v.title} />
              <h3>{v.title}</h3>
              {v.description && <p className="video-desc">{v.description}</p>}
              <time>{fmtDate(v.date, lang)}</time>
            </a>
          ))}
        </div>
        <a className="btn btn-ghost blog-more" href={t.links.youtube} target="_blank" rel="noopener">
          {t.youtube.more}
        </a>
      </div>
    </section>
  )
}
